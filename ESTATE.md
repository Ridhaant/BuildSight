# Exploring the World Towers

Run `python serve.py --no-browser` and open [the local site](http://127.0.0.1:8789/). The interactive interiors use WebGL 2 with still previews when WebGL is disabled. The bundled exterior, rooms and photos work locally. Optional videos, maps, municipal documents, articles and brochures require an internet connection.

## How it works

Select **Choose a flat** or open [the level 42 picker](http://127.0.0.1:8789/#tower=view&level=42&section=flats). Choose the tower, level, bedroom count and starting room. Select a furnished plan to enter. **Change flat** reopens the picker inside a home. Closing the picker resumes the previous view. The link button in the picker shares the current choices.

To browse the exterior, point to a floor and hold for a second, or choose a tower and scroll, swipe or use the numbered rail. After a one-second pause, the selected floor projects forward and a gold frame identifies the selected model. Swipe horizontally or tap a neighbouring balcony to move the frame. The highlighted flat and the code buttons beneath it open a furnished 3D plan. Drag to rotate, tap the room itself or choose its name from **Rooms**. **Walk inside** takes you to the active room. **3D plan** brings you back up. Room links and the flat picker can still open at eye level. The URL keeps the wing selected through level changes. **Compare flats** shows the model layouts. **All levels** jumps across the tower. The up and down arrows change levels. Left and right move between flats on the selected level. Hold Shift with left or right to switch towers. Home and End jump to the extremes, and Escape closes a panel. The sliders icon opens motion settings and sources.

The camera approaches the terrace and starts walking into the living room. Drag to look. Tap the floor or use the round pad or WASD to walk. **Rooms** shows the current camera position, destinations and other wing examples. Select the eye icon to approach a window or balcony. **Tour all** walks a circuit from your current room. Reduced motion makes room changes immediate and disables the automatic tour.

Use **4K** in the tour header or open [a 4K residence](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=living). The walkthrough preserves the viewport shape with the same rendering budget while walking and at rest, up to 3,840 pixels on the long edge and 8.29 megapixels. Smaller mobile GPUs use lighter textures and shadows. Turn 4K off to let the resolution adapt to performance. The settings panel reports the current buffer size.

The clock simulates the period from 6 AM to 10 PM in quarter-hour steps. The optional play control switches the lamps on before 7.30 AM and from 6.15 PM, and stops at 10 PM. Dragging the slider or switching lamps directly returns control to the visitor. This is an artistic lighting study. The low sun and evening skyline are illustrative, with facade lights generated over daytime Mumbai photographs. Local shadows, lamp intensity, window radiance and reflections respond to the controls. The simulation does not forecast sunlight for a specific date, flat or level. Shared links preserve the clock, lamp state, destination and overhead view.

**Design** edits the furnished cutaway and the eye-level model in place. Five coordinated looks include the original design. Changes to plaster and wall panels, flooring and joinery apply throughout the apartment. Seating replaces the lounge furniture in the same walking footprint. The fabric palettes coordinate lounge and dining upholstery. These are illustrative finishes. A shared `decor` value stores wall, floor, wood, furniture and fabric choices in that order, separated by dots. An x followed by six hexadecimal digits represents a custom wall colour. An optional `edit=1` opens the design controls on arrival. Use **Reset** to go back to the original finishes. The blueprint displays the model dimensions and approximate areas, which have not been surveyed.

The renderer computes lighting and bloom in linear floating point where available. The motion path sends two byte planes per frame from WebGL to WebGPU, reconstructs the half-float channels and presents them on a supported extended-range canvas. This requires a display reporting high dynamic range, WebGPU extended tone mapping and working canvas transfers. If transfer is unavailable the viewer can use HDR stills or fall back to SDR. The tower overview and original photography remain SDR.

### Materials and movement

The furnished model renders a local reflection map in the living room, kitchen and main bedroom when the textures are ready on supported devices. The shader uses the reflected direction, room boundaries and material roughness to place highlights on fittings and finishes. The bedroom row shares one reflection map. Moving doors and small loose objects can differ from their static reflections. The floor, glass wall and nearby mirrors use separate planar views. Depth samples soften contacts and pick up colour from nearby visible surfaces. An edge filter works within the current frame without carrying over pixels from previous frames.

The sliding doors are automatic in this model. They respond to distance and retract fully before the camera crosses a doorway. Furniture, doors, tableware, fitted kitchen details, upholstery and artwork are choices made for the simulation. They do not represent an inventory of an actual flat.

### Published design references

These choices apply to four-bedroom examples of the indicated plan across levels. The original publications identify homes and designers. The tour assigns each finish to a sample plan. The publications do not establish that these plan codes belong to those homes.

- World View A1 uses navy seating, stone, muted blues and a mint guest room inspired by [LMC Architects’ level 42 Titan Hideaway](https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design) and [Lodha’s film](https://www.youtube.com/watch?v=iGA30b4hh9M).
- World Crest E1 draws on the soft blue textiles, teal headboard and pale cabinetry in [Asumi Rawat’s level 30 home](https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/).
- World One N1 takes warm earth tones and rounded forms from [Shimona Bhansali’s level 51 House of Contours](https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel).

Layered curtains, nesting tables, timber and brass also draw on [a World View interior by Arriva Designs](https://www.re-thinkingthefuture.com/residentail-interior-design/12278-world-view-residence-by-arriva-designs/) and [a World Towers residence by PS Design](https://www.architecturaldigest.in/story/a-colourful-mumbai-home-thats-a-clever-manifestation-of-varied-personalities/). The individual objects in the model are independent designs.

No room photography or video frames from these sources are packaged as textures or scans. The [World One sales centre experience](https://immersivedesignstudios.com/en/project/world_one_sales_center/) describes an on-site installation. No verifiable public whole-home scan was found for integration.

### Image exports

The sliders menu renders a new 3,840 × 2,160 landscape or 2,160 × 3,840 portrait image without controls. JPEG uses the SDR curve. **Save 4K HDR** needs floating-point rendering and browser compression support. It produces a 16-bit RGB PNG in Rec. 2100 PQ with Rec. 2020 primaries, 203 cd/m² reference white, a 1,000 cd/m² virtual mastering target and per-image light levels. Viewers without HDR PNG support may interpret it incorrectly. Use JPEG for those viewers.

[Walk inside World View](http://127.0.0.1:8789/#tower=view&level=42&section=walk&room=living&wing=A1) or [start at the pool](http://127.0.0.1:8789/#tower=crest&level=30&section=walk&room=pool). Shared areas include the lobby, lifts, garden, roof terrace and the connected pool, gym and spa. The pool and other club previews are stills rendered from the same model.

The level index controls the illustrative outlook height. [Room geometry](estate/layout.js) uses two base layouts, mirrored orientations, different living and dining proportions and three base furnishing palettes and three additional design studies. The [miniature plans](estate/plan-art.js) use the same room dimensions. The model borrows the bedroom counts and wing codes from the brochure examples. It does not reproduce the floor plan of any particular apartment. Two [generated terrace textures](estate/terrace-prompts.txt) supply close-up detail in [the exterior renderer](estate/facade.js). The [WebGL balcony renderer](estate/balconies.js) projects recessed windows, slab edges and glass railings. Its circular sequence of selectable flats and the repeated window textures are illustrative. No surveyed balcony-to-wing mapping was available. The [3D furniture](media/props/SOURCES.md) and [material maps](media/light/SOURCES.md) are bundled with source credits. The renderer calculates light from the windows and fittings in each room and uses the depth buffer for contact shading at rest and during 4K movement. The sea link and skyline photo credits are in [the gallery manifest](estate/photos.js).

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
- [Photo credits](estate/photos.js) list original URLs, authors, licences, source dimensions and delivered sizes. Gallery copies use WebP up to 4096 pixels on the long edge without upscaling. To rebuild from authorised originals, supply a folder containing the JPGs and `credits.json` with the same fields and original file names. Install Node and `sharp`, then run `node checks/photos.cjs <folder>`.
- The opening view and floor selection use [Creater903a’s photograph](https://commons.wikimedia.org/wiki/File:The_World_towers.jpg) at 2,880 × 3,840. [Photo coordinates](estate/photograph.js) model the projected tower ribs and mask occluded areas. Level positions are estimates. Use the level rail for positions obscured by other buildings or trees. Recalibrate the coordinates, orientation and aspect ratio when changing this photograph. The older generated overview remains in the project archive.
- [The Mumbai skyline](estate/images/SKYLINE.md) and [the Sea Link](https://commons.wikimedia.org/wiki/File:Mumbai_and_Bandra-Worli_Sea_Link.jpg) are archival photographs from other viewpoints. The latter was captured in 2018 by webhishek and is available under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). It is resized from 4,298 × 2,865 to 3,840 × 2,560 and projected as an approximate horizon with simulated exterior light. [Full photo credits](estate/photos.js) include the originals and dimensions.
- See [verification](VERIFICATION.md) for tests and [the 3D property guide](PROPERTY.md) for loading a replacement walkthrough dataset.
