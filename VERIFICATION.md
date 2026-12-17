# Build and verification report · 17 December 2026

## What shipped

The fictional Aravalli Crest demonstration covers nine residential floors, 36 corner flats, 297 room records, 144 opening records, four common facilities and six illustrative neighborhood landmarks. Each side has two matching flats per floor. Nandi Courtyard is a second import fixture with distinct IDs and the same architecture. The original workspace provided sample JavaScript data and a model-source archive. No owner-verified plans, inventory, site orientation, access claims, exact-property views or HDR master were identified.

## Checks run

From this folder, run `python serve.py --no-browser`. In another terminal run the following optional checks.

```powershell
node checks/inventory.mjs
python checks/zoom.py
python checks/verify.py
```

The second check uses Python Playwright with Chromium installed. It targets port 8789. The preview itself has no Node or Playwright dependency.

| Check | Observed outcome |
| --- | --- |
| Import and geometry | Both sample files loaded. The audit checked every room for bounds and overlaps, recomputed internal areas, verified directions, eye-height records and local file references, and rejected duplicate IDs, unknown media, missing calibration rows and unknown sides. |
| Navigation | The video played, skipped and replayed. West floor 4 opened directly from the exterior. Wheel steps reached 5 and 6. Jumping to 9 and reversing reached 8. The keyboard reached 7. West and north both exposed flat 701. |
| Rooms and openings | Living room, west window and balcony routes passed. Back, forward, refresh, return to floor and filtered list restoration passed. The third bedroom of flat 702 opened the north outlook. |
| Inventory | All 36 list items opened their matching flat headings. Floor, orientation and bedroom filters combined correctly. The second dataset opened directly at N204, second bedroom. |
| Common facilities and neighborhood | The roof-terrace and park hotspots updated the panel. The park’s synthetic straight-line distance was 303 m. |
| Responsive and fallback | Chromium ran with WebGL disabled. A 390 × 844 touch viewport with reduced motion hid the intro, retained all eleven rail controls and opened 304’s east balcony. A former caption overlap was corrected. An intercepted living-room request failed under a simulated 180 ms, 140,000 bytes/s download connection. The plan stayed available and switching to the kitchen loaded its image. No uncaught page errors were reported. |

Desktop and mobile layouts were visually inspected. These are local Chromium and emulation results. They do not establish physical-device performance, geographic accuracy or building compliance.

## Accepted imagery and motion

- The files in `media/` are generated or rendered. There are no real site captures. `media/index.json` records original dimensions, source, crop coordinates, variants and permissions. `media/prompts.json` preserves the submitted text. The unit/room/opening references in each property file give the positions where each illustrative asset is reused.
- The built-in imagegen tool generated the close exterior and a wider outpaint using that exterior as its reference. The initial text requested 12 storeys, but the output showed nine residential rows above the tall lobby. Both calibrated exteriors and the final inventory follow the nine visible rows. The dedicated 1254 × 1254 balcony texture uses eight bands, one of which is reused mirrored. The four generated contact sheets supplied the rooms, amenities and directional outlooks. Seeds were not exposed by the tool. The archive includes the original PNGs under `source-frames/`.
- The balcony is a text-only FLUX.1 Schnell output, 1024 × 576, seed 1729, randomization off, four steps. It is an illustration of a balcony type. The separate view button loads the directional still.
- The downloaded Wan2.2 archive contained source and examples without weights. The local GTX 1650 had 4 GB VRAM. The archive’s README specifies at least 24 GB for the documented 5B workflow and 80 GB for A14B. No Wan inference ran. The public FLUX, LTX and Wan queues reported zero waiting at inspection. No property files, reference images or other private material were uploaded.
- The text-only LTX 2.3 trial used seed 1729, 768 × 512 requested size, three seconds and no prompt enhancement. It depicted a different street and tower configuration. It was rejected. No LTX footage is included.
- The ten-second accepted clip was rendered locally with `checks/motion.cjs` from the wide poster, including a moving vehicle, a small pedestrian and foliage motion. Camera framing is applied in the viewer to the same surface as the floor hit areas. The final pose returns to the full-resolution poster. Handheld and data-saving clients use a still where selected by the viewer. The animation is a restrained approach over a fixed perspective. It cannot reveal hidden geometry or substitute for a surveyed orbit.
- ffprobe confirmed H.264, 1280 × 720, 24 fps, 240 frames over 10 seconds, 8-bit yuv420p, BT.709 SDR. Original generated stills were 1672 × 941, 8-bit sRGB. WebP compression, contact-sheet extraction, reduced-size posters and the SDR video encode are the only delivery conversions. No 4K upscale or HDR claim. Audio is generated locally on demand with Web Audio.
- The date and solar bearing were not surveyed. The skyline, direction labels, room staging, finishes, common features and distances are fictional. The same direction-specific still can illustrate multiple floors. It cannot verify a particular view, intervening trees or privacy. Obtain owner evidence before replacing the demo.

## Rebuild assets if needed

The packaged files are ready to use. Only run the following on a working copy. The fixture and packaging commands rewrite demo files. For the optional rebuild, use Node, sharp 0.35.6, @napi-rs/canvas 1.2.1 and FFmpeg with libx264. Preserve the bundled balcony WebP and DM Sans font with its OFL license. From the extracted BuildSight folder, run the commands below with the sibling source directory available.

```powershell
node checks/fixtures.mjs
node checks/pack.cjs ../source-frames
node checks/motion.cjs
node checks/inventory.mjs
python checks/zoom.py
```

Review the full clip and the two side overlays again if the source frames change. The motion geometry in the renderer is calibrated to this specific aerial.

