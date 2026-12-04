# AR1 Semester 1 Final Review

## Overview

**Duration:** Approximately 90 minutes (one double period)  
**Delivery:** SyncDeck, ActiveBits, individual whiteboards, and brief physical demonstrations

The review emphasizes retrieval, application, and misconception correction rather than reteaching the semester. Students should practice applying familiar engineering principles to unfamiliar situations, rather than memorizing the example questions.

Three professional roles provide a common theme throughout the review:

- **Think Like a Technician:** Interpret, measure, and follow procedures.
- **Think Like an Engineer:** Calculate, predict, and design.
- **Think Like a Troubleshooter:** Diagnose, evaluate, and correct.

## Exam Blueprint Analysis

The 30 example questions in `RET 105 Blueprints - Sem 1 Blueprint.csv` can be grouped into six content areas.

| Content area | Questions | Share | Topics |
| --- | ---: | ---: | --- |
| Automation and Safety | 3 (1–3) | 10% | Automation vs. robotics, SDS, manufacturer documentation |
| Technical Drawings and Measurement | 5 (4–8) | 17% | Drawing purpose, diameter symbols, sketch dimensions, variable relationships, measurement precision |
| Fluid Power | 8 (9–16) | 27% | Actuator selection, pneumatic grippers, compressibility, safety, air supply, displacement, valve operation, flow control |
| Mechanical Linkages | 6 (17–22) | 20% | Gear ratios, reductions, RPM, torque, idlers, compound gear trains |
| CAD and Drafting | 5 (23–27) | 17% | Third angle projection, hidden lines, closed profiles, concentric constraints, parametric modeling |
| Robotic Systems | 3 (28–30) | 10% | Degrees of freedom, position and orientation, robot topology selection |

Fluid power and mechanical linkages account for 14 of the 30 examples, or approximately 47%. These topics also benefit from extended calculation and causal reasoning practice.

**Planning assumptions:** The example questions do not establish official exam weighting. The categories above are instructional groupings, and some topics overlap. Electrical circuits, PLCs, and other standards not represented in the examples are excluded. Additional activities involving robot types and unequal syringe sizes extend the underlying concepts rather than reproduce the examples.

## Schedule

| Time (minutes) | Activity | Focus |
| --- | --- | --- |
| 0–10 | Diagnostic Warmup | Independent retrieval across all topics |
| 10–25 | Think Like a Technician | Safety, drawings, measurement, CAD |
| 25–45 | Mechanical Linkage Challenge | Gear calculations and mechanical reasoning |
| 45–65 | Fluid Power Detective | Circuit interpretation and troubleshooting |
| 65–75 | Choose the Robot | Robot selection and degrees of freedom |
| 75–90 | Mixed Final Review | Independent practice and targeted corrections |

## Phase 1: What Do You Remember? (10 minutes)

**Purpose:** Identify knowledge gaps and misconceptions before the guided review.

- Present approximately 12 short independent questions, two from each content area, through SyncDeck.
- Ask students to indicate confidence in their answers: confident, somewhat confident, or guessing.
- Collect responses before revealing answers. Use the results to adjust emphasis during the review.
- Have students begin marking their readiness checklist.

Prioritize confidently incorrect responses, since these indicate misconceptions rather than simple uncertainty. Keep questions brief so the diagnostic does not consume the review period.

## Phase 2: Think Like a Technician (15 minutes)

**Scenario:** A technician must manufacture and install a replacement mounting bracket for an automated machine.

| Investigation | Student activity | Suggested interaction |
| --- | --- | --- |
| Interpret the drawing | Identify dimensions, diameter symbols, hidden features, and principal view placement. | Annotate a dimensioned orthographic drawing. |
| Inspect the part | Select an appropriate measuring instrument and explain why its precision matters. | Compare a ruler and digital caliper reading against a required dimension. |
| Fix the model | Identify an open sketch profile, choose a concentric constraint, and propose an efficient workflow for a symmetrical part. | Mark a sketch error, choose a constraint, and sequence modeling steps. |
| Follow procedures | Select the correct source of installation instructions or chemical spill information. Distinguish an automated machine from a robotic system. | Scenario questions and brief justification. |
| Predict a change | Determine how changing an input affects an output in a simple mathematical relationship. | Quick calculation or prediction. |

Keep CAD review conceptual rather than procedural. Students do not need to open Onshape and build another part during this review.

**Materials:** Dimensioned bracket drawing, orthographic views, ruler and caliper examples, sketch screenshots, and short workplace scenarios.

## Phase 3: Mechanical Linkage Challenge (20 minutes)

**Purpose:** Progress from simple gear calculations to compound systems and design decisions.

Have students solve each problem independently on whiteboards before discussing answers. Use diagrams that clearly distinguish driver, driven, idler, and shared shaft gears.

### Challenge 1: Simple Gear Train

A 10 tooth driver turns a 40 tooth driven gear at an input speed of 800 RPM.

- Calculate the reduction ratio and output RPM.
- Predict the change in torque and direction.

**Teacher reference:** 4:1 reduction, 200 RPM, opposite direction, ideal torque multiplication of four (actual torque is affected by losses).

### Challenge 2: Add an Idler

A 10 tooth driver turns a 25 tooth idler, which turns a 20 tooth driven gear.

- Determine the overall ratio.
- Compare the system with a direct mesh between the driver and driven gears.
- Explain the design purpose of an idler.

**Teacher reference:** 2:1 reduction. The idler changes the direction relative to a direct mesh, but not the overall speed ratio. The driver and final driven gear rotate in the same direction.

### Challenge 3: Compound Gear Train

A 12 tooth driver meshes with a 36 tooth gear. A 10 tooth gear on the same shaft as the 36 tooth gear drives a final 40 tooth gear. Use an input speed of 600 RPM.

- Calculate each stage's reduction ratio.
- Determine the overall reduction and output RPM.
- Explain why the two gears on the shared shaft rotate at the same speed.

**Teacher reference:** Stage ratios of 3:1 and 4:1; overall reduction of 12:1; output of 50 RPM.

### Challenge 4: Reverse Engineering

Give students a desired output speed and a selection of available gears. Ask them to design a gear train that satisfies the requirement and explain their choices.

### Misconceptions to Address

- A larger driven gear increases speed.
- An idler changes the overall gear ratio.
- Compound gear ratios are added rather than multiplied.
- Gear ratio and gear reduction mean exactly the same thing.
- Increasing torque necessarily increases speed.

Use a consistent convention: reduction ratio = driven teeth / driver teeth; output RPM = input RPM / reduction ratio. For compound trains, multiply the stage ratios.

## Phase 4: Fluid Power Detective (20 minutes)

**Purpose:** Predict system behavior, trace circuits, and diagnose faults.

Use prepared demonstrations, diagrams, or simulations instead of asking students to assemble complete VEX circuits again.

### Investigation A: Predict the Movement

Show equal and unequal water filled syringes connected by tubing.

- Predict output displacement when the input plunger moves.
- Compare the force and displacement of unequal piston areas.
- Explain how replacing water with air changes the behavior.

### Investigation B: Trace the Circuit

Show a double acting cylinder connected to a pushbutton operated, spring return directional control valve.

- Trace air from the supply to the cylinder and from the cylinder to exhaust.
- Predict the cylinder's movement when the button is pressed and released.
- Identify the component responsible for returning the valve spool.
- Identify the compressor and receiver as parts of the air supply system.

### Investigation C: Diagnose the Fault

A pneumatic cylinder extends more slowly than normal despite steady compressor pressure.

- Identify possible restrictions or faults in the flow control path.
- Distinguish pressure from flow and explain their effects on force and speed.
- Predict the effect of adjusting a flow control valve.
- Explain why a normal supply pressure reading alone does not rule out downstream faults.

### Investigation D: Choose the Technology

Present industrial applications such as lifting a heavy load, operating a press, and handling delicate consumer goods with a robotic gripper.

- Choose hydraulic or pneumatic actuation and justify the choice.
- Compare compressibility, force capability, and suitability for the task.
- Explain how pneumatic grippers can improve product handling when appropriately controlled.
- Identify safe procedures before servicing fluid power equipment: isolate energy sources, release stored pressure, secure loads, and verify a safe condition according to approved procedures.

**Materials:** Prepared syringes, pneumatic schematic or VEX circuit illustration, directional valve and flow control diagrams, optional simulation, and application scenarios.

## Phase 5: Choose the Robot (10 minutes)

Present manufacturing jobs and have students select a suitable robot topology.

| Robot type | Example application | Selection criteria |
| --- | --- | --- |
| Cartesian | Move parts along three linear axes | Linear motion and defined workspace |
| SCARA | Rapid assembly on a horizontal work surface | Speed and assembly motion |
| Articulated | Weld around complex three dimensional geometry | Reach, flexibility, and orientation |
| Delta | Rapid sorting of lightweight products on a conveyor | Speed and low payload |

Ask students to justify each choice using speed, payload, accuracy, reach, or flexibility rather than merely identifying the robot by appearance.

Finish with a physical demonstration using an object that students translate and rotate in space. Identify three translational and three rotational degrees of freedom. Explain that six independent degrees of freedom describe arbitrary position and orientation in three dimensional space, within a robot's reachable workspace.

## Phase 6: Mixed Final Review (15 minutes)

Use an independent SyncDeck assessment or a short Gimkit with approximately 20 brief questions covering all six content areas. SyncDeck is preferred because individual misconceptions can be identified more directly.

- Mix topics so students must determine which principle applies without being told the category.
- Use new situations and numerical values rather than duplicate the blueprint questions.
- Target 10 minutes of response time and reserve five minutes for correcting the lowest scoring questions. Reduce the question count if calculation or diagram questions require more time.
- Have students update their readiness checklist and identify topics requiring additional study.

## Materials to Develop

- [ ] SyncDeck review presentation with six phases
- [ ] Approximately 12 diagnostic questions and confidence prompts
- [ ] Technician scenario with a dimensioned bracket drawing and sketch examples
- [ ] Progressive gear train diagrams and teacher solutions
- [ ] Fluid power diagrams, prepared demonstrations, and troubleshooting scenarios
- [ ] Robot topology images and selection scenarios
- [ ] Approximately 20 mixed review questions with explanations
- [ ] Printable student readiness checklist

## Student Final Exam Readiness Checklist

Mark a statement when you can demonstrate the skill independently, not simply recognize the vocabulary.

### Automation and Safety

- [ ] I can distinguish automation from robotics.
- [ ] I can identify appropriate safety and manufacturer documentation.

### Technical Drawings and Measurement

- [ ] I can interpret dimensions and drawing symbols.
- [ ] I can select an appropriate measurement instrument.
- [ ] I can predict how changing one variable affects another.

### CAD and Drafting

- [ ] I can interpret orthographic views and hidden lines.
- [ ] I can identify problems with sketch profiles.
- [ ] I can select appropriate sketch constraints.
- [ ] I can explain efficient parametric modeling techniques.

### Mechanical Linkages

- [ ] I can calculate gear ratios and output RPM.
- [ ] I can predict changes in torque and speed.
- [ ] I can explain the purpose of an idler gear.
- [ ] I can calculate compound gear ratios.

### Fluid Power

- [ ] I can compare hydraulic and pneumatic systems.
- [ ] I can predict fluid displacement and compression behavior.
- [ ] I can identify fluid power components and their functions.
- [ ] I can trace and troubleshoot pneumatic circuits.
- [ ] I can explain fluid power safety procedures.

### Robotic Systems

- [ ] I can explain degrees of freedom.
- [ ] I can distinguish common industrial robot types.
- [ ] I can select an appropriate robot for a given task.

## Instructional Priorities if Time Runs Short

Preserve the independent diagnostic, the gear ratio progression, circuit tracing and troubleshooting, and final misconception correction. Shorten the number of scenarios or mixed review questions rather than eliminate the opportunity for students to explain their reasoning.
