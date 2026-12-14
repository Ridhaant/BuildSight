# BuildSight — Interactive Building, Floor Plan & Room-View Walkthrough

**BuildSight** lets prospective buyers or tenants explore properties online floor by floor without visiting in person:

- **Multi-Property Directory:** Switch across buildings online (`Aravalli Crest Residences · Mumbai`, `Nandi Courtyard Commons · Bengaluru`).
- **Floor-by-Floor Elevation Navigation:** Move between `Ground Lobby`, `Podium Amenities`, `Mid-Rise`, and `High-Rise Sky` floors.
- **Full Floor Plan → Unit Zoom:** Inspect full building plates (corridors, lift banks, fire stairs, unit footprints), then click any apartment to zoom inside.
- **Room-by-Room Exact Layout & Interior Preview:** Locate **Bedroom**, **Bathroom**, **Kitchen**, and **Living / Balcony** zones with dimensions (`ft`), fixtures, and HTML5 Canvas interior renders.
- **Floor-Altitude Directional Views:** Inspect what view each room faces (`North`, `East`, `South`, `West`) dynamically scaled by floor elevation (`+0 ft` to `+206 ft`) across **Day**, **Golden Hour**, and **Night**.
- **Universal Accessibility & Building Features:** Toggle step-free wheelchair routes (`1500 mm` turning circle) on the floor plate and review complete structural, sustainability, lift, and safety specifications.
- **Cloud `Wan 2.2` Tour Manifest Exporter:** Run `python wan22_tour_exporter.py` to emit `generate.py` Image-to-Video commands (`ti2v-5B` / `i2v-A14B`) ready for 24 GB+ / 80 GB+ cloud GPUs seeded with real room photographs.

> **Sample Demonstration Notice:** All buildings, units, and floor dimensions in `data/properties.js` are sample architectural demonstration specs (not live RERA listings). Replace with real CAD/measurement data and property photos before production use.

## Run Locally

```bash
python serve.py
```

Then open `http://127.0.0.1:8789/index.html`.
