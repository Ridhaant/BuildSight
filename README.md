# BuildSight · Aravalli Crest

An interactive **fictional** apartment tour set in Worli, Mumbai. All dimensions, locations, amenities, access descriptions and sightlines are illustrative. Do not use this demo as listing evidence.

## Run the viewer

From this directory run `python serve.py`. The Python standard library is the only runtime dependency. Open [the local tour](http://127.0.0.1:8789/) if the browser does not open automatically. To run without opening a new tab, use `python serve.py --no-browser`. Stop the server with Ctrl+C. All tour resources are local. Use HTTP, since opening the HTML file directly can block ES modules and JSON requests.

- Pick a visible storey on the building, select **Explore floors**, or use the compass to choose a side. Swipe up or down over the building, use the mouse wheel, or press ↑ ↓ to move between floors. The current floor pulls forward and expands. Tap it to zoom in, then select either of the flat markers. Use **All floors** to return. At either limit, another outward step returns to the exterior. The panel scrolls independently.
- Use ← → or a sideways swipe to change façade. The numbered rail, side buttons and floor plan work without WebGL. Select a flat from the plan or the filtered **Flats** list.
- In a flat, tap a room or use ← →. Open the window or balcony view where available. **Back to** returns to the room or its source list. Esc steps back. The browser back and forward buttons restore the URL state.
- Under **Tour settings**, reduce motion or copy a link. System reduced motion is respected by default. Sound is an optional synthesized ambience. The top navigation stays available throughout.
- Try [a west-facing living room](http://127.0.0.1:8789/#mode=unit&flat=701&room=living&side=west), [an east balcony](http://127.0.0.1:8789/#mode=view&flat=304&room=balcony&side=south), and [the second dataset](http://127.0.0.1:8789/?property=nandi). Nandi Courtyard is an import fixture with its own unit IDs, name and landmark list using the same demo building and visual library.

## Contents

| File | Purpose |
| --- | --- |
| `index.html`, `tour/` | Tour shell, navigation, calibrated elevations, SVG map, plans, styling and importer |
| `data/aravalli.json`, `data/nandi.json` | Two complete fictional datasets |
| `media/index.json`, `media/prompts.json` | Provenance, source dimensions, delivery variants, generation prompts and shot settings |
| `PROPERTY.md` | How to prepare and validate an owner-approved replacement |
| `VERIFICATION.md` | Tested routes, media work, limitations and reproduction steps |
| `checks/` | Optional fixture generator, asset packaging, motion renderer and tests |

The earlier BuildSight prototype is preserved in the development workspace at `classic.html`, with its original instructions in `CLASSIC.md`. Its sample properties, exporter and publish script are separate from this tour. The portable archive contains only the new viewer, its fixtures, checks, documentation and image sources.

## What the visuals establish

The nine visible residential rows above the lobby drove the final floor count. The illustrative schedule assigns four flats per floor, with a shared record for each corner flat. The exterior has two calibrated visible sides. The demo floor explorer uses eight high-resolution illustrative balcony bands mapped onto nine selectable levels. One mirrored band is reused. The sides share the material library. The opening clip adds local motion and a gentle camera move over one view. There is no continuous 3D drone orbit or captured walkthrough.

The 297 room records have dimensions and selectable plan positions. Their interior stills illustrate room types. The 144 opening records use four direction-specific outlooks, so the views do not resolve floor-by-floor obstructions. No owner-verified property media, 4K source or HDR master was supplied.

