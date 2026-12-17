# BuildSight · Aravalli Crest

A fictional residential tour set in Worli, Mumbai. The tower, interiors, amenities, street scenes, measurements and views are illustrative. They cannot verify a real listing.

## Run locally

Run `python serve.py` in this directory, then open [the tour](http://127.0.0.1:8789/) if needed. Use `python serve.py --no-browser` to suppress automatic launch and Ctrl+C to stop. The server uses the Python standard library. All viewer assets are bundled. Serve over HTTP so the browser can load ES modules and JSON.

## Explore

- **Tower.** Swipe vertically over the building, scroll, press ↑ ↓ or choose **Explore floors**. The camera moves closer to the selected storey on the same tower. Use the numbered rail to jump levels. Tap a highlighted floor to enter a matching flat. Another outward step at either end returns to the full exterior.
- **Flats.** Use the compass, a horizontal swipe or ← → on the tower to filter by side. The image keeps its west and south faces visible. Choose a flat from the plan or the filtered **Flats** list.
- **Inside.** Drag to look around from standing height. Tap open ground to walk or use WASD to move and the arrow keys to look. Select a room or **Walk to** for a guided path through doorways. Open the separate window or balcony view where available, then return inside.
- **Amenities.** Walk between the lobby, lift lobby and garden. The roof terrace loads separately.
- **Neighborhood.** Drag to look around each street scene. Choose another stop to change locations. The promenade uses a panoramic image and the other five stops each show a limited arc. The map provides context and straight-line distances.
- **Return or share.** Esc steps back. Browser history and copied links restore named locations. Free camera positions are temporary. **Tour settings** includes reduced motion, optional synthesized ambience and link sharing.

The walkthrough uses WebGL 2. When it is unavailable, you can pan still previews, select rooms and amenities, and use plans, flat filters and the map. The exterior uses a fixed camera angle with a short optional approach clip. The tower and street scenes have limited camera movement. The 36 corner flats share illustrative layouts and four directional outlooks across nine floors. The 297 room records and 144 openings do not establish actual floor-specific sightlines.

Try [flat 701](http://127.0.0.1:8789/#mode=unit&flat=701&room=living&side=west), [the promenade](http://127.0.0.1:8789/#mode=neighborhood&spot=promenade) or [Nandi Courtyard](http://127.0.0.1:8789/?property=nandi). Nandi tests a second inventory and landmark list with the same demo geometry and visual library.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `tour/` | Viewer, tower overlays, importer, plans, bundled 3D engine and Three.js license |
| `walk/` | Source for the eye-level camera, scene geometry, materials and navigation |
| `data/` | Two fictional property datasets |
| `media/index.json`, `media/prompts.json` | Media provenance, dimensions, variants and prompts |
| [PROPERTY.md](PROPERTY.md) | Replace demo data and calibrate approved assets |
| [VERIFICATION.md](VERIFICATION.md), `checks/` | Rebuilding assets, testing routes and reviewing limitations |
