# Build and verification

## World Towers explorer

Run `python checks/design.py` to exercise the design controls and compare camera position and rendered colour before and after a palette change. The check also tests custom paint, furniture, fabric, wood, floor, original comparison, reset, undo, time playback, link reload, room blueprint and scroll navigation. Pass a URL to check a deployment.

Run `python checks/cutaway.py "http://127.0.0.1:8789/?uhd=1"` to open a selected floor on a 390 × 844 touch viewport. The check changes the time and lamp state, taps two rooms in the furnished model, checks the moving camera and drawing buffer, rotates the plan and returns to eye level on the same canvas. Set `PICKER_SHOTS` to a directory to keep screenshots.

Run `python checks/hdr.py` with Python Playwright, Chromium and Pillow. Pass a site URL to test a deployment and set `PICKER_SHOTS` to keep both images in a chosen directory. The check opens A1 in UHD mode, checks the 3,840 × 2,160 WebGL drawing buffer at rest and during three changes of camera position and saves both downloads through the settings panel. It checks the HDR PNG's bit depth, PQ and colour metadata, light levels and integrity, and the JPEG dimensions and tonal range. Set `CHECK_HDR_SCREEN=1` to also test the full apartment with an emulated HDR display signal. The test checks the WebGPU canvas size and extended tone mapping at the same three positions. It cannot verify the brightness of a physical screen.

Run `python checks/doors.py` to follow a continuous route from the dining area into the bathroom, through the lounge and main bedroom, then back to the kitchen. It verifies that panels retract on approach, close on retreat and preserve the same canvas. A page URL may be passed as the first argument.

Run `python checks/hdr_motion.py` with Node, esbuild, Three.js and Playwright Chromium. This exercises the actual shaders and texture copies with synthetic scene values and a simulated HDR display signal. It samples extended-range pixels during frame changes and checks fallback after copy failure and device loss. On Windows the test uses WARP, which does not measure a phone's GPU performance.

With the local server running, run `python checks/estate.py`, `python checks/balconies.py`, `python checks/flat_picker.py`, `python checks/immersive.py` and `python checks/residences.py`. Each requires Python Playwright and Chromium and accepts the deployed URL as its first argument.

- The balcony test checks selecting an adjacent flat, swiping on both axes, ignoring a short swipe, preserving a wing across World Crest levels 18 and 19, and entering a flat by its outlined balcony. Set `CHECK_UHD=1` to test the 4K drawing buffer and JPEG export with Pillow. Set `PICKER_SHOTS` to an existing folder to collect screenshots.
- The flat picker test uses a touch viewport and reduced motion. It restores a filtered link, enters a 3 BHK kitchen, changes to a 4 BHK in another tower on the same WebGL canvas, cancels a change and checks direct entry from the floor.
- The immersive test taps the selected terrace, checks WebGL camera movement, walks to the kitchen and main bedroom, restores a room link, exits and returns to the same floor. It flags video service requests during those interactions.
- `node checks/routes.cjs` builds the actual scenes and checks collision avoidance, interrupted walks and destinations across the 19 wing examples, both clubhouse reflection modes and the original demo. Run `node checks/build.cjs` after changing the walk engine or geometry.

- Desktop and emulated phone checks cover wheel and swipe reversal, a one-second pause, increasing image scale on the same exterior, tapping the highlighted band, link restoration, the 217 level controls and the extremes of each tower. The media checks cover the gallery, credits, amenities and neighbourhood.
- The plan test taps the wing labels, compares 19 choices against the brochure pages and checks both World Crest tiers. It checks four film destinations and the saved amenities timestamp with off-site requests blocked. This isolates navigation from streaming availability.
- The image coordinates are illustrative. These checks establish interface behaviour and link assignments. The [source notes](ESTATE.md) describe where exact level data, apartment captures and views are missing. Device emulation does not measure a physical phone's performance.

## Separate fictional walkthrough

The tower uses the aerial image for floor selection and zoom. Both fixtures use the Crest model for apartments and shared spaces. The camera moves at roughly 1.6 m above the floor. The ground-level amenities connect through the same scene. The roof loads separately. The neighborhood has one spherical panorama and five limited-angle street scenes. Moving between landmarks changes the scene.

### Checked locally

- Chromium kept the original exterior image through consecutive floor steps, reversal, direct jumps and exit. A 390 × 844 emulated phone swiped to floor 6, tapped into 601, turned the camera, moved to the bedroom and returned to the correct floor. Tapping the floor also changed the camera position, and selecting the current room restored its viewing point.
- The browser recorded intermediate camera positions on the same canvas during the walks from the living room to the main bedroom, to the balcony, and from the lobby to the garden. The roof, promenade, market and optional map opened. The navigation test passed 582 ordered routes and 582 mid-walk changes of destination for the four distinct floor plans and two shared spaces.
- Both property inventories passed validation. All 36 flat links opened the correct entry state. Tests also covered façade filters, the corner plan, opening directions, browser history and reload, motion preferences, a missing photo on a throttled connection, and draggable previews with WebGL disabled.
- Chromium used software WebGL. Touch emulation does not measure performance on physical phones. The interiors are real-time renders and the neighborhood views are generated illustrations of a fictional site.
- The ten-stop tour in flat 602 ran from the living room through the dining room, kitchen, entry, shower room, bathroom, three bedrooms and balcony. The checks exercised pause and resume, the movement pad and room controls in a 390 × 844 viewport.
- A 1280 × 720 Chromium window with the high-detail setting produced a 3840 × 2160 WebGL drawing buffer. The browser fetched three 4096-pixel surfaces and decoded the exported kitchen JPEG at 3840 × 2160. This tests the render and export dimensions. It does not establish photographic accuracy, HDR output or a guaranteed frame rate.

## Reproduce the checks

Run from the app directory. The viewer already includes `tour/engine.js` and its Three.js license. Node is only needed for development and checks.

```powershell
npm install --no-save --package-lock=false three@0.180.0 esbuild
node checks/build.cjs
node checks/inventory.mjs
node checks/routes.cjs
```

- The build bundles `walk/engine.js` and its imports into `tour/engine.js`. Rebuild after changing any walk source. Keep `tour/THREE-LICENSE.txt` with the bundle.
- The inventory check loads both property files, checks room bounds, overlaps, areas, opening references and media, and attempts invalid imports.
- The route check builds geometry without a browser and tests paths between stops in the first floor’s four flats, the ground-level amenities and the roof. It checks navigation separately from rendering.

For browser review, run `python serve.py --no-browser`. In a second Windows terminal run the commands below. The script exercises tower zoom, room movement, the balcony, amenities and street views. Inspect the console and screenshots under `%TEMP%`. An optional first argument to `checks/walk.py` selects another base URL.

```powershell
python -m pip install playwright
python -m playwright install chromium
python checks/zoom.py
python checks/verify.py
python checks/walk.py
python checks/rooms.py --mobile
python checks/guide.py
python checks/uhd.py
```

## Optional asset rebuild

Use a working copy. The following commands overwrite both demo fixtures, media files and the manifest. Keep the existing `media/index.json` with its `balconies` entry, `media/balcony.webp`, `media/prompts.json`, DM Sans font and OFL license. Supply all original PNGs under `../source-frames` with the filenames recorded in the manifest. The motion renderer needs FFmpeg with libx264 on the path.

```powershell
npm install --no-save --package-lock=false three@0.180.0 esbuild sharp@0.35.6 @napi-rs/canvas@1.2.1
node checks/fixtures.mjs
node checks/pack.cjs ../source-frames
node checks/walk-assets.cjs ../source-frames
node checks/surfaces.cjs ../source-frames
node checks/motion.cjs
node checks/inventory.mjs
```

Run `walk-assets.cjs` **after** `pack.cjs`. The base pack resets the manifest. The second pass adds six neighborhood scenes and the oak, stone, linen and marble textures. Recheck clip alignment, floor hit areas and material crops after changing sources.

The final texture pass compresses the 4096 × 4096 diffuse JPEGs for [Oak Veneer 01](https://polyhaven.com/a/oak_veneer_01), [Oak Wood Planks](https://polyhaven.com/a/oak_wood_planks) and [Beige Wall 001](https://polyhaven.com/a/beige_wall_001) to 1536 and 4096 pixel WebPs. Poly Haven provides them under its [CC0 asset license](https://polyhaven.com/license). Source URLs and SHA-256 hashes are in `media/index.json`. Keep the original JPEG filenames shown by each download URL when rebuilding.

## Media evidence and limitations

- All scenes are illustrative. `media/index.json` records sources, crops, variants and permissions. `media/prompts.json` stores prompts. The image generator did not expose seeds. The exterior prompt requested 12 storeys. The rendered exterior showed nine residential rows over the lobby, which determined the calibration and inventory. The earlier balcony strip remains as a legacy asset.
- The room, amenity and directional stills came from generated contact sheets. The fallback balcony illustration used FLUX.1 Schnell at 1024 × 576 with seed 1729 and four steps. The 144 opening records share four directional outlooks. No exact sightlines, surveyed building model, 4K source or HDR master were supplied.
- The local arrival clip adds traffic, a pedestrian and foliage motion to a fixed perspective. The earlier ffprobe check recorded 240 H.264 frames at 1280 × 720 and 24 fps over 10 seconds in 8-bit BT.709 SDR. The viewer adds the camera move. The Wan archive lacked weights and no inference ran. A three-second LTX 2.3 trial changed the tower and street layout and was discarded.

