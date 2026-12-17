# Replace the demonstration property

Prepare an approved property dataset outside the public server root. Only publish licensed derivatives and reviewed, trusted JSON. The viewer expects author-controlled text. Keep private paperwork, resident information, original private captures and access credentials out of the site directory.

## 1. Collect the evidence

Obtain a north-referenced survey and site plan, elevations or BIM model, floor plates, inventory and area standard, opening IDs, specifications, room dimensions, ceiling heights, storage, access routes, amenity policies and neighborhood sources. Record revision dates. Resolve conflicts with the owner. Keep unverified values null or label them unavailable. Do not carry demo measurements, accessibility claims, street positions or media into a real listing.

For each capture, retain its owner, permission scope, capture date, original resolution, camera coordinates, heading, lens, eye height, floor, opening and target room or amenity. Check landmarks and foreground occlusion against the survey. Review any people, license plates and private information before publication.

## 2. Add a property without changing the viewer

1. Copy `data/aravalli.json` to `data/<id>.json`. Use a unique alphanumeric or hyphenated ID, set the top-level `id` to the filename stem, and set `demo` to false. Replace the name, city, access text, area definition and all sample records. Do not overwrite the two fixtures with `checks/fixtures.mjs` after editing them.
2. Visit `http://127.0.0.1:8789/?property=<id>`. Stable IDs make saved links portable. Use the property query followed by a fragment such as `#mode=unit&flat=701&room=living`. The importer checks IDs, media references, floor order, camera rows and room bounds. The sample `?property=nandi` exercises the same code path.
3. Keep `sides` keyed by north, east, south and west. Each has an outlook description and optional preview media ID. For separate straight-on photographs, set each side’s `elevation` to a media ID. Crop that asset to residential floors only, top floor first, with equal pixel heights per floor. Use an approved rectified image. Without a separate image the west and south faces use the close view. Unseen east and north faces display an unavailable state for real properties.
4. Order `floors` by ascending numeric level. Each holds a string ID, clear ceiling in metres, a `core` label and its units. Order the north and south rows west to east. Each unit has a globally unique string ID, bed count, orientations, width and height in metres, reported area in square metres, and rooms. A corner flat has two side IDs on one unit. A room ID is unique within that flat. The composite key is property, floor, unit and room.
5. Give each room a short plan label, name, verified description, media ID and `rect` as [x, y, width, height] in metres from the unit’s north-west corner. East is right and south is down. The demo uses rectangular rooms and a two-row residential plate with a common core. Irregular boundaries, split levels or multiple openings per room need a plan renderer and schema extension. Do not force a mismatched plan into this template.
6. For a documented opening add a `view` with unique ID, `opening` of window or balcony, direction included in the flat’s sides, eye height above grade in metres, and a media ID specific to that exact capture. Omit the view or set its media to null when unavailable. Set unknown room media to null. The plan and factual panel remain usable.
7. Fill `amenities` with site-relative x and y on the close exterior, level, name, route, access, details and approved image. Use `info` for details and `access` for route and rules. Give landmarks unique IDs, names, types in `kind`, descriptions, and signed metre offsets from the building centre. Positive x points east, positive y south. The displayed distance is the rounded Euclidean distance on that plan. Supply a square, north-up 1 km site map centred on the building through `mapMedia`. Without one, real properties use a plain coordinate plot. Check the scale of your plan and limit coordinates to its bounds.

## 3. Calibrate the exterior

For `cameras.aerial` and `cameras.close`, use matching landscape plates with the west face left and south face right. Transform calibration coordinates to a 1672 × 941 reference frame. The renderer independently scales the source and the clickable geometry to that frame.

- Set `x` to the left edge, near corner and right edge. Each `rows` triplet gives y at those three columns. Work from roof slab to bottom residential slab. For N residential levels there must be N + 1 rows. Exclude the lobby and rooftop facilities.
- Check the quadrilateral overlay at each edge, after zoom, and in portrait. Perspective correction samples between adjacent boundaries. The display assumes vertical façade edges. For another camera orientation or strongly converging verticals, rectify the source or adapt `tour/scenes.js` before using it.
- Keep the poster and optional intro in the same framing with a stable silhouette for the duration of the interactive overlay. For a moving drone shot supply tracked per-frame camera calibration or show the separate approach until a matched handoff. A different clip alone cannot supply tracking.

## 4. Register media

Store optimized assets in `media/` and add entries keyed by their matching ID to `media/index.json`. Include a local `file`, visible `kind` such as Actual capture, Architectural render, Virtual staging or AI visualization, source, creation or capture date, original and delivered dimensions, bit depth, color space, permissions and position. Put the paper trail in a private asset management system. Use separate IDs for distinct captures. The bundled viewer accepts stills and an optional muted exterior clip. Panoramas, room videos and adaptive HDR streams need their respective players.

Use a small SDR WebP in `small.file` for the exterior on constrained connections. The exterior `clip.file` can point to a matched 10 second H.264 MP4. Keep a sharp SDR poster. Verify masters with ffprobe, preserve the original, log conversions and check HDR metadata before claiming HDR. Review generated material for unstable windows, changed shadows, shifted road geometry and mismatched landmarks. Obtain permission before sending any owner media to an external processor.

## 5. Acceptance

Start the server and open the new property URL. Review all floor boundaries, flat counts, area definitions and every opening against the owner’s inventory. Test a corner from both faces, the first and last floors, reversal, keyboard navigation, direct links, phone interactions and broken files. Confirm the media labels and legal permissions with the owner before making the site public. The demo test scripts assert the bundled geometry and IDs. Adapt their fixture expectations for a new building.

