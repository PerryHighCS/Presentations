# AR1 Fluid Power Daily Lesson Plans

Teach this sequence over fifteen 45-minute periods. Days 1–9 develop fluid power concepts and bench skills. Days 10–15 use those skills to design, build, and hand off a VEX pneumatic assembly-line station. If printing takes longer than expected, repeat the Day 13 build period and keep the commissioning and handoff periods. The [unit plan](AR1_Fluid_Power_Unit_Plan.html) provides the full ADE standards map.

## Unit setup

- **Every day:** Project the linked deck through SyncDeck. Students need engineering notebooks and pencils. Have one device per student when collecting individual simulation evidence and one per team for CAD and project records.
- **Stocking assumption:** Plan one VEX circuit per build team and one set of syringe equipment per active lab station. Duplicate the three Day 2 stations if several groups would otherwise be waiting. The quantities below are staging estimates.
- **VEX bench set, per team:** One V5 Pneumatics Kit (276-8750) or equivalent kit components. Stage one air tank with fill valve, gauge and tee, directional shut-off fitting, regulator, double-acting solenoid with driver cable, double-acting cylinder, 4 mm tubing, and matching fittings and plugs. Provide one approved electrical command setup per circuit. For a V5 Brain setup, include a charged battery and a tested control program. Share a teacher-managed compressor and compatible fill connection, tubing cutter, and spare tubing and fittings. Provide safety glasses for everyone at the benches.
- **Before any physical air test:** Have the teacher approve the circuit, pressure and motion clearance. Use the classroom 50 psi regulated setting for Days 7–8 and keep the tank within its 100 psi limit. Secure components, guard pinch points, keep people clear of the stroke, and hand-tighten pneumatic fittings. Close the classroom shut-off valve to vent downstream and verify zero downstream pressure before changing tubing or hardware. The tank upstream remains charged. Use the teacher-approved tank discharge procedure and verify the tank gauge reads zero before disassembly or storage. Use simulations or existing symptoms for fault investigations.

## Day 1. Introduction to fluid power

**Objective and evidence (ADE 7.1).** Distinguish hydraulic and pneumatic systems using an annotated reading, a 4–6 sentence summary, and an individual comparison with applications.

**Equipment and materials**

- Per student: one assigned article, the PHS summary and notes sheet, a pencil, and a highlighter.
- For the class: copies of both articles. Plan same-article pairs first, then cross-article pairs.

**45-minute sequence**

1. **5 min**. Classify an opening machine example and justify the prediction.
2. **15 min**. Preview, annotate, write a one-sentence gist, and draft a summary using the PHS sentence starters.
3. **8 min**. Exchange summaries with a same-article reader and revise using the rubric.
4. **10 min**. Exchange with a different-article reader and record a similarity, difference and application for each system.
5. **7 min**. Synthesize the comparison and collect an individual exit response about one advantage and one limitation of each system.

**Teaching materials.** [Introduction deck](1%20-%20Intro_to_Fluid_Power.html), [PHS summary and student notes](https://docs.google.com/document/d/1spcJj2rMK7S3-ISHDDIsqNXCYo18PDt-BbSglz7T-gs/edit), [pneumatics reading](https://drive.google.com/file/d/1EiDBoBfTyqQWdZKaJOdJwLOzL_jXPW7G/view), [hydraulics reading](https://drive.google.com/file/d/1cOUphw-m6WX4ADd5aBTKVSHapGRHGz-w/view).

## Day 2. Syringe lab

**Objective and evidence (ADE 7.3, 7.4, 7.8, 7.10).** Build and examine a water-filled hydraulic circuit, compare input and output travel, and use evidence to diagnose a hydraulic fault. Collect the lab sheet with labeled sketches, measured travel and observations, plus an individual cause, evidence and remedy response.

**Equipment and materials**

- Per station: one compatible length of tubing, a ruler with centimeter marks, masking tape, a marker, a cup of water, paper towels, and a spill tray.
- Station 1: two matching needleless syringes.
- Station 2: two matching needleless syringes.
- Station 3: one small and one large needleless syringe, plus an optional light load such as an eraser or a few washers.
- Per student: safety glasses and one handout.
- Before class, check fit, mark starting positions, post station directions, and test the rotation timer.

**45-minute sequence**

1. **7 min**. Review gentle hand operation, safe positioning and spill cleanup, then predict each station's outcome.
2. **24 min**. Rotate through three 8-minute stations. At Station 1, compare air and water with a 1 cm input push and observe delay and rebound. At Station 2, assemble or reconnect the water-filled matched pair, measure output travel for a 1 cm push and switch roles. At Station 3, use the water-filled unequal pair, test a 1 cm input in both directions, and record output travel and perceived resistance.
3. **9 min**. Compare results and run the deck's Station 2 service call. Have students identify evidence of trapped air and propose purging it before retesting.
4. **5 min**. Drain and reset the stations and collect an exit explanation of the force and travel trade-off. Record perceived force as qualitative evidence.

**Teaching materials.** [Pushing on Fluids deck](2%20-%20Pushing_on_Fluids.html), [PHS Day 2 lab handout and station directions](https://docs.google.com/document/d/1oZ27BCgpNN3YmJytn-_sYNk4BsLuIkhJeURh-qASa7Q/edit).

## Day 3. Pascal’s Law

**Objective and evidence (ADE 7.3).** Calculate pressure and ideal output force, and explain how piston area affects travel. Collect one worked calculation with units and one explanation that refers to the syringe lab.

**Equipment and materials**

- Per student: one practice sheet and a calculator.
- Day 2 measurements for reference.
- Optional demonstration: one water-filled pair of unequal syringes.

**45-minute sequence**

1. **5 min**. Revisit the unequal-syringe results and predict which piston gives more force and travel.
2. **12 min**. Teach `P = F/A` and `F = PA`. Work through 10 lbf on 0.5 in² giving 20 psi, then 80 lbf at a 4 in² output.
3. **6 min**. Use the deck model to compare force and travel as output area changes.
4. **15 min**. Guide PHS problem 6, then assign 8, 9 and 19 for independent work. Use 12 as an extension.
5. **7 min**. Connect trapped air to Boyle’s Law at constant temperature using absolute pressure, then collect an exit prediction for doubling output area at fixed input conditions.

**Teacher check.** Problem 6 gives 20 psi. Problem 8 gives 8 psi and 16 lbf. Problem 9 gives 30 psi and 15 lbf input. In problem 19, the ideal larger piston has ten times the area and gives ten times the force for one-tenth the travel.

**Teaching materials.** [Pascal’s Law deck](3%20-%20Pascals_Law.html), [PHS Day 3 practice problems](https://docs.google.com/document/d/1IQdgcvjjSgr8xLavAx7IqKh_hLYK8tymQJu2izfvdLs/edit).

## Day 4. Pressure sources, cylinders and vacuum

**Objective and evidence (ADE 7.2, 7.6, 7.7).** Trace pneumatic and hydraulic power chains, identify cylinder parts and select a vacuum application. Collect two annotated power-chain diagrams and one vacuum application with a seal-related limitation.

**Equipment and materials**

- Teacher demonstration: an unpressurized VEX tank and cylinder, a suction cup, a smooth nonporous sample, and a porous or textured sample.
- Drawing paper or notebook space.
- PHS case-study prompt, if assigned.

**45-minute sequence**

1. **5 min**. Predict where pressure comes from.
2. **10 min**. Diagram compressor and receiver versus pump and reservoir, then connect Boyle’s Law to air stored in the VEX tank.
3. **15 min**. Label the piston, rod, cap end and rod end. Compare single-acting and double-acting cylinders and predict why available force differs between strokes at equal pressure.
4. **10 min**. Test the suction cup on both surfaces and discuss packaging, cleaning, semiconductor manufacturing and scientific research.
5. **5 min**. Collect diagrams and a vacuum exit response. Use the industry case study for follow-up research.

**Teaching materials.** [Pressure Into Motion deck](4%20-%20Pressure_Into_Motion.html), [PHS student guide and industry case study](https://docs.google.com/document/d/12Kyc8d7fPnjzr6qdR_NCULuBLqWSzUV5eJTNCAA8o5k/edit).

## Day 5. Directional control valves

**Objective and evidence (ADE 7.3, 7.10).** Trace supply and exhaust in both VEX solenoid states. Collect a port map, a two-state airflow table and a proposed check for reversed cylinder motion.

**Equipment and materials**

- For inspection: an unpressurized VEX double-acting solenoid, a driver cable, and short labeled tubing.
- PHS valve worksheet or notebook space.
- A device for the valve explorer.

**45-minute sequence**

1. **5 min**. Propose a control for the dump-truck tailgate.
2. **10 min**. Compare the detented push-pull valve and spring-return pushbutton and identify ports, positions and normal flow paths.
3. **15 min**. Trace P-to-A and B-to-R, then P-to-B and A-to-R in the VEX explorer. Trace the tubing to determine cylinder direction.
4. **10 min**. Compare the VEX port layout and industrial 5/2 symbol, then use the reversed-motion scenario to distinguish swapped tubing from swapped driver plugs.
5. **5 min**. Collect the port map and trace.

**Teaching materials.** [Controlling Motion deck](5%20-%20Controlling_Motion.html), [PHS Turning Pressure into Motion worksheet](https://docs.google.com/document/d/1FqJikEaBRjdZCasCs2fQwDfakLmZhnorFYzwlhm8fYk/edit), using questions 3–12 as a guide.

## Day 6. Pneumatic schematics and industrial simulation

**Objective and evidence (ADE 7.5, 7.10).** Translate a physical layout into a functional schematic and test an industrial electro-pneumatic circuit under two operating conditions. Collect a labeled VEX schematic and an individual two-trial industrial simulation record.

**Equipment and materials**

- Graph paper and pencils.
- Symbol reference from the deck.
- Student devices. Open the deck's industrial simulation before class.

**45-minute sequence**

1. **5 min**. Match schematic symbols with components.
2. **10 min**. Model a supply-to-valve-to-cylinder drawing and trace its exhaust path.
3. **12 min**. Have pairs draw the VEX circuit with tank, regulator, valve, A/B lines, cylinder and exhaust.
4. **13 min**. Have students command the industrial 5/2 circuit and vary pressure or load while holding the other settings constant. Record each setting, prediction, observed motion and airflow, then explain the change.
5. **5 min**. Collect both artifacts and compare how the industrial and VEX diagrams represent the same directional function.

**Teaching materials.** [Pneumatic Schematics deck](6%20-%20Pneumatic_Schematics.html), [PHS symbol practice and schematic challenges](https://docs.google.com/document/d/1FqJikEaBRjdZCasCs2fQwDfakLmZhnorFYzwlhm8fYk/edit), using questions 13–19 and 22 selectively.

## Day 7. VEXploration circuit build

**Objective and evidence (ADE 7.4, 7.7, 7.9).** Assemble, operate and shut down a basic VEX pneumatic circuit. Collect a labeled schematic, a teacher-observed safety check and a two-state test log.

**Equipment and materials**

- Per team: one VEX bench set and the exploration handout.
- Per cylinder: a secure base or bench mount.
- Safety glasses.
- Before class, set up and test the shared fill station and each command setup.

**45-minute sequence**

1. **7 min**. Identify the components and rehearse safe connection and shutdown.
2. **8 min**. Sketch the tank, shut-off, regulator, solenoid, cylinder and exhaust.
3. **15 min**. Mount the cylinder, assemble the unpressurized circuit, and request the teacher's pre-air inspection.
4. **10 min**. Charge at the supervised station and test both commands with the regulator at 50 psi. Record the corresponding airflow and actual motion.
5. **5 min**. Shut down and have each student identify the component that stores the air and the path that exhausts it.

**Teaching materials.** [Building the VEX Circuit deck](7%20-%20Building_the_VEX_Circuit.html), [PHS VEX Pneumatics Exploration](https://docs.google.com/document/d/17FoFMUbglxfHOHSVjCsd5tRIHQpppJLQh47u6wSpKuk/edit), Parts 1–2.

## Day 8. VEXploration speed control

**Objective and evidence (ADE 7.3, 7.9, 7.10).** Produce slow extension and fast retraction and explain the meter-out path. Collect baseline and modified trials at the same pressure setting, a revised schematic and a fault explanation.

**Equipment and materials**

- Per team: the tested Day 7 setup, one compatible VEX cylinder flow-control fitting, and a stopwatch or video timer.
- Safety glasses.
- Shared fill station and command setup.
- Access to the deck simulator and Day 7 schematics.

**45-minute sequence**

1. **6 min**. Record baseline extension and retraction at 50 psi.
2. **10 min**. Predict placement and test configurations in the simulator.
3. **15 min**. Shut off and verify the circuit is safe, install the classroom meter-out fitting at the rod-end cylinder port, then get approval and retest at the baseline setting.
4. **9 min**. Compare trials, annotate the exhaust restriction on the schematic and diagnose the deck's mystery cylinder.
5. **5 min**. Shut down and collect the trial table. Have students identify which chamber exhausts during the slowed stroke.

**Teaching materials.** [Controlling Speed deck](8%20-%20Controlling_Speed.html), [PHS VEX Pneumatics Exploration](https://docs.google.com/document/d/17FoFMUbglxfHOHSVjCsd5tRIHQpppJLQh47u6wSpKuk/edit), Parts 3–4.

## Day 9. VEXploration pivoting arm

**Objective and evidence (ADE 7.2, 7.4, 7.9, 7.10).** Turn linear cylinder travel into rotation and compare two rod attachment points. Collect a labeled arm sketch, two-hole test results, and an application that justifies pneumatic actuation.

**Equipment and materials**

- Per team: the Day 8 circuit, one VEX base plate, structural channels or brackets, and one pivot arm with two usable mounting holes.
- Pivot screws or shafts, rod-end mounting hardware, spacers, nuts, and compatible drivers.
- Safety glasses.
- A ruler or protractor for comparing motion.

**45-minute sequence**

1. **8 min**. Predict which hole gives more swing and identify both cylinder pivots.
2. **15 min**. Assemble the class's common pivot arm and check its full travel by hand with the air isolated.
3. **12 min**. Test each attachment point under the same conditions, isolating and verifying zero pressure before moving the attachment.
4. **5 min**. Match a symptom to a likely cause and propose a check.
5. **5 min**. Shut down and submit the sketch and comparison.

**Teaching materials.** [Actuator to Mechanism deck](9%20-%20Actuator_to_Mechanism.html), [PHS VEX Pneumatics Exploration](https://docs.google.com/document/d/17FoFMUbglxfHOHSVjCsd5tRIHQpppJLQh47u6wSpKuk/edit), Parts 5–6.

## Day 10. Assembly-line challenge kickoff

**Objective and evidence (ADE 7.2, 16.1).** Select a station concept that meets the constraints. Collect two concept sketches, a decision matrix, peer feedback and a short selection rationale.

**Equipment and materials**

- Per team: the project brief and rubric, graph paper, and rulers.
- For reference: a sample VEX base plate, cylinder, and functional printed part.

**45-minute sequence**

1. **7 min**. Introduce the station task and rubric.
2. **8 min**. Discuss which printed parts perform a useful function.
3. **13 min**. Sketch two possible stations and show how the product moves.
4. **10 min**. Score the concepts against task performance, fit, safety and feasibility.
5. **7 min**. Exchange feedback and record the selected concept and next revision.

**Project constraints.** Use one VEX base plate, a VEX linkage or movement system, at least one pneumatic cylinder and solenoid, demonstrable flow-controlled motion, and a functional printed part within 4 × 4 × 4 inches. Protect the operator from pinch points. Manual triggering is acceptable. Use the actual VEX air shut-off as the operator's air stop in the manual. Assess prototype and mechanism at 40%, printed part and CAD at 20%, notebook and schematic at 20%, and operator manual at 20%.

**Teaching materials.** [Assembly Line Challenge deck](10%20-%20Assembly_Line_Challenge.html), [PHS project brief and rubric](https://docs.google.com/document/d/1eDGxdHDQNyTkslmbUMILhGIqTBzs7QgC5k_RwpqxgOY/edit).

## Day 11. Layout, schematic and design review

**Objective and evidence (ADE 7.4, 7.9, 16.1, 16.5).** Produce a buildable layout and schematic. Collect the base-plate layout, annotated pinch points and guards, ISO-symbol schematic, and teacher review record.

**Equipment and materials**

- Per team: the selected concept, a base plate, representative VEX parts, and a product sample.
- A ruler or calipers, graph paper, and a symbol reference.
- An Onshape-capable computer per team.
- Teacher review checklist.

**45-minute sequence**

1. **10 min**. Draw the station footprint and mark mounting points, full travel and operator access.
2. **8 min**. Mark pinch points and design guards.
3. **10 min**. Draw the air path with tank, shut-off, regulator, valve, actuator, exhaust and flow control.
4. **12 min**. Run teacher reviews while teams check dimensions and start the printed part in Onshape.
5. **5 min**. Record required revisions and the approval status. Require approval before applying air on a later day.

**Teaching materials.** [Design Review deck](11%20-%20Design_Review.html).

## Day 12. Build the structure and submit the print

**Objective and evidence (ADE 7.4, 16.5).** Build an unpressurized mechanical assembly and submit a printable component. Collect a build checkpoint photo, an interface dimension check and the print queue entry.

**Equipment and materials**

- Per team: the approved layout, a VEX base plate, the specified structure and linkage parts, and pneumatic parts for fit checks.
- Fasteners, hand tools, and a ruler or calipers.
- An Onshape workstation per team.
- Teacher-managed printer, slicer, filament, and print queue.
- Safety glasses for bench work.

**45-minute sequence**

1. **5 min**. Assign build, CAD and recordkeeping tasks.
2. **10 min**. Verify interface dimensions against the real parts.
3. **22 min**. Build the frame and linkage, check travel by hand, and finish CAD in parallel. Export STL or STEP and submit it to the teacher's queue.
4. **8 min**. Check progress, log one risk or revision, and store parts and tools. Teams waiting on approval revise the design during build time.

**Teaching materials.** [Build Days deck](12%20-%20Build_Days.html).

## Day 13. Integrate the circuit and test the station

**Objective and evidence (ADE 7.4, 7.9, 7.10, 16.5, 16.6).** Integrate the printed component and test the guarded station. Collect a test log with a symptom, evidence, a change and a retest result.

**Equipment and materials**

- Per team: the VEX structure, printed part or fit-check mock-up, and VEX bench set with flow control.
- Mounting tools, guards, workpiece samples, and a timer.
- Safety glasses.
- Shared calipers, spare fittings, and teacher-managed printing.

**45-minute sequence**

1. **5 min**. Set a measurable acceptance check for motion or workpiece placement.
2. **12 min**. Fit the printed part, route tubing and check linkage clearance.
3. **7 min**. Conduct the teacher pre-air check for mounts, fittings, guards, shut-off and controls.
4. **15 min**. Test at approved pressure, record results and make one evidence-based revision.
5. **6 min**. Shut down, update the schematic and record the next action. Teams awaiting prints can check fits and draft operating instructions. Schedule final integration after the printed part arrives.

**Teaching materials.** [Build Days deck](12%20-%20Build_Days.html), including its pre-air checklist and troubleshooting reference.

## Day 14. Commission the station and test the manual

**Objective and evidence (ADE 7.4, 7.9, 7.10, 16.6).** Verify that the completed station performs its task and a peer can operate it safely using the manual. Collect a signed commissioning checklist, peer feedback, and revised operating and troubleshooting steps.

**Equipment and materials**

- Per team: the complete station, spare workpieces, a timer, and safety glasses.
- Current schematic and draft manual.
- Shared camera for labeled photographs and supervised fill station.

**45-minute sequence**

1. **5 min**. Set the acceptance criteria.
2. **12 min**. Verify repeatable task performance, controlled speed, guarded travel and accessible controls.
3. **10 min**. Finish the draft manual and mark the trigger, air shut-off and other controls on a photo or drawing.
4. **12 min**. Have a peer operate and shut down the station using the draft under teacher supervision.
5. **6 min**. Revise ambiguous steps, log any failed checks and shut down.

**Manual requirements.** Use 3–5 pages to cover the task, labeled controls, safe startup and operation, verified downstream depressurization and tank discharge for storage or disassembly, the pneumatic schematic, and a symptom-to-action troubleshooting table.

**Teaching materials.** [Commission and Hand Off deck](13%20-%20Commission_and_Hand_Off.html), commissioning portion.

## Day 15. Demonstrate and hand off the station

**Objective and evidence (ADE 7.2, 7.4, 7.9, 7.10, 16.6).** Demonstrate the station and explain how its air path, flow control and printed component support the task. Score the four rubric categories and check each student's understanding with a brief oral question.

**Equipment and materials**

- Per team: the commissioned station, workpieces, and safety glasses.
- Shared fill station.
- Display or submission location for final documents.
- Teacher scoring sheets.

**45-minute sequence**

1. **5 min**. Set up and verify pre-air checks.
2. **25 min**. Run team demonstrations or rotating stations if needed. Have students show the task, flow-controlled motion, printed part and safe shutdown.
3. **8 min**. Finish individual oral checks and submit the handoff package.
4. **7 min**. Reflect on one measured improvement and complete the teacher-approved shutdown, inventory and cleanup.

**Handoff package.** Submit the working prototype, STL or STEP file, dimensioned part drawing, brief explanation of the part's interface, process log with sketches and iteration evidence, final photos, current standard-symbol pneumatic schematic and 3–5 page operator manual. Ask each student to trace one state, explain one safety step or diagnose one documented symptom.

**Teaching materials.** [Commission and Hand Off deck](13%20-%20Commission_and_Hand_Off.html), demonstration portion.
