// HOW THIS FILE WORKS
// Each "## name" part is the pop-up text for one project on the Projects page.
// Keep it short: what it is, the problem, what you did, a few numbers.
// Lines that start with // are notes to yourself. They are never shown.
// **bold**, *italic*, [link](https://example.com), "- " for bullets, "### " for a small heading.
// Pictures: ![Caption](assets/img/file.jpg). The card's date and title are in projects.html.

## camera-mount
A small camera that tilts up and down on the main competition drone for McGill Aerial Design.

### The problem
The camera is about 30 × 20 × 20 mm. A print-in-place hinge has to be printed standing up, but the screw holes need the part lying flat. The two print orientations clash.

### What I did
- Designed a T-shaped mount that screws flat onto the frame through two side flaps.
- A micro servo (SG90 style) tilts a hinged plate that carries the camera.
- Compared three hinge options and chose an axle pin behind the camera plate, so the plate prints on its side.
- Added chamfers so every part prints without supports.
- Mostly finished; a better cable for the servo linkage is still to find.

## motor-arm
In progress. A thrust test stand that has to hold a motor and propeller still at up to 15 kgf (about 147 N).

### The problem
The bolted aluminum column sways when the motor runs, so the thrust readings are noisy and not repeatable. With the thrust line 0.8 m up, it also wants to tip.

### What I did
- Explained the sway: the column is a tall spring with a natural frequency, and the propeller can excite it.
- Sized a heavy concrete base against tipping with a safety factor of 2.5 (first estimate 140 kg, final design a 100 kg cast block).
- Checked the M5 base bolts: about 989 N on the most loaded bolt, a factor of safety of about 8.

## drone
Drone 3 of a four-drone post-disaster mapping fleet, designed in SolidWorks for McGill's MECH 390. It is the visual drone: a compact quadcopter that flies into confined spaces to find victims and assess damage.

### What I did
- Designed the airframe to fit through 0.5 by 0.5 m openings: about 356 mm diagonal, about 1.5 kg, with a tool-free battery swap in under a minute.
- Chose eight sensing inputs: visual and thermal cameras, three LiDAR sensors, GNSS, compass and the flight controller's IMU.
- Justified each choice in the report, including what I rejected (propeller guards, a 2-axis gimbal).
- Produced all 21 annex drawings, a 30-item exploded view and bill of materials.
- Scored the battery sub-assembly with the Lucas method: 75 % design efficiency, handling ratio 2.10, fitting ratio 2.80.

## jukebox
A personal project: a Minecraft-style jukebox that makes studying music accessible mechanically, without needing a phone or a laptop. Push a thin 3D-printed disk in and it plays that disk's track. Each disk holds an NFC tag, so there are no buttons and no screen.

### How it works
- An ESP32 reads the disk's NFC tag (NTAG213, Ø18 mm) through an MFRC522 reader.
- It tells a DFPlayer Mini to play the matching track from a microSD card through a 3 W speaker.
- A push-push latch is planned: push the disk in until it locks in a notch, push a little further and it ejects and releases.
- Work in progress: the electronics are wired on the bench, the enclosure and latch are next.

## injection-mold
A weather-resistant Raspberry Pi 4/5 case, and the two-plate injection mold, side-action cam and CNC toolpaths to make it. Team project for MECH 360 (Group 26).

### The problem
A Pi used outdoors needs protection from water and has to stay cool. The mold also had to be machinable on a small CNC mill within a fixed time limit.

### What the design does
- One cavity and no runner. The part stays on the moving half and is pushed out from the inside, so the outside stays unmarked.
- Two guide pins, milled on the male plate, make the plates close in the same place every cycle.
- One side action (a cam), with its slot cut in an 11-operation CNC milling plan.
- A 3D-printed prototype of the case took 1 h 20 min.

## ooa
Testing ways to cure aerospace-grade fiberglass prepreg without an autoclave, so a student team can make structural parts for a competition aircraft. I co-lead it inside McGill Aerial Design.

### The problem
Prepreg is normally cured in an autoclave, which a student team does not have. A vacuum bag gives at most one atmosphere of pressure, so voids are the risk.

### Status
Ongoing since Fall 2026. Choices so far: aluminum mold plates, a spring-loaded press for pressure, and an 88 °C hold in the cure cycle. Next are test panels. The prepreg is supplied by Bombardier.

## textile-glucose
Mechanical textile recycling shortens and weakens cotton fibres, so each cycle gives a lower-grade material. I combined existing lab methods into a chemical route that breaks cotton waste down to glucose, and tested it like a process engineer. IB Extended Essay in chemistry.

### What I did
- Joined two published protocols into one route: clean and grind, alkaline bleach, acid hydrolysis, neutralise, purify.
- Changed one variable, hydrolysis time (1, 2, 3 h), with five trials each and the other conditions held constant.
- Calculated yields from a mass balance, with uncertainties: best result 48 % of theoretical at 2 h.
- Found the process was not repeatable yet, traced the causes (temperature control, foaming spills, drying) and listed fixes.
- Checked purity by infrared spectroscopy.
