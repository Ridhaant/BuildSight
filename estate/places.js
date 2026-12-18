// These are shared estate facilities unless the source identifies a specific location.
const developer = 'https://www.lodhagroup.com/'
const estate = developer,
  crest = developer,
  lifestyle = developer,
  design = developer,
  location = developer

export const amenities = [
  {
    name: 'Club W',
    summary: 'The three towers share a five-level clubhouse with spaces for fitness, events and films.',
    items: ['Fitness centre', 'Spa', 'Private cinema', 'Ballroom', 'Indoor courts', 'Rooftop arena'],
    url: estate,
  },
  {
    name: 'Swimming',
    summary: 'Cabanas line the indoor pool. Outside, children have a separate pool.',
    items: [
      'Temperature-controlled indoor pool',
      'Private cabanas',
      'Outdoor pool',
      'Children’s pool',
      'Lap pool',
    ],
    url: lifestyle,
  },
  {
    name: 'Sports arena',
    summary: 'Lodha places the elevated sports facilities about 180 feet above ground.',
    items: [
      'Three floodlit tennis courts',
      'Two squash courts',
      '200 m running track',
      'Indoor basketball',
      'Badminton',
      'Volleyball',
      'Cricket pitch',
      'Golf putting green',
    ],
    url: crest,
  },
  {
    name: 'Active recreation',
    summary: 'The grounds offer space to practise climbing and play team sports.',
    items: ['Climbing wall', 'Football turf', 'Cricket ground'],
    url: lifestyle,
  },
  {
    name: 'Podium gardens',
    summary: 'A walking trail passes through the tropical gardens on the podium.',
    items: [
      'Garden walks',
      'Yoga pavilion',
      'Picnic and barbecue garden',
      'Bandstand',
      'Poolside lounge deck',
    ],
    url: crest,
  },
  {
    name: 'Arts and community',
    summary: 'There are quiet places to read, an open-air performance space and two temples.',
    items: ['Art lounge and café', 'Library', 'Amphitheatre', 'Herb garden', 'Jain temple', 'Ganesha temple'],
    url: developer,
  },
  {
    name: 'Play and fitness',
    summary: 'The outdoor activity spaces serve both children and adults.',
    items: ['Children’s play area', 'Outdoor gym', 'Hydration bar'],
    url: developer,
  },
  {
    name: 'Courtyard and treehouses',
    summary: 'Ken Smith designed the landscape. Blue Forest designed treehouses for family play.',
    items: ['Entrance courtyard', 'Dancing fountains', 'Garden paths', 'Treehouses'],
    url: design,
  },
  {
    name: 'Lodha Place',
    summary: 'The Avenue runs through the wider development, alongside shops and places to eat.',
    items: ['Restaurants', 'Cafés', 'Retail boulevard', 'Public park'],
    url: crest,
  },
  {
    name: 'Resident services',
    summary: 'Lodha describes a round-the-clock concierge alongside its in-house property team.',
    items: ['Concierge', 'Event ticket bookings', 'Chauffeur arrangements', 'Property management'],
    url: crest,
  },
]

// Lodha estimates travel by car in normal traffic. These are not live journey times.
export const places = [
  {
    name: 'High Street Phoenix',
    minutes: 5,
    kind: 'Shopping',
    info: 'Shops, restaurants and entertainment in Lower Parel.',
    url: location,
  },
  {
    name: 'Palladium Mall',
    minutes: 5,
    kind: 'Shopping',
    info: 'A luxury shopping destination in the Phoenix complex.',
    url: location,
  },
  {
    name: 'Peninsula Corporate Park',
    minutes: 10,
    kind: 'Business',
    info: 'An office campus in the Lower Parel business district.',
    url: location,
  },
  {
    name: 'Fort',
    minutes: 15,
    kind: 'Historic district',
    info: 'South Mumbai’s historic commercial district, south of Worli.',
    url: location,
  },
  {
    name: 'Bandra–Worli Sea Link',
    minutes: 20,
    kind: 'Transport',
    info: 'The bridge crosses the bay from Worli towards the western suburbs.',
    url: location,
  },
  {
    name: 'Breach Candy Hospital',
    minutes: 20,
    kind: 'Healthcare',
    info: 'A hospital on Bhulabhai Desai Road in South Mumbai.',
    url: location,
  },
  {
    name: 'Sir H. N. Reliance Foundation Hospital',
    minutes: 22,
    kind: 'Healthcare',
    info: 'A hospital and research centre in Girgaon.',
    url: location,
  },
  {
    name: 'Mumbai International Airport',
    minutes: 30,
    kind: 'Transport',
    info: 'Allow extra time for traffic and access to your departure terminal.',
    url: location,
  },
]

// The original channels provide these films through YouTube's embedded player.
// They illustrate the named property and do not identify a selected floor.
export const films = [
  {
    name: 'World View show residence',
    youtube: 'T5d51XRx-Lw',
    tower: 'view',
    credit: 'Lodha',
    info: 'A 2020 walkthrough of a show home, including the living room, bedrooms, kitchen and balconies.',
  },
  {
    name: 'From a World One balcony',
    youtube: 'DMlmM1On_qg',
    tower: 'one',
    credit: 'Krishnaraj Rao',
    info: 'An independent 2019 recording looking towards World View and World Crest.',
  },
  {
    name: 'World Crest three-bedroom home',
    youtube: 'mAY65quJhr0',
    tower: 'crest',
    credit: 'V R Pandey Ventures',
    info: 'A broker filmed this individual home for a 2026 listing. Current availability is unverified.',
  },
  {
    name: 'Petals show residence',
    youtube: 'FCRQPzWWjjA',
    tower: 'estate',
    credit: 'Lodha',
    info: 'Lodha’s 2022 film presents a furnished show residence at the estate.',
  },
  {
    name: 'Arrival and amenities',
    youtube: 'fEgkfLG5oOw',
    tower: 'estate',
    credit: 'Lodha',
    info: 'The 2019 estate film opens at the entrance. Amenities begin at 0:28 and transport at 1:07.',
  },
]
