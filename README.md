# Net Forge

**Live app: https://rrkennedy69.github.io/net-forge/**

Net Forge is a touch-first web app (iPad / iPhone Safari and desktop) that turns part of a 3D model into a flat pattern (an unfolded net / dieline) you can laser cut, fold and glue back into the shape.

* Open a binary or ASCII **STL** from Files. Orbit, pan and pinch-zoom; the model size is shown in mm.
* Pick the area by hand: **tap** faces, **paint** across them, or **smart-select** a smooth region within an angle (0–60°). Grow, shrink, invert, clear, undo.
* **Unfold** with true edge lengths (no stretching). Pieces split automatically where they would overlap. Flat areas merge so you don't see triangle lines.
* **Cut** lines (red), **score/fold** lines (blue dashed), optional **glue tabs** (green) and **matching edge numbers**.
* Drag and rotate pieces on the sheet, then export **SVG in true millimetres** or a **LightBurn .lbrn2** file (Cut, Score, Tabs and Labels on separate layers).

Works offline once added to the Home Screen. Layer power/speed values in the LightBurn file are placeholders — set them for your material. This branch contains the built static site only.
