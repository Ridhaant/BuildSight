# BuildSight · The World Towers, Mumbai

The [tower explorer](https://ridhaant.github.io/BuildSight/) covers Lodha World One, World View and World Crest in Worli. Start with **Choose a flat**. Pick a tower and level, filter by bedroom count and choose a starting room. Tap a furnished plan to enter. **Change flat** opens the choices again from inside the tour.

To browse the building, select **Explore floors**. Scroll or swipe vertically and pause for one second. A gold outline frames one flat. Swipe sideways or select a neighbouring balcony to move the outline and check the flat code. Tap the outlined flat or its code to see the furnished home from above. Drag to rotate the model and tap any room to descend into it. **Walk inside** opens the selected room. **3D plan** takes you back up. **Compare flats** shows the furnished plans. The information button beside **All levels** opens public records, original plans and optional films. **Gallery** opens credited photographs of the site and surrounding area.

Try the [furnished model at 5 PM](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=living&plan=1&hour=17). Slide the clock between 6 AM and 10 PM and switch the lamps separately. The play button beside the time advances daylight and switches the lamps automatically. Tap the time inside a room to change the light. Shared links keep the selected room, time and lamp state. The light study and evening skyline are simulations based on the daytime view.

Open [Design with the Seaside palette](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=living&hour=17&decor=2.1.1.1.3&edit=1) or tap **Design** on the plan or while walking. Start with a coordinated look, then choose paint, flooring, joinery, seating and fabric. Use **Custom** under Paint to pick another colour. **Compare** keeps your viewpoint and lighting while showing the original interior. **Show mine** returns to your edits. **Done** keeps your changes in the current link. Copy the link to share a design. Use the mouse wheel to walk between consecutive rooms, or open **Rooms** for a measured model drawing.

Use the walking pad, tap the floor or use WASD. Drag to look around. **Rooms** opens the interactive floor plan, **Tour all** walks through the home and **Amenities** takes you into shared spaces.

Bedroom and bathroom doors slide into the wall as you approach. Walk away to close them. The kitchen and dining area share the same continuous space. Try the [fitted kitchen](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=kitchen), [main bedroom](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=main) or [bathroom](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=bath).

Try [World View A1 in 4K](./?uhd=1#tower=view&level=42&wing=A1&section=walk&room=living). **4K** keeps a fixed resolution while you walk, up to 3,840 pixels on the long edge and 8.29 MP. Supported displays and browsers can show HDR as you move. Turn off 4K for adaptive resolution on slower devices. In the sliders menu, choose **Save 4K HDR** for a 16-bit PQ PNG or **Save 4K** for a standard JPEG. The apartment and lighting are 3D visualizations. The opening photograph and window backdrops are SDR sources.

The [World View A1](./#tower=view&level=42&wing=A1&section=walk&room=living), [World One N1](./#tower=one&level=51&wing=N1&section=walk&room=main) and [World Crest E1](./#tower=crest&level=30&wing=E1&section=walk&room=main) four-bedroom examples use finishes inspired by published homes. The sliders menu links to the original stories. The models and plan pairings are illustrative. No whole-flat 360° survey was available.

Run `python serve.py` and visit [the local explorer](http://127.0.0.1:8789/). The explorer places estimated floor bands on a photograph of the towers, with an illustrative 3D close-up for selecting a flat. Public floor references do not establish which apartments are available or the actual view from each window. See [the data and media guide](ESTATE.md) for coverage, source files and controls.

## Separate 3D demo · Aravalli Crest

A fictional residential tour set in Worli, Mumbai. The tower, interiors, amenities, street scenes, measurements and views are illustrative. They cannot verify a real listing.

### Run the demo locally

Run `python serve.py` in this directory, then open [the demo](http://127.0.0.1:8789/demo.html). Use `python serve.py --no-browser` to suppress automatic launch and Ctrl+C to stop. The server uses the Python standard library. The demo assets are bundled. Serve over HTTP so the browser can load ES modules and JSON.

## Explore

- **Tower.** Swipe vertically over the building, scroll, press ↑ ↓ or choose **Explore floors**. The camera moves closer to the selected storey on the same tower. Use the numbered rail to jump levels. Tap a highlighted floor to enter a matching flat. Another outward step at either end returns to the full exterior.
- **Flats.** Use the compass, a horizontal swipe or ← → on the tower to filter by side. The image keeps its west and south faces visible. Choose a flat from the plan or the filtered **Flats** list.
- **Whole flat.** Enter from a floor or the flat list to start a guided tour after a short pause. Each room appears in the destination grid. Select any room for a path through the doorways. Use **Pause**, **Resume**, **Next**, or the close control to take over. **Tour all rooms** starts a new circuit from your current room. Reduced motion disables automatic starts and switches locations directly.
- **Free walking.** Drag the scene to turn. Drag the round Walk control to walk or sidestep. Tap a point on the floor, or use WASD to move and the arrow keys to look. The room indicator follows you. Use **Window** or **Outlook** at a documented opening.
- **Amenities.** Choose **Inside flat** under Amenities or **All in-home amenities** under Plan & details for the selected apartment's fittings. Each row opens that room. **Tour amenities** covers the lobby, lift lobby, garden and roof. The roof terrace loads as a separate scene.
- **4K.** Open Tour settings using the sliders in the top right. Enable **4K detail for 3D views** for sharper surfaces at rest. This mode also turns on automatically on 4K displays unless data saving or a prior preference overrides it. The drawing buffer preserves screen proportions, up to 3840 pixels on the long edge and 8.29 megapixels. Movement adapts to frame time. **Save 4K view** renders a JPEG of the current 3D camera at 3840 × 2160, or 2160 × 3840 in portrait, with a correspondingly adjusted field of view. The output excludes controls. Large buffers and textures need additional GPU memory.
- **Neighborhood.** Drag to look around each street scene. Choose another stop to change locations. The promenade uses a panoramic image and the other five stops each show a limited arc. The map provides context and straight-line distances.
- **Return or share.** Esc steps back. Browser history and copied links restore named locations. Free camera positions are temporary. **Tour settings** includes reduced motion, optional synthesized ambience and link sharing.

The walkthrough uses WebGL 2. When it is unavailable, you can pan still previews, select rooms and amenities, and use plans, flat filters and the map. The exterior uses a fixed camera angle with a short optional approach clip. The tower and street scenes have limited camera movement. The 36 corner flats share illustrative layouts and four directional outlooks across nine floors. The 297 room records and 144 openings do not establish actual floor-specific sightlines.

Try the [ten-stop tour of flat 602](http://127.0.0.1:8789/?tour=1#mode=unit&flat=602&room=living), [a 4K kitchen view](http://127.0.0.1:8789/?quality=4k#mode=unit&flat=602&room=kitchen), [the promenade](http://127.0.0.1:8789/#mode=neighborhood&spot=promenade) or [Nandi Courtyard](http://127.0.0.1:8789/?property=nandi). Nandi tests a second inventory and landmark list with the same demo geometry and visual library.

The rooms are real-time architectural renders. The exterior, street scenes, directional views and still previews use illustrative source images below 4K resolution. See [the build notes](VERIFICATION.md) for asset sizes and sources.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `estate/` | Mumbai explorer, elevation, plans, source records and gallery |
| `demo.html`, `tour/` | Fictional viewer, tower overlays, importer, plans, bundled 3D engine and Three.js license |
| `walk/` | Source for the eye-level camera, scene geometry, materials and navigation |
| `data/` | Two fictional property datasets |
| `media/index.json`, `media/prompts.json` | Media provenance, dimensions, variants and prompts |
| [PROPERTY.md](PROPERTY.md) | Replace demo data and calibrate approved assets |
| [VERIFICATION.md](VERIFICATION.md), `checks/` | Rebuilding assets, testing routes and reviewing limitations |
