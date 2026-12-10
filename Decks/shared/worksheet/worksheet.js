/* ================================================================
   WORKSHEET LIBRARY: behavior
   Shared by every fillable, printable document page. Published at
   /shared/worksheet/worksheet.js; load it at the end of <body>.

   What it does on DOMContentLoaded:
     1. Loads the page's saved answers from the storage adapter.
     2. Runs each registered component over its elements (multiple
        choice, memory tables, pixel grids, ...). Components may create
        fields.
     3. Binds every field: inputs and textareas with data-save="key",
        and radio buttons by their name. Fields that share a key stay in
        step (two Name boxes).
     4. Wires the top bar: Print (#print-btn), which opens the print
        dialog, and Clear (#clear-btn). It adds Save answers and Open
        answers (answer files, below), then gathers Open, Save, and Print
        into a File menu on the left of the bar, leaving Clear alone on
        the right.

   Saved answers are one flat object of string values, stored as an
   opaque JSON string. The default adapter keeps it in localStorage under
   the page's worksheet id: <meta name="worksheet-id" content="..."> if
   present, otherwise the page path.

   Hosting it elsewhere (for example, a Buzz question on ActiveBits):
   call Worksheet.useStorage(adapter) before DOMContentLoaded, where
     adapter.load()      returns the saved string (or a Promise of it,
                         or null when there is nothing saved)
     adapter.save(blob)  stores the string
   Worksheet.exportState() and Worksheet.importState(blob) read and
   replace the whole state as the same string. importState reloads the
   page to show the new state and returns a Promise of true, or of false
   without reloading if the storage adapter did not keep it.

   Answer files: Save answers downloads the page's answers as JSON,
     { "worksheet": "<worksheet id>", "title": "...", "saved": "<ISO time>",
       "answers": { "<key>": "<value>", ... } }
   and Open answers loads one, after asking before it replaces answers
   on the page or loads a file saved from a different worksheet. An
   "answers" property must be an object (empty is fine); without one, a
   file may be a bare, non-empty { key: value } object. Fields other than
   "answers" are ignored, so an answer key's .answers.json opens too.
   Turn the buttons off with data-answer-files="off" on .ws-actions.
   A page with no answer fields (a formula sheet) gets neither, and its
   #clear-btn is hidden: the bar shows only Print.

   Adding a question type: Worksheet.component(name, selector, init),
   where init(el, ws) runs once per matching element. ws.get(key) and
   ws.set(key, value) read and save a value; ws.prefix(el) gives the
   enclosing section's data-ws prefix for unique keys. Register it in
   this file (and list it in .agent/knowledge/worksheet-components.md)
   when other pages can use it; a page-only component can be registered
   in the page after this script loads.
   ================================================================ */
(function () {
  'use strict';

  var components = [];
  var state = {};
  var adapter = null;
  var started = false;
  // True while importState waits on the adapter. Edits, Clear, and another
  // Open are held off until it finishes, so nothing can write between the
  // save and the readback that checks it.
  var importing = false;
  // While importing, the answers the page still shows (state already holds
  // the incoming ones). Save answers uses these until the import settles.
  var shownState = null;

  function lockForImport(on) {
    var main = document.querySelector('main');
    if (main) main.inert = on;
    ['clear-btn', 'open-answers-btn', 'save-answers-btn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.disabled = on;
    });
  }

  function worksheetId() {
    var meta = document.querySelector('meta[name="worksheet-id"]');
    return meta ? meta.content : 'worksheet:' + location.pathname;
  }

  function localAdapter(key) {
    return {
      load: function () {
        try { return localStorage.getItem(key); } catch (e) { return null; }
      },
      save: function (blob) {
        try { localStorage.setItem(key, blob); } catch (e) { /* private mode: keep working without saving */ }
      }
    };
  }

  function parse(blob) {
    if (!blob) return {};
    try {
      var obj = JSON.parse(blob);
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }

  // Every save goes through one queue, so with an adapter whose save
  // returns a Promise, saves finish in the order they were made and a slow
  // one can never land on top of a newer one. persist() snapshots the state
  // now and returns a Promise that settles once that save is done; a failed
  // save does not break the queue.
  var writes = Promise.resolve();
  function persist() {
    var blob = JSON.stringify(state);
    writes = writes.then(function () { return adapter.save(blob); }).then(null, function () {});
    return writes;
  }

  var ws = {
    get: function (key) { return Object.prototype.hasOwnProperty.call(state, key) ? state[key] : undefined; },
    set: function (key, value) {
      if (importing) return;
      if (value === '' || value == null) delete state[key];
      else state[key] = String(value);
      persist();
    },
    prefix: function (el) {
      var sec = el.closest('[data-ws]');
      return sec ? sec.getAttribute('data-ws') : 'ws';
    }
  };

  /* ─── Fields ─────────────────────────────────────────────────── */
  function bindFields() {
    var fields = Array.prototype.slice.call(document.querySelectorAll('input[data-save], textarea[data-save], select[data-save]'));
    fields.forEach(function (field) {
      var v = ws.get(field.dataset.save);
      field.value = v === undefined ? '' : v;
      field.addEventListener('input', function () {
        ws.set(field.dataset.save, field.value);
        fields.forEach(function (other) {
          if (other !== field && other.dataset.save === field.dataset.save) other.value = field.value;
        });
      });
    });
    document.querySelectorAll('main input[type="radio"]').forEach(function (r) {
      if (ws.get(r.name) === r.value) r.checked = true;
    });
    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t.type === 'radio' && t.name && t.closest('main')) ws.set(t.name, t.value);
    });
  }

  /* ─── Print dialog ───────────────────────────────────────────────
     Print (#print-btn) opens a dialog built here: what to print
     ("Everything" or one part; every element with data-print="Label" is a
     part, with its page count from data-print-pages) and the paper (two-
     sided: the 1in hole-punch margin switches sides on even pages; one-
     sided: it stays on the left), and whether the page's answers print or
     the worksheet prints blank. The choice is applied on beforeprint, so
     the browser's own Print command follows it too. A .ws-blank (a blank
     page that keeps a part on its own sheet) prints only with Everything,
     two-sided. Worksheet.printChoices() and Worksheet.setPrint() let a
     checker drive the same choices. */
  var printChoice = { what: 'all', sides: 'two', answers: 'with' };
  var hiddenAnswers = [];
  var printParts = [];
  var marginStyle = null;
  var ONE_SIDED_MARGINS = '@media print { @page { margin: 0.4in 0.5in 0.4in 1in; } ' +
    '@page :left { margin-left: 1in; margin-right: 0.5in; } @page :right { margin-left: 1in; margin-right: 0.5in; } }';

  function applyMargins() {
    if (!marginStyle) {
      marginStyle = document.createElement('style');
      marginStyle.id = 'ws-print-margins';
      document.head.appendChild(marginStyle);
    }
    marginStyle.textContent = printChoice.sides === 'one' ? ONE_SIDED_MARGINS : '';
  }

  function pagesOf(part) { return parseInt(part.getAttribute('data-print-pages'), 10) || 0; }

  function everythingPages(sides) {
    var known = printParts.every(pagesOf);
    if (!known) return 0;
    var n = printParts.reduce(function (sum, part) { return sum + pagesOf(part); }, 0);
    return sides === 'two' ? n + document.querySelectorAll('.ws-blank').length : n;
  }

  function pageCount(n) { return n ? ' (' + n + (n === 1 ? ' page)' : ' pages)') : ''; }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text) e.textContent = text;
    return e;
  }

  function radio(name, value, label, hint, checked) {
    var row = el('label', { 'class': 'ws-print-option' });
    var input = el('input', { type: 'radio', name: name, value: value });
    input.checked = checked;
    var text = el('span');
    text.appendChild(el('span', { 'class': 'ws-print-label' }, label));
    if (hint) text.appendChild(el('span', { 'class': 'ws-print-hint' }, hint));
    row.appendChild(input);
    row.appendChild(text);
    return row;
  }

  function buildPrintDialog() {
    var dialog = el('dialog', { 'class': 'ws-print-dialog', 'aria-labelledby': 'ws-print-title' });
    var form = el('form', { method: 'dialog' });
    form.appendChild(el('h2', { id: 'ws-print-title' }, 'Print'));

    // What to print: a dropdown, so a page with many parts (the review packet)
    // keeps the dialog short.
    var whatRow = el('label', { 'class': 'ws-print-what' });
    whatRow.appendChild(el('span', { 'class': 'ws-print-legend' }, 'What to print'));
    var what = el('select', { name: 'ws-print-what' });
    var all = el('option', { value: 'all' }, 'Everything');
    what.appendChild(all);
    printParts.forEach(function (part) {
      what.appendChild(el('option', { value: part.getAttribute('data-print-id') }, part.getAttribute('data-print') + pageCount(pagesOf(part))));
    });
    what.value = printChoice.what;
    whatRow.appendChild(what);
    if (printParts.length > 1) form.appendChild(whatRow);

    var paper = el('fieldset');
    paper.appendChild(el('legend', {}, 'Paper'));
    paper.appendChild(radio('ws-print-sides', 'two', 'Two-sided', 'The wide hole-punch margin switches sides on the back.', printChoice.sides === 'two'));
    paper.appendChild(radio('ws-print-sides', 'one', 'One-sided', 'The wide hole-punch margin is always on the left.', printChoice.sides === 'one'));
    form.appendChild(paper);

    var answers = el('fieldset');
    answers.appendChild(el('legend', {}, 'Answers'));
    answers.appendChild(radio('ws-print-answers', 'with', 'With my answers', 'Prints what is typed or marked on this page.', printChoice.answers === 'with'));
    answers.appendChild(radio('ws-print-answers', 'blank', 'Blank worksheet', 'Prints empty for handing out. Answers stay saved.', printChoice.answers === 'blank'));
    form.appendChild(answers);
    form.appendChild(el('p', { 'class': 'ws-print-hint' }, 'In the browser’s print window, leave Margins set to Default.'));

    var actions = el('div', { 'class': 'ws-print-actions' });
    actions.appendChild(el('button', { type: 'submit', value: 'cancel' }, 'Cancel'));
    actions.appendChild(el('button', { type: 'submit', value: 'print', 'class': 'primary' }, 'Print'));
    form.appendChild(actions);
    dialog.appendChild(form);

    function refresh() {
      all.textContent = 'Everything' + pageCount(everythingPages(printChoice.sides));
    }
    form.addEventListener('change', function (e) {
      if (e.target.name === 'ws-print-what') printChoice.what = e.target.value;
      if (e.target.name === 'ws-print-sides') printChoice.sides = e.target.value;
      if (e.target.name === 'ws-print-answers') printChoice.answers = e.target.value;
      applyMargins();
      refresh();
    });
    dialog.addEventListener('close', function () {
      // Let the dialog close before the browser takes its print snapshot.
      if (dialog.returnValue === 'print') setTimeout(function () { window.print(); }, 50);
    });
    refresh();
    document.body.appendChild(dialog);
    return dialog;
  }

  // Blank printing: clear what is on the page for the printout only, then put
  // it back. Nothing saved changes.
  var answersHidden = false;
  function hideAnswers() {
    if (answersHidden) return;   // beforeprint can fire more than once per print
    answersHidden = true;
    hiddenAnswers = [];
    document.querySelectorAll('main input[type="text"], main textarea').forEach(function (f) {
      var value = f.value;
      if (value) { hiddenAnswers.push(function () { f.value = value; }); f.value = ''; }
    });
    document.querySelectorAll('main input[type="radio"], main input[type="checkbox"]').forEach(function (f) {
      if (f.checked) { hiddenAnswers.push(function () { f.checked = true; }); f.checked = false; }
    });
    document.querySelectorAll('main .pixel-grid button.k').forEach(function (b) {
      hiddenAnswers.push(function () { b.classList.add('k'); });
      b.classList.remove('k');
    });
  }

  function restoreAnswers() {
    hiddenAnswers.forEach(function (put) { put(); });
    hiddenAnswers = [];
    answersHidden = false;
  }

  function bindPrint() {
    printParts = Array.prototype.slice.call(document.querySelectorAll('[data-print]'));
    printParts.forEach(function (part, i) {
      if (!part.getAttribute('data-print-id')) part.setAttribute('data-print-id', part.getAttribute('data-ws') || ('part-' + i));
    });
    // Older pages had a print menu in the top bar; the dialog replaces it.
    var oldPick = document.getElementById('print-what');
    if (oldPick) (oldPick.closest('label') || oldPick).remove();
    applyMargins();

    window.addEventListener('beforeprint', function () {
      var what = printChoice.what;
      if (what !== 'all' || printChoice.sides === 'one') {
        document.querySelectorAll('.ws-blank').forEach(function (b) { b.classList.add('print-skip'); });
      }
      if (printChoice.answers === 'blank') hideAnswers();
      if (what !== 'all') {
        printParts.forEach(function (part) { part.classList.toggle('print-skip', part.getAttribute('data-print-id') !== what); });
      }
    });
    window.addEventListener('afterprint', function () {
      restoreAnswers();
      document.querySelectorAll('.print-skip').forEach(function (e) { e.classList.remove('print-skip'); });
    });

    var printBtn = document.getElementById('print-btn');
    if (printBtn) {
      var dialog = buildPrintDialog();
      // Not "Print…": the ellipsis glyph sits mid-line in the worksheet
      // fonts and reads as dots.
      printBtn.textContent = 'Print';
      printBtn.addEventListener('click', function () { dialog.showModal(); });
    }
    var clearBtn = document.getElementById('clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (importing) return;
      if (!confirm('Clear every answer on this page?')) return;
      // Clearing is importing an empty state: the same lock keeps edits out
      // while the save runs, and the same check confirms it was kept.
      Worksheet.importState('{}').then(function (ok) {
        if (!ok) alert('This browser is not letting the page save, so the answers could not be cleared.');
      });
    });
  }

  /* ─── Answer files ─────────────────────────────────────────────── */
  function answersFile() {
    return {
      worksheet: worksheetId(),
      title: document.title,
      saved: new Date().toISOString(),
      answers: JSON.parse(JSON.stringify(importing ? shownState : state))
    };
  }

  function fileSlug(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }

  function saveAnswersFile() {
    var blob = new Blob([JSON.stringify(answersFile(), null, 2) + '\n'], { type: 'application/json' });
    var name = [fileSlug(document.title) || 'worksheet', fileSlug(state.name) || 'answers'].join('-') + '.json';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function isPlainObject(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  // The answers in a parsed file, as a flat object of strings, or null.
  // A file with an "answers" property is a saved envelope: that property must
  // be an object, and it may be empty (Save writes {} for a blank page). A file
  // without one is a bare answers object and must hold at least one answer.
  // Every answer must be a string, number, or boolean; any other value (an
  // array, an object, null) rejects the whole file rather than being dropped.
  function answersIn(data) {
    if (!isPlainObject(data)) return null;
    var envelope = Object.prototype.hasOwnProperty.call(data, 'answers');
    if (envelope && !isPlainObject(data.answers)) return null;
    var source = envelope ? data.answers : data;
    var out = {};
    var keys = Object.keys(source);
    for (var i = 0; i < keys.length; i++) {
      var v = source[keys[i]];
      if (typeof v !== 'string' && typeof v !== 'number' && typeof v !== 'boolean') return null;
      if (String(v) !== '') out[keys[i]] = String(v);
    }
    if (!envelope && !Object.keys(out).length) return null;
    return out;
  }

  function openAnswersFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(reader.result); } catch (e) { data = null; }
      var answers = answersIn(data);
      if (!answers) {
        alert(file.name + ' is not a worksheet answer file.');
        return;
      }
      var from = data.worksheet;
      var id = worksheetId();
      if (typeof from === 'string' && from !== id &&
          !confirm(file.name + ' was saved from a different worksheet (' + from + '). Open it anyway?')) return;
      if (Object.keys(state).length &&
          !confirm('Replace the answers on this page with the ones in ' + file.name + '?')) return;
      Worksheet.importState(JSON.stringify(answers)).then(function (ok) {
        if (!ok) {
          alert('This browser is not letting the page save, so ' + file.name + ' could not be opened. ' +
            'Check that the browser allows this site to store data, or leave private browsing.');
        }
      });
    };
    reader.readAsText(file);
  }

  // Anything the page saves: data-save fields, radios, and pixel grids,
  // checked after the components have built their inputs.
  function hasAnswerFields() {
    return !!document.querySelector('main [data-save], main input[type="radio"], main [data-save-grid]');
  }

  function hideClear() {
    var clear = document.getElementById('clear-btn');
    if (clear) clear.hidden = true;
  }

  function bindAnswerFiles() {
    var actions = document.querySelector('.ws-bar .ws-actions');
    if (!actions || actions.getAttribute('data-answer-files') === 'off') return;
    var save = document.createElement('button');
    save.type = 'button';
    save.id = 'save-answers-btn';
    save.textContent = 'Save answers';
    save.title = 'Download your answers as a file';
    save.addEventListener('click', saveAnswersFile);
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.hidden = true;
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) openAnswersFile(input.files[0]);
      input.value = '';
    });
    var open = document.createElement('button');
    open.type = 'button';
    open.id = 'open-answers-btn';
    open.textContent = 'Open answers';
    open.title = 'Load answers from a saved file';
    open.addEventListener('click', function () { if (!importing) input.click(); });
    var clear = document.getElementById('clear-btn');
    var before = clear && clear.parentNode === actions ? clear : null;
    actions.insertBefore(save, before);
    actions.insertBefore(open, before);
    actions.appendChild(input);
  }

  /* ─── File menu ──────────────────────────────────────────────────
     Open answers, Save answers, and Print move into a File menu at the
     left of the top bar (only when the page has answer files; otherwise
     Print stays a plain button); the rest of .ws-actions (Clear) stays on the
     right. The items keep their ids, so the import lock and the checking
     tools still find them. Keyboard: Enter, Space, or Down opens it; Up
     and Down move; Home and End jump; Escape or Tab closes it. */
  function buildFileMenu() {
    var bar = document.querySelector('.ws-bar');
    var actions = bar && bar.querySelector('.ws-actions');
    if (!actions) return;
    var items = ['open-answers-btn', 'save-answers-btn', 'print-btn'].map(function (id) {
      return document.getElementById(id);
    }).filter(function (el) { return el && actions.contains(el); });
    // Print alone (no answer files) stays a plain button.
    if (!items.some(function (el) { return el.id !== 'print-btn'; })) return;

    var wrap = document.createElement('div');
    wrap.className = 'ws-file';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'file-menu-btn';
    btn.className = 'ws-file-btn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'ws-file-menu');
    btn.innerHTML = 'File <span class="ws-caret" aria-hidden="true">&#9662;</span>';
    var menu = document.createElement('div');
    menu.id = 'ws-file-menu';
    menu.className = 'ws-file-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-labelledby', 'file-menu-btn');
    menu.hidden = true;
    items.forEach(function (item) {
      item.classList.remove('primary');
      item.setAttribute('role', 'menuitem');
      item.tabIndex = -1;
      // Close first and put focus back on File, before the action runs: the
      // item is about to be hidden, Save leaves focus where it is, and Print's
      // dialog returns focus to whatever had it when it opened.
      item.addEventListener('click', function () { close(true); }, true);
      menu.appendChild(item);
    });
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    bar.insertBefore(wrap, bar.firstChild);

    function enabled() { return items.filter(function (i) { return !i.disabled; }); }
    function open(focusLast) {
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      var list = enabled();
      if (list.length) list[focusLast ? list.length - 1 : 0].focus();
    }
    function close(refocus) {
      if (menu.hidden) return;
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }
    btn.addEventListener('click', function () { if (menu.hidden) open(false); else close(true); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); open(false); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); open(true); }
    });
    // Escape and Tab close it from File too: with every item disabled, focus
    // stays on File when the menu opens.
    wrap.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') close(false);
    });
    menu.addEventListener('keydown', function (e) {
      var list = enabled(), i = list.indexOf(document.activeElement);
      if (!list.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(false); });
  }

  function start() {
    if (started) return;
    started = true;
    if (!adapter) adapter = localAdapter(worksheetId());
    Promise.resolve(adapter.load()).then(function (blob) {
      state = parse(blob);
      components.forEach(function (c) {
        document.querySelectorAll(c.selector).forEach(function (el) { c.init(el, ws); });
      });
      bindFields();
      bindPrint();
      if (hasAnswerFields()) bindAnswerFiles();
      else hideClear();
      buildFileMenu();
      document.dispatchEvent(new CustomEvent('worksheet:ready'));
    });
  }

  window.Worksheet = {
    component: function (name, selector, init) {
      components.push({ name: name, selector: selector, init: init });
      if (started) document.querySelectorAll(selector).forEach(function (el) { init(el, ws); });
    },
    useStorage: function (a) { adapter = a; },
    exportState: function () { return JSON.stringify(state); },
    // The object Save answers downloads; Open answers reads the same shape.
    answersFile: answersFile,
    // Replaces the state and reloads to show it. Returns a Promise of true.
    // If the storage adapter did not keep the new state (storage blocked or
    // full), the reload would lose it, so the old state stays, nothing
    // reloads, and the Promise gives false. The adapter's save and load may
    // each return a Promise; saves already queued are awaited first, then
    // the import's save and load, before the check. While it
    // waits, the page is locked (edits, Clear, and Open are held off), and a
    // second importState gives false at once.
    importState: function (blob) {
      if (importing) return Promise.resolve(false);
      importing = true;
      lockForImport(true);
      var before = state;
      shownState = before;
      state = parse(blob);
      var wanted = JSON.stringify(state);
      // persist() queues behind any save still in flight, so the readback
      // sees the import's own write, not an older one landing late.
      return persist()
        .then(function () { return adapter.load(); })
        .then(function (saved) { return saved === wanted; }, function () { return false; })
        .then(function (ok) {
          if (ok) { location.reload(); return true; }
          // Put the old answers back, and unlock only once that save is
          // done, so a new edit cannot be overwritten by a late rollback.
          state = before;
          return persist().then(function () {
            importing = false;
            shownState = null;
            lockForImport(false);
            return false;
          });
        });
    },
    get: ws.get,
    set: ws.set,
    // For checkers: the print choices, and a way to pick one without the dialog.
    printChoices: function () {
      return [{ id: 'all', label: 'Everything' }].concat(printParts.map(function (part) {
        return { id: part.getAttribute('data-print-id'), label: part.getAttribute('data-print') };
      }));
    },
    setPrint: function (choice) {
      if (choice.what) printChoice.what = choice.what;
      if (choice.sides) printChoice.sides = choice.sides;
      if (choice.answers) printChoice.answers = choice.answers;
      applyMargins();
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else setTimeout(start, 0);
})();

/* ================================================================
   COMPONENTS
   Each block registers one question type. Markup and options are
   documented in .agent/knowledge/worksheet-components.md.
   ================================================================ */

/* Multiple choice: <div class="q mcq-q" data-q="11"> ... <ul class="mcq"
   data-opts="A|B|C|D"></ul>. Options are lettered A to D (up to H) and
   saved under <section data-ws>-<data-q>. */
Worksheet.component('mcq', '.mcq-q', function (q, ws) {
  var list = q.querySelector('.mcq');
  if (!list || list.children.length) return;
  var name = ws.prefix(q) + '-' + q.getAttribute('data-q');
  list.getAttribute('data-opts').split('|').forEach(function (text, i) {
    var key = 'ABCDEFGH'.charAt(i);
    var li = document.createElement('li');
    var label = document.createElement('label');
    var input = document.createElement('input');
    input.type = 'radio';
    input.name = name;
    input.value = key;
    var k = document.createElement('span');
    k.className = 'k';
    k.textContent = key + '.';
    var t = document.createElement('span');
    t.textContent = text;
    label.appendChild(input);
    label.appendChild(k);
    label.appendChild(t);
    li.appendChild(label);
    list.appendChild(li);
  });
});

/* Memory table for tracing: <table class="mem" data-mem="key"
   data-vars="a|b" data-rows="4">. One column per variable and data-rows
   empty boxes in each, saved as key-var-row. */
Worksheet.component('memory-table', 'table.mem', function (t) {
  var vars = t.getAttribute('data-vars').split('|');
  var rows = +t.getAttribute('data-rows') || 4;
  var key = t.getAttribute('data-mem');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var html = '<thead><tr>' + vars.map(function (v) { return '<th scope="col">' + esc(v) + '</th>'; }).join('') + '</tr></thead><tbody>';
  for (var r = 0; r < rows; r += 1) {
    html += '<tr>' + vars.map(function (v) {
      return '<td><input type="text" data-save="' + esc(key + '-' + v + '-' + r) + '" aria-label="' + esc(v) + ', value ' + (r + 1) + '" autocomplete="off"></td>';
    }).join('') + '</tr>';
  }
  t.innerHTML = html + '</tbody>';
  t.setAttribute('aria-label', 'Memory table for ' + vars.join(' and '));
});

/* Pixel grid: <div class="pixel-grid" data-save-grid="key" data-size="4x4">.
   Click a cell to shade it; saved as a string of 0s and 1s, row by row. */
Worksheet.component('pixel-grid', '[data-save-grid]', function (grid, ws) {
  var size = (grid.getAttribute('data-size') || '4x4').split('x');
  var cols = +size[0] || 4, rows = +size[1] || cols, n = cols * rows;
  var key = grid.getAttribute('data-save-grid');
  grid.style.setProperty('--cols', cols);
  grid.setAttribute('role', grid.getAttribute('role') || 'group');
  var bits = (ws.get(key) || '').split('');
  for (var i = 0; i < n; i += 1) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Row ' + (Math.floor(i / cols) + 1) + ', pixel ' + (i % cols + 1));
    var on = bits[i] === '1';
    b.setAttribute('aria-pressed', on);
    if (on) b.className = 'k';
    grid.appendChild(b);
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var on = b.classList.toggle('k');
    b.setAttribute('aria-pressed', on);
    var s = Array.prototype.map.call(grid.children, function (c) { return c.classList.contains('k') ? '1' : '0'; }).join('');
    ws.set(key, s.indexOf('1') === -1 ? '' : s);
  });
});

/* Place-value boxes: <div class="pv" data-places="32|16|8|4|2|1"></div>.
   A row of place values over empty boxes to write digits in (paper only). */
Worksheet.component('place-value', '.pv[data-places]', function (pv) {
  var places = pv.getAttribute('data-places').split('|');
  pv.style.setProperty('--places', places.length);
  pv.setAttribute('aria-hidden', 'true');
  var html = '';
  places.forEach(function (p, i) { html += '<span' + (i === places.length - 1 ? ' class="last"' : '') + '>' + p + '</span>'; });
  places.forEach(function (p, i) { html += '<span class="box' + (i === places.length - 1 ? ' last' : '') + '"></span>'; });
  pv.innerHTML = html;
});

/* Self-rating table: <table class="ws-rating" data-levels="I got this|With help|Not yet">.
   Adds a header cell per level, a radio per level to each tr[data-skill]
   (saved as skill-<id>), and builds tr.reflect[data-prompts="key=Label|key=Label"]
   rows of labeled text boxes. */
Worksheet.component('rating-table', 'table.ws-rating', function (table) {
  var levels = (table.getAttribute('data-levels') || 'I got this|With help|Not yet').split('|');
  var cols = levels.length + 1;
  var head = table.querySelector('thead tr');
  if (head && head.children.length === 1) {
    levels.forEach(function (level) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.className = 'mark';
      th.textContent = level;
      head.appendChild(th);
    });
  }
  table.querySelectorAll('tr.band > th').forEach(function (th) { th.colSpan = cols; });
  table.querySelectorAll('tr[data-skill]').forEach(function (row) {
    var id = row.getAttribute('data-skill');
    var name = row.querySelector('.skill').firstChild.textContent.trim();
    levels.forEach(function (level) {
      var td = document.createElement('td');
      td.className = 'mark';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'skill-' + id;
      input.value = level;
      input.setAttribute('aria-label', name + ': ' + level);
      td.appendChild(input);
      row.appendChild(td);
    });
  });
  table.querySelectorAll('tr.reflect[data-prompts]').forEach(function (row) {
    var td = document.createElement('td');
    td.colSpan = cols;
    var grid = document.createElement('div');
    grid.className = 'reflect-grid';
    row.getAttribute('data-prompts').split('|').forEach(function (pair) {
      var eq = pair.indexOf('=');
      var label = document.createElement('label');
      label.textContent = pair.slice(eq + 1);
      var input = document.createElement('input');
      input.type = 'text';
      input.autocomplete = 'off';
      input.setAttribute('data-save', pair.slice(0, eq));
      label.appendChild(input);
      grid.appendChild(label);
    });
    td.appendChild(grid);
    row.appendChild(td);
  });
});

/* Fill-in table: <table class="fill-table" data-key="key" data-cols="A|B"
   data-rows="Row one|Row two" data-lines="1">. A header row of data-cols (after
   an empty corner, or data-corner), then one row per data-rows label with a
   writing box in each column, saved as key-<row>-<col> (counting from 0). */
Worksheet.component('fill-table', 'table.fill-table', function (table) {
  if (table.querySelector('tbody')) return;
  var key = table.getAttribute('data-key');
  var cols = table.getAttribute('data-cols').split('|');
  var rows = table.getAttribute('data-rows').split('|');
  var lines = table.getAttribute('data-lines') || '1';
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var html = '<thead><tr><th scope="col">' + esc(table.getAttribute('data-corner') || '') + '</th>' +
    cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
  rows.forEach(function (r, i) {
    html += '<tr><th scope="row">' + esc(r) + '</th>' + cols.map(function (c, j) {
      return '<td><textarea rows="' + lines + '" data-lines="' + lines + '" data-save="' + esc(key + '-' + i + '-' + j) +
        '" aria-label="' + esc(r + ', ' + c) + '"></textarea></td>';
    }).join('') + '</tr>';
  });
  table.innerHTML = html + '</tbody>';
});
