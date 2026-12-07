# The Retro Arcade
## Honors Python Semester Final Project

### The Challenge

The golden age of arcade gaming produced some of the most recognizable video games in history. Despite limited processing power, memory, graphics and sound, game developers created engaging experiences through clever programming, interesting mechanics and creative design.

For your semester final project, you will become one of those developers.

Your challenge is to design and develop an original retro style video game using Python and CMU Graphics. Your game may be inspired by a classic arcade or console game, combine mechanics from several different games, or introduce an entirely original concept.

At the conclusion of the project, we will transform our classroom into a retro arcade, where you will have an opportunity to showcase your game and play games developed by your classmates.

### Project Objectives

Your game should demonstrate your ability to:

- Apply the programming concepts introduced throughout the semester.
- Use top down design to break a complex problem into manageable tasks.
- Organize and manipulate collections of data using lists.
- Develop reusable functions that perform specific tasks.
- Use Boolean expressions and conditionals to make decisions.
- Respond to user input and events.
- Test, debug and refine a program.
- Develop a complete, interactive experience for an end user.

### Game Requirements

Your game must include the following:

**Title Screen**

- An original game title.
- A brief explanation of the game's objective.
- Instructions explaining how to play.
- A way to begin the game.

**Gameplay**

- Meaningful player interaction using the keyboard, mouse or both.
- A clear objective or challenge.
- Dynamic game elements that change during gameplay.
- Multiple game objects that are managed programmatically.
- A way to track player progress, such as score, lives, time or levels.
- A challenge that increases as the game progresses.

**End Screen**

- A clear indication that the game has ended.
- Feedback about the player's performance.
- An option to restart the game without restarting the program.

### Programming Requirements

Your program must demonstrate the following programming concepts through meaningful implementation.

| Concept | Requirements |
|---|---|
| Conditionals | At least 10 meaningful conditional statements, including the appropriate use of logical operators (`and`, `or`, `not`). |
| Variables | At least 5 meaningful variables, including integers, strings and booleans. |
| Functions | At least 3 student defined functions, separate from the standard CMU Graphics event handlers, that are correctly implemented and utilized. |
| Helper Functions | Functions have clear responsibilities and reduce duplication or complexity elsewhere in the program. |
| Loops | Loops are used appropriately to perform repeated tasks and process collections of data. |
| Lists | At least 3 meaningful lists are created and utilized. Multiple list methods are used to manage data during gameplay. |
| Naming Conventions | Variables, lists and functions have meaningful, descriptive names. |
| Documentation | Comments explain the purpose of functions, event handlers and complex sections of code. |

Programming constructs must contribute to the functionality of your game. Simply including a programming concept without a meaningful purpose does not demonstrate proficiency.

### Design Expectations

Your game should capture the spirit of retro gaming. This might include simple geometric graphics, pixel art, a limited color palette, repetitive gameplay, increasingly difficult challenges or a focus on achieving a high score.

You are not being assessed on your artistic ability. Simple graphics are perfectly acceptable. Focus on creating a game that is enjoyable, understandable and functional.

A small, polished game is preferable to an ambitious, unfinished game.

### Development Process

**Phase 1: Concept and Planning**

Develop your game concept, identify its core mechanics and complete the game planning guide. Obtain approval before beginning development.

**Phase 2: Prototype**

Create a simplified version of your game that demonstrates player interaction and the primary game mechanic. Do not worry about visual polish at this stage.

**Phase 3: Development**

Implement the remaining game mechanics, manage game objects, track player progress and develop the different game screens.

**Phase 4: Playtesting and Refinement**

Have other people play your game. Identify programming errors, confusing instructions, gameplay issues and opportunities for improvement.

**Phase 5: Arcade Showcase**

Present your completed game during our classroom arcade showcase. You should also be prepared to demonstrate and explain how your program works.

### Assessment

Your project will be evaluated in three areas:

**Programming Proficiency**

How effectively you demonstrate the programming concepts introduced throughout the semester.

**Game Development**

How successfully your program provides a complete, functional and understandable gaming experience.

**Individual Understanding**

Your ability to explain your design decisions, trace your code and demonstrate an understanding of the programming techniques used in your project.

# The Retro Arcade
## Game Development Planning Guide

**Developer:**

**Working Game Title:**

---

## Part 1: Game Concept

Before you begin writing code, establish what you want to create. Think about the experience of playing your game rather than the details of implementing it.

**1. What is the name of your game?**

**2. What existing games, if any, inspired your idea?**

**3. Describe your game in three to five sentences.**

Imagine that you are describing your game to someone who has never played it.

**4. What is the player's primary objective?**

**5. What actions can the player perform?**

**6. What obstacles or challenges will the player encounter?**

**7. How will the player measure their success or progress?**

**8. What causes the game to end?**

**9. How will the game become more challenging as the player progresses?**

---

## Part 2: Visual Design

Sketch the three primary screens of your game. Your sketches do not need to be artistic or detailed. Their purpose is to communicate the layout, important visual elements and information presented to the player.

### Title Screen

Consider:

- Game title
- Instructions
- Game objective
- How the player starts the game

### Gameplay Screen

Consider:

- Player controlled objects
- Enemies, obstacles or collectibles
- Score and other progress indicators
- Boundaries and playing area
- Information the player needs during gameplay

### End Screen

Consider:

- Final score or results
- Winning or losing messages
- How the player restarts the game

---

## Part 3: Game Mechanics

Game mechanics are the rules and interactions that determine how a game works.

Identify at least five important mechanics in your game. Describe what causes each mechanic to occur and what should happen as a result.

| Game Mechanic | Trigger or Condition | Expected Result |
|---|---|---|
| Example: Collect a coin | Player touches a coin | Coin disappears and score increases |
| | | |
| | | |
| | | |
| | | |
| | | |

**Which of these mechanics is most important to making your game playable?**

This mechanic should be the focus of your initial prototype.

---

## Part 4: Variables and Game Data

What information will your program need to remember throughout the game?

Identify at least five variables that will store important information. Include examples of integers, strings and booleans.

| Proposed Variable | Data Type | Initial Value | Purpose |
|---|---|---|---|
| Example: score | int | 0 | Tracks the player's points |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

You may discover that additional variables are needed as you develop your game.

---

## Part 5: Collections and Lists

Games frequently contain collections of similar objects. Rather than writing separate code to control every object, developers can use lists to organize, access and manipulate collections.

Identify at least three meaningful lists that your game will use.

### List 1

- Proposed name:
- What will the list contain?
- When will items be added?
- When will items be removed, replaced or otherwise modified?
- How will the program process the items in this list?

### List 2

- Proposed name:
- What will the list contain?
- When will items be added?
- When will items be removed, replaced or otherwise modified?
- How will the program process the items in this list?

### List 3

- Proposed name:
- What will the list contain?
- When will items be added?
- When will items be removed, replaced or otherwise modified?
- How will the program process the items in this list?

**What list methods do you anticipate using in your program, and why?**

Not every list needs to change during gameplay. Some lists may contain information that remains constant, while others may grow, shrink or change as the game progresses.

---

## Part 6: Decisions and Conditionals

Your program will need to make decisions based on user input, game conditions and interactions between objects.

Identify at least ten decisions that your program will need to make. You do not need to write the actual Python code yet.

| Decision or Condition | What Happens When It Is True? |
|---|---|
| Example: Has a projectile hit an enemy? | Remove the projectile and enemy, and increase the score. |
| 1. | |
| 2. | |
| 3. | |
| 4. | |
| 5. | |
| 6. | |
| 7. | |
| 8. | |
| 9. | |
| 10. | |

**Identify two decisions that might require checking multiple conditions using logical operators.**

---

## Part 7: Event Driven Programming

Consider how your program will respond to user input and changes over time.

Identify which event handlers your game will need and describe their responsibilities.

You do not need to use every event handler.

| Event Handler | Responsibilities in Your Game |
|---|---|
| `onStep()` | |
| `onKeyPress()` | |
| `onKeyRelease()` | |
| `onKeyHold()` | |
| `onMousePress()` | |
| `onMouseRelease()` | |
| `onMouseMove()` | |
| `onMouseDrag()` | |

**What tasks will need to occur repeatedly while the game is being played?**

**What tasks will occur only in response to player input?**

---

## Part 8: Top Down Design

Rather than attempting to write your entire game at once, break your program into smaller, manageable tasks.

Begin by identifying the major responsibilities of your program. Then determine how those responsibilities could be divided into smaller functions.

Create a top down design diagram for your game.

Consider responsibilities such as:

- Preparing the game
- Managing player movement
- Updating game objects
- Detecting interactions
- Tracking player progress
- Managing game states

Your design should reflect the specific needs of your game.

Identify at least three functions that you anticipate creating.

| Proposed Function Name | Responsibility | Information Needed (Parameters) | Result, If Any |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

Remember that each function should have one clear responsibility. Event handlers may call several helper functions to accomplish larger tasks.

---

## Part 9: Game States

Your program must behave differently depending on whether the player is viewing the title screen, actively playing or viewing the end screen.

Complete the following table.

| Game State | What Is Displayed? | What Can the Player Do? |
|---|---|---|
| Title | | |
| Playing | | |
| Game Over | | |

**How will your program remember which state it is currently in?**

**What causes the program to transition between states?**

**What information and game objects will need to be reset when the player starts a new game?**

---

## Part 10: Development Priorities

Professional developers prioritize features so that they can produce a working product even when time is limited.

Divide your planned features into three categories.

### Must Have

Essential features required for the game to function. Without these features, the game would not be playable.

- 
- 
- 

### Should Have

Features that improve the experience and help complete your original vision.

- 
- 
- 

### Could Have

Additional features that you will attempt only after the essential features are complete and working.

- 
- 
- 

### Minimum Playable Game

Describe the simplest version of your game that someone could successfully play.

This is your first major development goal.

---

## Part 11: Anticipated Challenges

**What part of your game do you expect will be the most difficult to program?**

**What programming concepts or techniques might you need to review?**

**How could you simplify your game if development becomes more difficult than expected?**

---

## Part 12: Project Approval

Before beginning development, review your proposal.

- [ ] My game has a clear objective.
- [ ] My game provides meaningful player interaction.
- [ ] My game has enough complexity to demonstrate the required programming concepts.
- [ ] My game has three meaningful uses for lists.
- [ ] I have identified appropriate uses for loops and conditionals.
- [ ] I have broken my program into smaller tasks and functions.
- [ ] I have identified a realistic first prototype.
- [ ] My project can reasonably be completed in the available time.

**Teacher Feedback:**

**Required Revisions:**

**Project Status:** Approved / Revise and Resubmit