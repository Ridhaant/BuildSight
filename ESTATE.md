# Exploring the World Towers

Run `python serve.py --no-browser` and open [the local site](http://127.0.0.1:8789/). The interactive interiors use WebGL 2 with still previews when WebGL is disabled. The bundled exterior, rooms and photos work locally. Optional videos, maps, municipal documents, articles and brochures require an internet connection.

## How it works

Select **Choose a flat** or open [the level 42 picker](http://127.0.0.1:8789/#tower=view&level=42&section=flats). Choose the tower, level, bedroom count and starting room. Select a furnished plan to enter. **Change flat** reopens the picker inside a home. Closing the picker resumes the previous view. The link button in the picker shares the current choices.

To browse the exterior, point to a floor and hold for a second, or choose a tower and scroll, swipe or use the numbered rail. After a one-second pause, a gold frame identifies the selected model. Swipe horizontally or tap a neighbouring balcony to move the frame. The highlighted flat and the code buttons beneath it open the corresponding 3D homes. The URL keeps the wing selected through level changes. **Compare flats** shows the model layouts. **All levels** jumps across the tower. The up and down arrows change levels. Left and right move between flats on the selected level. Hold Shift with left or right to switch towers. Home and End jump to the extremes, and Escape closes a panel. The sliders icon opens motion settings and sources.

The camera approaches the terrace and starts walking into the living room. Drag to look. Tap the floor or use the round pad or WASD to walk. **Rooms** shows the current camera position, destinations and other wing examples. Select the eye icon to approach a window or balcony. **Tour all** walks a circuit from your current room. Reduced motion makes room changes immediate and disables the automatic tour. Use **4K** in the tour header for up to 3,840 pixels on the long edge at rest. Movement uses adaptive resolution. The sliders menu exports a 3,840 × 2,160 JPEG in landscape or 2,160 × 3,840 in portrait on supported devices.

[Walk inside World View](http://127.0.0.1:8789/#tower=view&level=42&section=walk&room=living&wing=A1) or [start at the pool](http://127.0.0.1:8789/#tower=crest&level=30&section=walk&room=pool). Shared areas include the lobby, lifts, garden, roof terrace and the connected pool, gym and spa. The pool and other club previews are stills rendered from the same model.

The level index controls the illustrative outlook height. [Room geometry](estate/layout.js) uses two base layouts, mirrored orientations, different living and dining proportions and three furnishing palettes. The [miniature plans](estate/plan-art.js) use the same room dimensions. The model borrows the bedroom counts and wing codes from the brochure examples. It does not reproduce the floor plan of any particular apartment. Two [generated terrace textures](estate/terrace-prompts.txt) supply close-up detail in [the exterior renderer](estate/facade.js). The [WebGL balcony renderer](estate/balconies.js) projects recessed windows, slab edges and glass railings. Its circular sequence of selectable flats and the repeated window textures are illustrative. No surveyed balcony-to-wing mapping was available. The [3D furniture](media/props/SOURCES.md) and [material maps](media/light/SOURCES.md) are bundled with source credits. The renderer calculates light from the windows and fittings in each room and uses the depth buffer for contact shading at rest. The sea link and skyline photo credits are in [the gallery manifest](estate/photos.js).

**Floor plans** opens the wing diagram. Pick a code to see the bedroom count, a layout detail, the relevant PDF page and which drawing to read. On World Crest, switch between 9–18 and 19 upwards. Some mobile PDF readers ignore page anchors. The interface prints the page number as a fallback.

Share links keep the tower, level, selected panel and plan, film or photo in the URL. Examples include [World One 51](http://127.0.0.1:8789/#tower=one&level=51&section=floor), [World View 42](http://127.0.0.1:8789/#tower=view&level=42&section=floor) and [World Crest 30](http://127.0.0.1:8789/#tower=crest&level=30&section=floor).

## Evidence and coverage

| Tower | Selectable index | Plans in the selector | Featured records |
| --- | --- | --- | --- |
| World One | 1–78 | Six lower-wing examples | 51 and 76 residence films, 70 published unit description |
| World View | 1–79 | Six examples across three wings | 42 residence film |
| World Crest | 1–60 | Five positions with two additional tier variants | 30 editorial photography and article. The tower film shows another home. |

The index uses [Lodha](https://www.lodhagroup.com/)'s published storey counts. The [city block plan](https://autodcr.mcgm.gov.in/uploadedfiles/Proposal/CTY/ADCR_26596_18/337%28NEW%294/Drawing.pdf#page=1) and occupation certificates use their own labels. A match by printed number provides context. It does not identify a lift stop or prove an apartment assignment. The [architect's description](https://www.pcf-p.com/projects/the-world-towers/) explains the tower shapes. Compare the [World One and World Crest brochure](https://doc.squareyards.com/ProjectKnowledge/Brochure_527996ee6f824460b0892adc41d1f450.pdf#page=60) and [World View brochure](https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1751979735_brochure.pdf#page=35).

The guide has no verified per-unit inventory, surveyed 3D model, panoramic room scans, sightline captures by opening or HDR masters. Public films remain with their publishers. The player links to YouTube if embedding is unavailable. Amenities are estate facilities and travel estimates vary with traffic. The free-walking 3D model in [demo.html](demo.html) represents a fictional property.

## Updating sources

- [Tower records](estate/towers.js) hold IDs, storey counts, height references, plans, published floor ranges and source links. [Drawing filters](estate/drawings.js) attach published sheets to numbered levels and skip exceptions. [Schematic selectors](estate/plans.js) use brochure codes. Check each code, page and left or right drawing before changing the order.
- [Amenities, neighbourhood and films](estate/places.js) hold shared facilities, destinations and additional films. [The viewer](estate/world.js) binds featured residences and share links. Only give a film a level when its publisher identifies it. Preserve the order of existing media items so saved links continue to work.
- [Photo credits](estate/photos.js) list original URLs, authors, licences, source dimensions and delivered sizes. Gallery copies use WebP up to 3840 pixels on the long edge without upscaling. To rebuild from authorised originals, supply a folder containing the JPGs and `credits.json` with the same fields and original file names. Install Node and `sharp`, then run `node checks/photos.cjs <folder>`.
- The built-in image generator produced the [exterior illustration](estate/images/overview.png) at 1672 × 941 SDR. The [prompt](estate/render-prompt.txt) documents its CC0 reference and settings. The browser loads `skyline.webp` and a smaller fallback. [Elevation coordinates](estate/elevation.js) sample the roof and podium across each visible tower. Recalibrate them, marker positions and the image dimensions when replacing the art.
- See [verification](VERIFICATION.md) for tests and [the 3D property guide](PROPERTY.md) for loading a replacement walkthrough dataset.
