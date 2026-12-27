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
- Compared three hinge options, then printed and tested a prototype.

## motor-arm
A thrust test stand that has to hold a motor and propeller still at up to 15 kgf (about 147 N).

### The problem
The bolted aluminum column sways when the motor runs, so the thrust readings are noisy and not repeatable. With the thrust line 0.8 m up, it also wants to tip.

### What I did
- Explained the sway: the column is a tall spring with a natural frequency, and the propeller can excite it.
- Sized a heavy concrete base against tipping with a safety factor of 2.5 (first estimate 140 kg, final design a 100 kg cast block).
- Checked the M5 base bolts: about 989 N on the most loaded bolt, a factor of safety of about 8.

## drone
A drone designed in SolidWorks for McGill's MECH 390 final project, documented the way a manufacturer would need it.

### What I did
- Modelled the parts and assemblies in SolidWorks.
- Produced 21 engineering drawings and exploded views.
- Evaluated how easy the battery sub-assembly is to put together, using the Lucas design-for-assembly method.

## jukebox
A small Minecraft-style jukebox. Slide in a thin 3D-printed disk and it plays that disk's track. Each disk holds an NFC tag, so there are no buttons and no screen.

### What I'm building
- An ESP32 controller with an MFRC522 reader and NTAG213 tags (Ø18 mm) in the disks.
- A DFPlayer Mini and a 3 W speaker playing tracks from a microSD card.
- Power from a USB wall adapter, to save space in the box.
- Very thin disks, and a latch that pops the disk back out.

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
Ongoing since Fall 2026 and in the testing phase. The prepreg is supplied by Bombardier.

## textile-glucose
An independent IB Extended Essay in chemistry (35 pages, written in French, graded A): how long does cotton need to be hydrolysed in acid to give the most glucose?

### What I did
- Purified an old 100% cotton rag into cellulose, then converted it to glucose by acid hydrolysis.
- Compared hydrolysis times of 1, 2 and 3 hours.
- Calculated the glucose yield (%) for each time and compared them on a graph.
- Framed around textile-industry waste and emissions.
