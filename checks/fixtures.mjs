import { writeFileSync } from 'node:fs'
const names = { west: 'Sea link', north: 'Skyline', east: 'Park', south: 'Palm avenue' }
const sides = Object.entries(names).map(([id, outlook]) => ({
  id,
  outlook,
  media: id,
  elevation: 'balconies',
}))
const amenity = [
  [
    'lobby',
    'Grand lobby',
    'Ground floor',
    'A limestone reception desk, a lounge and a staffed concierge.',
    'Enter through the step-free west drop-off. Guests check in at reception.',
    1080,
    777,
  ],
  [
    'lifts',
    'Lift lobby',
    'All floors',
    'Two passenger lifts with tactile controls and voice announcements.',
    'Follow the level passage behind reception. Use a resident key to reach the flats.',
    1265,
    712,
  ],
  [
    'garden',
    'Palm garden',
    'Ground floor',
    'A sheltered garden with shaded seating and a paved walking loop.',
    'Take the south door from the lobby. The garden path is step-free and open to residents.',
    874,
    712,
  ],
  [
    'roof',
    'Roof terrace',
    'Above floor 9',
    'A planted deck, shaded seating and an open-air dining area.',
    'Take either lift to the terrace. Resident key access from 6 am to 10 pm.',
    1278,
    110,
  ],
].map(([id, name, level, info, access, x, y]) => ({ id, name, level, info, access, x, y, media: id }))
const landmarks = [
  [
    'promenade',
    'Seafront promenade',
    'Waterfront',
    -290,
    -205,
    'A shaded walk beside the bay with benches facing the bridge.',
  ],
  [
    'metro',
    'Metro entrance',
    'Transit',
    240,
    -340,
    'The neighborhood rail stop, just beyond the north end of the park.',
  ],
  [
    'park',
    'Canopy park',
    'Park',
    300,
    40,
    'Broad lawns, a running loop and a shaded playground east of the building.',
  ],
  [
    'school',
    'Palm Grove School',
    'School',
    120,
    330,
    'A neighborhood primary school with its entrance on Palm Avenue.',
  ],
  [
    'market',
    'West End Market',
    'Shopping',
    -165,
    230,
    'Produce stalls, a bakery and everyday groceries near the promenade.',
  ],
  [
    'clinic',
    'Bay clinic',
    'Healthcare',
    -60,
    -255,
    'A local outpatient center on the north side of the square.',
  ],
].map(([id, name, kind, x, y, info]) => ({ id, name, kind, x, y, info, media: id }))
const cameras = {
  aerial: {
    media: 'aerial',
    x: [855, 1140, 1355],
    rows: [
      [314, 260, 298],
      [350, 312, 341],
      [384, 363, 381],
      [419, 412, 419],
      [454, 456, 456],
      [490, 502, 494],
      [524, 550, 534],
      [557, 599, 572],
      [592, 646, 610],
      [624, 692, 648],
    ],
  },
  close: {
    media: 'close',
    x: [901, 1287, 1584],
    rows: [
      [212, 137, 188],
      [263, 214, 250],
      [312, 280, 303],
      [360, 345, 355],
      [409, 409, 409],
      [457, 476, 463],
      [505, 542, 518],
      [555, 611, 573],
      [603, 682, 626],
      [651, 745, 680],
    ],
  },
}
function flat(n, k) {
  const [beds, side, end] = [
    [1, 'west', 'north'],
    [3, 'east', 'north'],
    [2, 'west', 'south'],
    [2, 'east', 'south'],
  ][k]
  const id = String(n * 100 + k + 1),
    width = [0, 8, 11.5, 15][beds],
    height = 10
  const rooms = [],
    secondary = beds > 1,
    livingWidth = beds === 1 ? 2.5 : 4
  function add(key, name, short, x, y, w, h, info, direction = null, media = key) {
    const rect = [side === 'west' ? x : width - x - w, end === 'north' ? y : height - y - h, w, h]
    const room = { id: key, name, short, rect, info, media }
    if (direction) {
      const opening = key === 'balcony' ? 'balcony' : 'window'
      room.view = {
        id: id + '-' + key + '-' + direction,
        opening,
        direction,
        media: direction,
        eyeHeight: Number((5.6 + (n - 1) * 3.3).toFixed(1)),
      }
    }
    rooms.push(room)
  }
  add(
    'entry',
    'Entry hall',
    'Hall',
    width - (beds === 1 ? 2 : 3),
    7.5,
    beds === 1 ? 2 : 3,
    2.5,
    'Flush stone threshold, oak shoe cabinet and a full-height mirror.',
  )
  add(
    'living',
    'Living room',
    'Living',
    1.5,
    4,
    livingWidth,
    6,
    'Linen sofa, pendant lights, TV console and sliding doors to the balcony.',
    side,
  )
  const d = 1.5 + livingWidth,
    remainder = width - d
  add(
    'dining',
    'Dining room',
    'Dining',
    d,
    4,
    remainder - (beds === 3 ? 4.5 : 2.5),
    3.5,
    beds === 1
      ? 'Oak dining table set for two under a pendant light.'
      : 'Oak dining table set for four under a pendant light.',
  )
  add(
    'kitchen',
    'Kitchen',
    'Kitchen',
    width - (beds === 3 ? 4.5 : 2.5),
    4,
    beds === 3 ? 4.5 : 2.5,
    3.5,
    'Stone worktops, sink, hob, oven, extractor, fridge and full-height pantry.' +
      (beds === 3 ? ' A separate island adds preparation space.' : ''),
  )
  const master = beds === 1 ? width : width - 4.5 * (beds - 1)
  add(
    'main',
    'Main bedroom',
    'Bed 1',
    0,
    0,
    master,
    4,
    'Engineered oak, a built-in wardrobe and a king bed.',
    end,
  )
  if (secondary)
    add(
      'second',
      'Second bedroom',
      'Bed 2',
      master,
      0,
      4.5,
      4,
      'Oak floor, double bed, writing desk and wardrobe.',
      end,
    )
  if (beds === 3)
    add(
      'third',
      'Third bedroom',
      'Bed 3',
      master + 4.5,
      0,
      4.5,
      4,
      'Twin beds with integrated storage and oak flooring.',
      end,
    )
  add(
    'bath',
    'Bathroom',
    'Bath',
    d,
    7.5,
    beds === 1 ? 2 : 3,
    2.5,
    'Glass shower, wall-hung toilet, basin, mirror and vanity storage.',
  )
  if (beds === 3)
    add(
      'shower',
      'Shower room',
      'Bath 2',
      d + 3,
      7.5,
      3.5,
      2.5,
      'Second shower with a glass partition, recessed shelving, toilet and stone vanity.',
      null,
      'bath',
    )
  add(
    'balcony',
    'Balcony',
    'Deck',
    0,
    4,
    1.5,
    6,
    'Timber deck, outdoor chair and side table behind a glass balustrade.',
    side,
  )
  return { id, beds, sides: [side, end], width, height, area: width * height - 9, rooms }
}
const floors = Array.from({ length: 9 }, (_, i) => ({
  id: String(i + 1),
  level: i + 1,
  core: 'Stairs · Lift lobby · Stairs',
  ceiling: 2.9,
  units: [0, 1, 2, 3].map((k) => flat(i + 1, k)),
}))
const p = {
  id: 'aravalli',
  name: 'Aravalli Crest',
  city: 'Worli, Mumbai',
  demo: true,
  walkModel: 'crest',
  orientation: 'North up',
  access: 'Level lift access and a 1 m entrance door.',
  areaDefinition: 'Internal floor area excluding balcony and walls',
  sides,
  cameras,
  amenities: amenity,
  landmarks,
  floors,
}
for (const prop of [
  p,
  {
    ...p,
    id: 'nandi',
    name: 'Nandi Courtyard',
    city: 'Demo district',
    floors: floors.map((f) => ({
      ...f,
      units: f.units.map((u) => ({
        ...u,
        id: 'N' + u.id,
        rooms: u.rooms.map((r) => (r.view ? { ...r, view: { ...r.view, id: 'N' + r.view.id } } : r)),
      })),
    })),
    landmarks: landmarks.slice(1),
  },
]) {
  writeFileSync('data/' + prop.id + '.json', JSON.stringify(prop, null, 2))
}
