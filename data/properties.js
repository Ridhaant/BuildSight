// Sample Architectural Demonstration Properties (not live market listings).
// Dimensions in feet / millimeters; coordinates on a 1000 x 640 floor-plate grid.

export const PROPERTIES = [
  {
    id: "aravalli-heights-mumbai",
    name: "Aravalli Crest Residences (Sample Demo)",
    city: "Worli, Mumbai",
    badge: "Sample Demo · 24 Floors · Sea & Skyline Views",
    summary:
      "Mixed-use residential tower demonstrating multi-floor plan navigation, unit zoom-in, room-by-room directional views, universal accessibility routes, and structural specifications.",
    priceRange: "Sample Spec · 2 BHK & 3 BHK Layouts",
    reraNote: "Illustrative Architectural Dataset (Not a Live Listing)",
    buildingFeatures: [
      { category: "Structure & Safety", items: ["Mivan RCC Shear-Wall Frame (Seismic Zone III)", "Refuge Areas on Floors 8 & 16", "Addressable Fire Sprinklers & Pressurized Stairwells", "Dual Backup DG Sets for Lifts & Common Loads"] },
      { category: "Mobility & Vertical Transport", items: ["3 High-Speed Gearless Passenger Lifts (2.5 m/s)", "1 Stretcher / Service Lift (2100 mm x 1100 mm cab)", "Smart RFID Lobby Turnstiles & Video Door Entry"] },
      { category: "Sustainability & Utilities", items: ["Rooftop Solar PV offsetting 40% Common-Area Power", "Dual-Plumbing Greywater Recycling & Rainwater Harvesting", "100% Basement EV Fast-Charging Conduit Grid", "24x7 Municipal + STP Treated Flushing Supply"] },
      { category: "Amenities & Wellness", items: ["Level 2 Podium Infinity Lap Pool & Kids Splash Zone", "Indoor Badminton / Squash Court & 3,800 sq.ft Gym", "Co-working Quiet Lounge & Soundproofed Pods", "Sensor-Lit Landscaped Reflexology Deck"] }
    ],
    accessibility: {
      summary: "Universal barrier-free access from street drop-off to every apartment door and podium deck.",
      metrics: [
        { label: "Entry Ramp Gradient", value: "1:12 non-slip granite with dual 900 mm handrails" },
        { label: "Elevator Cab & Door", value: "1600 x 1400 mm clear cab, 1000 mm doors, Braille + voice floor audio" },
        { label: "Corridor Width", value: "1800 mm unobstructed main lobby; 1500 mm wheelchair turning radius" },
        { label: "Apartment Main & Room Doors", value: "1050 mm main entry; 900 mm Master Bath & Bedroom clear openings" },
        { label: "Bathrooms & Thresholds", value: "Zero-step flush thresholds, anti-skid R11 tiles, reinforced walls for grab bars" }
      ],
      routePoints: [[500, 610], [500, 440], [500, 320], [270, 320], [730, 320]]
    },
    floors: [
      {
        id: "f0",
        label: "Ground · Grand Lobby",
        shortLabel: "GF",
        elevationFt: 0,
        floorType: "lobby",
        ceilingFt: 18,
        summary: "Double-height arrival atrium, wheelchair drop-off bay, concierge desk, parcel lockers, and accessible lift bank.",
        highlights: ["Step-free Porte-Cochere Drop-off", "Braille Tactile Floor Directory", "EV Visitor Charging Bay (4 Spots)", "Biometric + Visitor Kiosk"],
        corridors: [{ x: 140, y: 260, w: 720, h: 120, label: "Double-Height Arrival Atrium & Accessible Lobby" }],
        cores: [
          { x: 430, y: 120, w: 140, h: 130, label: "Lift Lobby (4 Lifts · Wheelchair Spec)", kind: "lifts" },
          { x: 140, y: 120, w: 110, h: 130, label: "Pressurized Fire Stair W", kind: "stair" },
          { x: 750, y: 120, w: 110, h: 130, label: "Pressurized Fire Stair E", kind: "stair" }
        ],
        units: [
          {
            id: "gf-reception",
            name: "Arrival Concierge & Co-Work",
            type: "Common Facility",
            carpetSqft: 2450,
            facing: "North",
            x: 140, y: 390, w: 340, h: 190,
            accent: "#0f766e",
            rooms: [
              { id: "concierge", name: "Concierge & Parcel Vault", kind: "living", x: 10, y: 10, w: 170, h: 170, dimsFt: "18' x 18'", windowDir: "North", viewTitle: "Porte-Cochere & Rain Garden", viewKind: "garden", desc: "Seated accessibility desk (760 mm knee clearance), refrigerated grocery lockers, and visual intercom.", fixtures: ["Low Desk (760 mm)", "Parcel Lockers", "Tactile Map"] },
              { id: "cowork", name: "Lobby Waiting & Accessible WC", kind: "bathroom", x: 190, y: 10, w: 140, h: 170, dimsFt: "14' x 18'", windowDir: "West", viewTitle: "Bamboo Arrival Courtyard", viewKind: "courtyard", desc: "Quiet seating lounge plus compliant ground-floor accessible restroom with emergency pull-cord.", fixtures: ["Grab-Bar WC", "1500 mm Turn Circle", "Lounge"] }
            ]
          },
          {
            id: "gf-security",
            name: "Management & EV Hub",
            type: "Building Ops",
            carpetSqft: 1980,
            facing: "East",
            x: 520, y: 390, w: 340, h: 190,
            accent: "#b45309",
            rooms: [
              { id: "bms", name: "Fire & BMS Command Room", kind: "kitchen", x: 10, y: 10, w: 165, h: 170, dimsFt: "16' x 18'", windowDir: "East", viewTitle: "East Perimeter Greens", viewKind: "garden", desc: "24/7 fire panel monitoring, CCTV wall, solar generation telemetry, and lift fault console.", fixtures: ["Fire Panel", "Solar Meter", "Intercom Rack"] },
              { id: "evbay", name: "Accessible EV Bay & Ramp", kind: "bedroom", x: 185, y: 10, w: 145, h: 170, dimsFt: "15' x 18'", windowDir: "South", viewTitle: "Podium Ramp & Driveway", viewKind: "city_low", desc: "Level transfer bay with 1:12 ramp leading smoothly to central elevator core.", fixtures: ["7.4 kW EV Charger", "1:12 Slope Ramp", "Wheelchair Transfer Zone"] }
            ]
          }
        ]
      },
      {
        id: "f2",
        label: "Floor 2 · Podium Amenities",
        shortLabel: "F2",
        elevationFt: 28,
        floorType: "amenity",
        ceilingFt: 14,
        summary: "Elevated podium level connecting clubhouse gym, pool deck, indoor games hall, and wheelchair-friendly pool hoist.",
        highlights: ["25m Lap Pool with Transfer Hoist", "3,800 sq.ft Gym & Yoga Studio", "Club Kitchen & Party Lawn", "Zero-Step Podium Deck"],
        corridors: [{ x: 140, y: 270, w: 720, h: 90, label: "Podium Spine Walkway (2400 mm Clear)" }],
        cores: [
          { x: 430, y: 120, w: 140, h: 140, label: "Lift Core (Direct Club Access)", kind: "lifts" },
          { x: 140, y: 120, w: 110, h: 140, label: "Stair W", kind: "stair" },
          { x: 750, y: 120, w: 110, h: 140, label: "Stair E", kind: "stair" }
        ],
        units: [
          {
            id: "f2-club",
            name: "Wellness Club & Pool Deck",
            type: "Resident Amenity",
            carpetSqft: 5400,
            facing: "West",
            x: 140, y: 370, w: 350, h: 210,
            accent: "#0369a1",
            rooms: [
              { id: "pool", name: "Lap Pool & Accessible Deck", kind: "living", x: 10, y: 10, w: 190, h: 190, dimsFt: "42' x 22'", windowDir: "West", viewTitle: "Palm Canopy & Sunset Pool Deck", viewKind: "pool", desc: "Temperature-regulated lap pool with anti-skid stone deck and ADA hydraulic pool transfer lift.", fixtures: ["25m Lap Pool", "Pool Hoist", "Poolside Loungers"] },
              { id: "gym", name: "Fitness Studio & Accessible Shower", kind: "bathroom", x: 210, y: 10, w: 130, h: 190, dimsFt: "26' x 22'", windowDir: "South", viewTitle: "South Podium Lawns", viewKind: "garden", desc: "Strength & cardio floor paired with accessible changing suite and steam room.", fixtures: ["Cardio Machines", "Accessible Shower", "Lockers"] }
            ]
          },
          {
            id: "f2-lounge",
            name: "Community Hall & Catering Kitchen",
            type: "Resident Amenity",
            carpetSqft: 3200,
            facing: "East",
            x: 510, y: 370, w: 350, h: 210,
            accent: "#0f766e",
            rooms: [
              { id: "banquet", name: "Multipurpose Lounge & Library", kind: "living", x: 10, y: 10, w: 195, h: 190, dimsFt: "28' x 20'", windowDir: "East", viewTitle: "East Botanical Terrace", viewKind: "garden", desc: "Acoustic paneled hall for resident events, study tables, and indoor games.", fixtures: ["Acoustic Ceiling", "Reading Lounge", "Indoor Games"] },
              { id: "pantry", name: "Commercial Event Kitchen", kind: "kitchen", x: 215, y: 10, w: 125, h: 190, dimsFt: "16' x 20'", windowDir: "North", viewTitle: "Tree-Top Canopy North", viewKind: "courtyard", desc: "Stainless prep counter, induction range, commercial exhaust, and service wash area.", fixtures: ["Prep Counter", "Exhaust Hood", "Service Sink"] }
            ]
          }
        ]
      },
      {
        id: "f6",
        label: "Floor 6 · Mid-Rise Residences",
        shortLabel: "F6",
        elevationFt: 74,
        floorType: "residential",
        ceilingFt: 10.5,
        summary: "Clears surrounding low-rise roofs (~74 ft elevation). Houses two symmetrical 3 BHK Corner Residences & one 2 BHK Garden Suite.",
        highlights: ["West Units Clear Low Roofs", "East Units Face Landscaped Park", "Cross-Ventilated Corner Plans", "900 mm Doorways Throughout"],
        corridors: [{ x: 140, y: 270, w: 720, h: 80, label: "Residential Corridor (1800 mm Clear · Tactile Flooring)" }],
        cores: [
          { x: 430, y: 130, w: 140, h: 130, label: "4-Lift Core & Fire Lobby", kind: "lifts" },
          { x: 140, y: 130, w: 110, h: 130, label: "Fire Stair W", kind: "stair" },
          { x: 750, y: 130, w: 110, h: 130, label: "Fire Stair E", kind: "stair" }
        ],
        units: [
          {
            id: "f6-601",
            name: "Unit 601 · 3 BHK West Corner",
            type: "3 BHK · 1,380 sq.ft Carpet",
            carpetSqft: 1380,
            facing: "West / South",
            x: 140, y: 360, w: 350, h: 230,
            accent: "#0f766e",
            rooms: [
              { id: "living", name: "Living, Dining & Balcony", kind: "living", x: 10, y: 10, w: 155, h: 125, dimsFt: "21' x 12'", windowDir: "South", viewTitle: "Neighborhood Roofline & Park Canopy", viewKind: "city_low", desc: "Full-height sliding glass door to 5 ft deep balcony, L-shaped sofa layout, 6-seat dining zone.", fixtures: ["6-Seat Dining", "L-Sofa", "5 ft Balcony Deck"] },
              { id: "kitchen", name: "Modular Kitchen + Utility", kind: "kitchen", x: 172, y: 10, w: 168, h: 85, dimsFt: "13' x 9'", windowDir: "East", viewTitle: "Central Courtyard Shaft", viewKind: "courtyard", desc: "Parallel quartz counter with 4-burner hob, chimney duct, tall fridge alcove, and dry washing utility balcony.", fixtures: ["Quartz L-Counter", "Hob + Chimney", "Wet Utility Balcony"] },
              { id: "bath_common", name: "Common Washroom (Accessible)", kind: "bathroom", x: 172, y: 102, w: 78, h: 68, dimsFt: "8' x 5.5'", windowDir: "East", viewTitle: "Ventilated Service Louver", viewKind: "courtyard", desc: "900 mm pocket/outswing door, zero-curb rain shower, wall-hung WC, grab-bar backing.", fixtures: ["900 mm Door", "Zero-Step Shower", "Grab Bar Zone"] },
              { id: "bed2", name: "Bedroom 2 / Study", kind: "bedroom", x: 256, y: 102, w: 84, h: 118, dimsFt: "11' x 11'", windowDir: "West", viewTitle: "City Mid-Rise & Podium Trees (74 ft)", viewKind: "city_mid", desc: "Queen bed wall, floor-to-ceiling sliding wardrobe, and study desk facing quiet west light.", fixtures: ["Queen Bed", "Study Desk", "Wardrobe"] },
              { id: "master_bed", name: "Master Bedroom", kind: "bedroom", x: 10, y: 142, w: 155, h: 78, dimsFt: "15' x 12'", windowDir: "West", viewTitle: "Partial Arabian Sea & Worli Skyline (74 ft)", viewKind: "skyline_partial", desc: "King bed clearance, dual corner windows for cross-breeze, and direct en-suite bathroom door.", fixtures: ["King Bed", "Corner Windows", "Walk-in Wardrobe"] },
              { id: "master_bath", name: "Master En-Suite Bathroom", kind: "bathroom", x: 172, y: 176, w: 78, h: 44, dimsFt: "8.5' x 5.5'", windowDir: "South", viewTitle: "Frosted Natural Light Window", viewKind: "courtyard", desc: "Separate wet shower enclosure with glass partition, double-drawer vanity, anti-skid matte tiles.", fixtures: ["Glass Shower", "Wall Vanity", "Heated Exhaust"] }
            ]
          },
          {
            id: "f6-602",
            name: "Unit 602 · 2 BHK East Park",
            type: "2 BHK · 940 sq.ft Carpet",
            carpetSqft: 940,
            facing: "East",
            x: 510, y: 360, w: 350, h: 230,
            accent: "#1d4ed8",
            rooms: [
              { id: "living", name: "Living & East Deck", kind: "living", x: 10, y: 10, w: 165, h: 118, dimsFt: "19' x 11'", windowDir: "East", viewTitle: "Morning Sun & Botanical Lawn (74 ft)", viewKind: "garden", desc: "Bright east morning exposure opening onto landscaped podium treetops.", fixtures: ["Sofa Lounge", "TV Wall", "Breakfast Deck"] },
              { id: "kitchen", name: "Parallel Kitchen & Utility", kind: "kitchen", x: 182, y: 10, w: 158, h: 90, dimsFt: "12' x 8.5'", windowDir: "East", viewTitle: "East Park Aspect", viewKind: "garden", desc: "Ergonomic work triangle linking sink, prep counter, hob, and recessed utility dryer niche.", fixtures: ["Double Sink", "4-Burner Hob", "Washer Niche"] },
              { id: "bath_guest", name: "Guest Bathroom", kind: "bathroom", x: 182, y: 108, w: 75, h: 55, dimsFt: "7.5' x 5'", windowDir: "North", viewTitle: "Duct Louver Vent", viewKind: "courtyard", desc: "Anti-skid porcelain flooring, concealed cistern WC, vanity mirror cabinet.", fixtures: ["Rain Shower", "Concealed WC", "Mirror Cabinet"] },
              { id: "bed_master", name: "Master Suite", kind: "bedroom", x: 10, y: 136, w: 165, h: 84, dimsFt: "14' x 11.5'", windowDir: "South", viewTitle: "City Skyline East-South (74 ft)", viewKind: "city_mid", desc: "Fits king bed with 900 mm wheelchair clear aisle on window side.", fixtures: ["King Bed", "900 mm Aisle", "Slider Wardrobe"] },
              { id: "bath_master", name: "Master Bath", kind: "bathroom", x: 182, y: 169, w: 75, h: 51, dimsFt: "8' x 5'", windowDir: "South", viewTitle: "Frosted Ventilation Bay", viewKind: "courtyard", desc: "Accessible roll-in wet area with fold-down bench wall backing.", fixtures: ["Roll-in Shower", "Vanity Sink", "Grab Bar Wall"] },
              { id: "bed2", name: "Bedroom 2", kind: "bedroom", x: 263, y: 108, w: 77, h: 112, dimsFt: "11' x 10.5'", windowDir: "East", viewTitle: "East Green Belt Canopy", viewKind: "garden", desc: "Double bed + built-in study nook overlooking quiet green setback.", fixtures: ["Queen Bed", "Bookcase", "Study Window"] }
            ]
          }
        ]
      },
      {
        id: "f18",
        label: "Floor 18 · High-Rise Sky Residences",
        shortLabel: "F18",
        elevationFt: 206,
        floorType: "residential",
        ceilingFt: 11,
        summary: "Unobstructed 206 ft sky elevation clearing neighboring Worli structures for panoramic Arabian Sea & city views from every room.",
        highlights: ["Unobstructed Arabian Sea West Horizon", "11 ft Clear Floor-to-Ceiling Height", "Double-Glazed Acoustic Glass", "35% Higher Cross-Ventilation Pressure"],
        corridors: [{ x: 140, y: 270, w: 720, h: 80, label: "Sky-Lobby Corridor (Acoustic Stone + 1800 mm Width)" }],
        cores: [
          { x: 430, y: 130, w: 140, h: 130, label: "Express Lift Core (2.5 m/s)", kind: "lifts" },
          { x: 140, y: 130, w: 110, h: 130, label: "Fire Stair W", kind: "stair" },
          { x: 750, y: 130, w: 110, h: 130, label: "Fire Stair E", kind: "stair" }
        ],
        units: [
          {
            id: "f18-1801",
            name: "Unit 1801 · Sky 3 BHK Sea View",
            type: "3 BHK Luxury · 1,460 sq.ft Carpet",
            carpetSqft: 1460,
            facing: "West Sea / South",
            x: 140, y: 360, w: 350, h: 230,
            accent: "#0f766e",
            rooms: [
              { id: "living", name: "Sky Living & Sunset Deck", kind: "living", x: 10, y: 10, w: 155, h: 125, dimsFt: "22' x 13'", windowDir: "West", viewTitle: "Panoramic Arabian Sea Horizon (206 ft)", viewKind: "sea_skyline", desc: "Double-glazed acoustic sliders opening to unobstructed ocean sunsets above neighboring roofs.", fixtures: ["Sectional Sofa", "Dining for 6", "Sunset Glass Deck"] },
              { id: "kitchen", name: "Island Modular Kitchen", kind: "kitchen", x: 172, y: 10, w: 168, h: 85, dimsFt: "13.5' x 9.5'", windowDir: "North", viewTitle: "Bandra-Worli Sea Link & Skyline (206 ft)", viewKind: "sea_skyline", desc: "Breakfast island + wet/dry separation with built-in oven tower, dishwasher slot, and RO plumbing.", fixtures: ["Breakfast Island", "Built-in Oven", "Dishwasher Slot"] },
              { id: "bath_common", name: "Accessible Powder & Shower", kind: "bathroom", x: 172, y: 102, w: 78, h: 68, dimsFt: "8' x 5.5'", windowDir: "North", viewTitle: "Acoustic Louver Vent", viewKind: "courtyard", desc: "900 mm wide door, wheelchair turning radius, wall-hung sanitaryware, anti-skid slate.", fixtures: ["900 mm Door", "Zero-Curb Wet Zone", "Grab Bars"] },
              { id: "bed2", name: "Guest Sky Bedroom", kind: "bedroom", x: 256, y: 102, w: 84, h: 118, dimsFt: "12' x 11'", windowDir: "East", viewTitle: "Eastern Harbour & City Towers (206 ft)", viewKind: "skyline_high", desc: "Clear eastern city horizon, fitted queen bed, integrated desk facing panoramic glass.", fixtures: ["Queen Bed", "Window Desk", "Full Wardrobe"] },
              { id: "master_bed", name: "Master Sea-Facing Suite", kind: "bedroom", x: 10, y: 142, w: 155, h: 78, dimsFt: "16' x 12.5'", windowDir: "West", viewTitle: "Direct Ocean & Coastal Sunset (206 ft)", viewKind: "sea_skyline", desc: "Corner dual-aspect glazing framing sea & south skyline with blackout automated blinds.", fixtures: ["King Bed", "Corner Glazing", "Dressing Alcove"] },
              { id: "master_bath", name: "Master Sea-View Bath", kind: "bathroom", x: 172, y: 176, w: 78, h: 44, dimsFt: "9' x 6'", windowDir: "South", viewTitle: "South High-Rise Skyline (206 ft)", viewKind: "skyline_high", desc: "Frameless shower glass, twin vanity basin, frosted lower privacy glazing with upper skyline strip.", fixtures: ["Twin Basin", "Frameless Shower", "Privacy Glazing"] }
            ]
          },
          {
            id: "f18-1802",
            name: "Unit 1802 · Sky 2 BHK Sunrise",
            type: "2 BHK · 980 sq.ft Carpet",
            carpetSqft: 980,
            facing: "East / South",
            x: 510, y: 360, w: 350, h: 230,
            accent: "#1d4ed8",
            rooms: [
              { id: "living", name: "East Sky Living Room", kind: "living", x: 10, y: 10, w: 165, h: 118, dimsFt: "20' x 11.5'", windowDir: "East", viewTitle: "Unobstructed Eastern City & Harbour (206 ft)", viewKind: "skyline_high", desc: "High-floor morning light sweeping across eastern harbour without glare blockage.", fixtures: ["Sofa Set", "Dining Table", "Sky Balcony"] },
              { id: "kitchen", name: "Modular Kitchen + Utility", kind: "kitchen", x: 182, y: 10, w: 158, h: 90, dimsFt: "12.5' x 8.5'", windowDir: "East", viewTitle: "Eastern Harbour Vista", viewKind: "skyline_high", desc: "Full-height pantry pullouts, piped PNG gas, and enclosed washing balcony.", fixtures: ["Pantry Pullout", "Hob & Chimney", "Utility Sink"] },
              { id: "bath_guest", name: "Common Bathroom", kind: "bathroom", x: 182, y: 108, w: 75, h: 55, dimsFt: "7.5' x 5'", windowDir: "North", viewTitle: "Fresh Air Shaft", viewKind: "courtyard", desc: "Walk-in shower, thermostatic mixer, and storage vanity.", fixtures: ["Rain Shower", "Storage Vanity", "Exhaust"] },
              { id: "bed_master", name: "Master Sky Bedroom", kind: "bedroom", x: 10, y: 136, w: 165, h: 84, dimsFt: "14.5' x 11.5'", windowDir: "South", viewTitle: "South Mumbai High Skyline (206 ft)", viewKind: "skyline_high", desc: "Corner acoustic glazing with walk-around circulation and accessible doorway.", fixtures: ["King Bed", "Wardrobe", "Acoustic Glass"] },
              { id: "bath_master", name: "Master Accessible Bath", kind: "bathroom", x: 182, y: 169, w: 75, h: 51, dimsFt: "8' x 5'", windowDir: "South", viewTitle: "South Sky Strip", viewKind: "skyline_high", desc: "900 mm pocket access, curbless floor drain, fold-up bench readiness.", fixtures: ["Curbless Drain", "900 mm Access", "Grab Bar Prep"] },
              { id: "bed2", name: "Bedroom 2 / Home Office", kind: "bedroom", x: 263, y: 108, w: 77, h: 112, dimsFt: "11.5' x 10.5'", windowDir: "East", viewTitle: "Harbour Sunrise Horizon (206 ft)", viewKind: "skyline_high", desc: "Pre-wired Cat6 fiber desk corner paired with full double bed layout.", fixtures: ["Double Bed", "Fiber Desk", "Tall Window"] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "indiranagar-courtyard-blr",
    name: "Nandi Courtyard Commons (Sample Demo)",
    city: "Indiranagar, Bengaluru",
    badge: "Sample Demo · Low-Rise Biophilic · Accessible Villaments",
    summary:
      "6-floor low-density biophilic block showing cross-ventilated courtyard flats, wheelchair garden paths, and step-free duplex layouts.",
    priceRange: "Sample Spec · Garden Duplex & 3 BHK Courtyard",
    reraNote: "Illustrative Architectural Dataset (Not a Live Listing)",
    buildingFeatures: [
      { category: "Architecture & Climate", items: ["Terracotta Breezeway Jaali Facade Cutting Heat Gain 30%", "Rainwater Bioswale Central Courtyard", "EV-Ready Stilt Parking & Bicycle Workshop"] },
      { category: "Safety & Utilities", items: ["Zero-Threshold Stilt + Lift Access", "Rooftop Solar Water Heating + Grid Net Metering", "100% Acoustic UPVC Double Glazing"] }
    ],
    accessibility: {
      summary: "Entire courtyard garden, stilt parking, and every apartment sit on unified step-free grade paths.",
      metrics: [
        { label: "Pathway Slope", value: "1:15 textured cobble courtyard paths (no steps)" },
        { label: "Elevators", value: "Dual 13-passenger accessible lifts (1500 x 1500 mm)" },
        { label: "Internal Doors", value: "900 mm minimum clear door frame in every room" }
      ],
      routePoints: [[500, 590], [500, 315], [270, 315], [730, 315]]
    },
    floors: [
      {
        id: "b-f1",
        label: "Floor 1 · Rain Garden Residences",
        shortLabel: "F1",
        elevationFt: 14,
        floorType: "residential",
        ceilingFt: 11.5,
        summary: "Walk-out private garden decks opening directly into the rain-tree central courtyard.",
        highlights: ["Private Walk-Out Planter Verandahs", "Direct Stilt Lift Access", "Zero Steps Inside Homes"],
        corridors: [{ x: 160, y: 270, w: 680, h: 80, label: "Open-Air Jaali Breezeway Corridor" }],
        cores: [
          { x: 440, y: 130, w: 120, h: 130, label: "Dual Accessible Lifts", kind: "lifts" },
          { x: 160, y: 130, w: 100, h: 130, label: "Stair W", kind: "stair" }
        ],
        units: [
          {
            id: "b-101",
            name: "Residence 101 · 3 BHK Courtyard",
            type: "3 BHK + Garden Deck · 1,620 sq.ft",
            carpetSqft: 1620,
            facing: "East / North",
            x: 160, y: 360, w: 680, h: 230,
            accent: "#15803d",
            rooms: [
              { id: "living", name: "Double-Aspect Living & Verandah", kind: "living", x: 15, y: 12, w: 220, h: 135, dimsFt: "24' x 14'", windowDir: "North", viewTitle: "Rain-Tree Bioswale Courtyard", viewKind: "garden", desc: "Step-free 8 ft wide verandah directly facing mature courtyard canopy.", fixtures: ["8 ft Verandah", "6-Seat Dining", "Step-Free Slider"] },
              { id: "kitchen", name: "Open Kitchen + Spice Wet Room", kind: "kitchen", x: 245, y: 12, w: 195, h: 98, dimsFt: "14' x 10'", windowDir: "East", viewTitle: "Bamboo Screen Setback", viewKind: "courtyard", desc: "Lowered 800 mm wheelchair-friendly prep peninsula plus heavy-cooking wet room.", fixtures: ["Accessible Prep Counter", "Wet Spice Kitchen", "Dishwasher"] },
              { id: "bath1", name: "Accessible Master Bath", kind: "bathroom", x: 245, y: 118, w: 95, h: 100, dimsFt: "9' x 7'", windowDir: "South", viewTitle: "Private Planter Court", viewKind: "courtyard", desc: "1500 mm wheelchair turning radius inside wet zone with folding seat and grab bars.", fixtures: ["1500 mm Turn Radius", "Fold Shower Seat", "Grab Rails"] },
              { id: "bed1", name: "Master Garden Suite", kind: "bedroom", x: 15, y: 155, w: 220, h: 63, dimsFt: "16' x 12.5'", windowDir: "South", viewTitle: "Jasmine Planter Buffer", viewKind: "garden", desc: "Peaceful south wing with wide circulation and shaded louvers.", fixtures: ["King Bed", "Louvers", "Walk-in Closet"] },
              { id: "bed2", name: "Bedroom 2", kind: "bedroom", x: 452, y: 12, w: 105, h: 206, dimsFt: "12' x 12'", windowDir: "East", viewTitle: "Indiranagar Avenue Canopy", viewKind: "garden", desc: "Cross-ventilated corner bedroom facing mature avenue trees.", fixtures: ["Queen Bed", "Study Corner", "Wardrobe"] },
              { id: "bath2", name: "Suite 2 Bath + Bedroom 3 Entry", kind: "bathroom", x: 567, y: 12, w: 100, h: 206, dimsFt: "8.5' x 6'", windowDir: "West", viewTitle: "Jaali Courtyard Glow", viewKind: "courtyard", desc: "Natural skylight ventilator, wall-hung fixtures, dry vanity zone.", fixtures: ["Skylight Vent", "Wall WC", "Glass Shower"] }
            ]
          }
        ]
      },
      {
        id: "b-f5",
        label: "Floor 5 · Canopy Top Duplex",
        shortLabel: "F5",
        elevationFt: 62,
        floorType: "residential",
        ceilingFt: 12,
        summary: "Top residential level rising above neighboring Indiranagar tree canopy with private solar-shaded sky decks.",
        highlights: ["Clears 50 ft Rain-Tree Canopy", "12 ft Sloped Timber/Concrete Ceiling", "Cross-Breeze North-South Corridor"],
        corridors: [{ x: 160, y: 270, w: 680, h: 80, label: "Canopy Terrace Walkway (1800 mm)" }],
        cores: [
          { x: 440, y: 130, w: 120, h: 130, label: "Dual Accessible Lifts", kind: "lifts" },
          { x: 160, y: 130, w: 100, h: 130, label: "Stair W", kind: "stair" }
        ],
        units: [
          {
            id: "b-501",
            name: "Penthouse 501 · 3 BHK Sky Canopy",
            type: "3 BHK Penthouse · 1,740 sq.ft",
            carpetSqft: 1740,
            facing: "East / North",
            x: 160, y: 360, w: 680, h: 230,
            accent: "#0f766e",
            rooms: [
              { id: "living", name: "Canopy Great Room", kind: "living", x: 15, y: 12, w: 220, h: 135, dimsFt: "25' x 14'", windowDir: "North", viewTitle: "Indiranagar Green Canopy Horizon (62 ft)", viewKind: "city_mid", desc: "Vaulted 12 ft living room gazing cleanly across Bengaluru tree cover and park rooftops.", fixtures: ["12 ft Ceiling", "Sun Deck", "Dining Area"] },
              { id: "kitchen", name: "Chef Modular Kitchen", kind: "kitchen", x: 245, y: 12, w: 195, h: 98, dimsFt: "14' x 10.5'", windowDir: "East", viewTitle: "Morning Canopy Horizon (62 ft)", viewKind: "city_mid", desc: "Quartz island, induction + gas dual zone, utility terrace for laundry.", fixtures: ["Chef Island", "Dual Stove", "Utility Deck"] },
              { id: "bath1", name: "Master Spa Bathroom", kind: "bathroom", x: 245, y: 118, w: 95, h: 100, dimsFt: "9.5' x 7'", windowDir: "South", viewTitle: "Skylit Louver Court", viewKind: "courtyard", desc: "Skylight day-lit wet zone with accessible roll-in shower and twin vanity.", fixtures: ["Skylight", "Roll-in Shower", "Twin Vanity"] },
              { id: "bed1", name: "Master Canopy Suite", kind: "bedroom", x: 15, y: 155, w: 220, h: 63, dimsFt: "16.5' x 12.5'", windowDir: "West", viewTitle: "Ulsoor Lake Direction Sunset Glow (62 ft)", viewKind: "skyline_partial", desc: "Calm sunset glazing above treetops with full accessible wardrobe clearance.", fixtures: ["King Bed", "Walk-in", "Sunset Louvers"] },
              { id: "bed2", name: "Guest Studio Bedroom", kind: "bedroom", x: 452, y: 12, w: 105, h: 206, dimsFt: "12' x 12'", windowDir: "East", viewTitle: "Bengaluru East Skyline (62 ft)", viewKind: "city_mid", desc: "Acoustic glass studio + bed suite capturing gentle east wind.", fixtures: ["Queen Bed", "Acoustic Desk", "Wardrobe"] },
              { id: "bath2", name: "Bedroom 2 Bath", kind: "bathroom", x: 567, y: 12, w: 100, h: 206, dimsFt: "8.5' x 6'", windowDir: "South", viewTitle: "Shaded Vent Shaft", viewKind: "courtyard", desc: "Zero-step entry, matte stone floor, grab-bar reinforced enclosure.", fixtures: ["Zero-Step Shower", "Grab Bars", "Wall WC"] }
            ]
          }
        ]
      }
    ]
  }
];
