# Replace the demonstration property

Start with owner-approved survey data, plans, inventory, area definitions, opening schedules, amenity policies and documented street locations. Resolve conflicts with the owner. Label unknowns and leave optional media empty. Keep source captures, permissions, personal information and private documents outside the public site.

## Import the inventory

1. Copy `data/aravalli.json` to `data/<id>.json` using a unique filename stem with letters, numbers or hyphens. Match the top-level `id` to that stem, set `demo` to `false` and **remove `walkModel`**. Replace all sample records, including name, city, orientation, access and area definition. The fixture generator overwrites the two bundled datasets.
2. Give `sides` entries the IDs `west`, `north`, `east` and `south`, with an outlook description and optional preview media ID. Remove legacy `elevation` references. The current floor controls zoom the main exterior and filter flats by side.
3. Order `floors` by ascending integer `level`. Include a stable string ID, ceiling in metres, core label and units. Order each of the north and south rows west to east. Use a single record for each corner unit, with both side IDs. Give each unit a globally unique string ID, bed count, width and height in metres, area in square metres and rooms.
4. For each room supply an ID unique to the unit, `name`, `short` label, `info`, optional `media` and `rect` as `[x, y, width, height]` in metres from the north-west corner. East is right, south is down. The plan assumes rectangular rooms and two rows of units around a common core.
5. For an opening include a `view` with a unique ID, `opening` of `window` or `balcony`, direction from the unit’s sides, eye height above grade in metres and a media ID for that capture. Irregular plans or multiple views per room require adapting the schema and renderer.
6. For amenities include ID, name, level, `info`, `access`, optional media and hotspot `x` and `y` on the close exterior. For landmarks include ID, name, `kind`, `info`, optional media and signed metre offsets from the site centre. Positive x points east and positive y points south. Distances are straight lines. Use `mapMedia` for a square north-up map covering 1 km per side centred on the building.

## Calibrate the tower

Use a west face on the left and south face on the right for `cameras.aerial` and `cameras.close`. The aerial is the interactive tower. The close image locates amenity hotspots in properties without a walk model. Use the same 1672 × 941 reference coordinates for both.

- Set `x` to three columns at the left edge, near corner and right edge. Each `rows` entry contains the three corresponding y values. Work from the roof slab to the bottom residential slab. Use one more boundary than residential floors. Exclude the lobby and roof facilities.
- Keep the optional clip aligned with the poster. A moving viewpoint requires a tracked overlay or a handoff to a matching still. Rectify converging verticals or adapt `tour/scenes.js` and `tour/main.js` for different perspectives.

## Register imagery and enable a walk

Store approved derivatives under `media/`. Register each ID in `media/index.json` with a matching `id`, local `file`, visible `kind`, source, rights, date, original and delivered dimensions, bit depth, colour space and position. Record the lens, heading, height, floor and opening of each real capture. Verify sightlines and privacy. The exterior supports a small SDR WebP in `small.file` and a matched H.264 MP4 in `clip.file`.

The importer provides stills, plans and location controls. Both samples opt into the same purpose-built 3D scenes with `"walkModel": "crest"`. A new property needs its own geometry, doorway and furniture collision bounds, room and amenity stops, street image projections and camera settings in `walk/`. Match stop IDs to the dataset, register the model in the viewer and rebuild the bundle as described in [VERIFICATION.md](VERIFICATION.md).

## Review

Start `python serve.py` and visit `http://127.0.0.1:8789/?property=<id>`. Add a fragment such as `#mode=unit&flat=701&room=living` using your own IDs. The importer checks IDs, references, floor order, calibration rows and room bounds. Adapt the demo tests to your inventory. Review every floor boundary, corner unit from both sides, room, route and opening. Check portrait and keyboard navigation, direct links and fallback with WebGL disabled. Confirm owner approval before publication.
