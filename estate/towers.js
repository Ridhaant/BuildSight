// Counts follow Lodha's published storey descriptions. Numbered references below
// follow each original document and do not constitute a lift or apartment schedule.
const project = 'https://www.lodhagroup.com/'
export const brochure =
  'https://doc.squareyards.com/ProjectKnowledge/Brochure_527996ee6f824460b0892adc41d1f450.pdf#page='
export const viewBrochure =
  'https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1751979735_brochure.pdf#page='
const city = 'https://autodcr.mcgm.gov.in/uploadedfiles/Proposal/CTY/'
const file = city + 'ADCR_26596_18/337%28NEW%294/'
const block = file + 'Drawing.pdf#page=1'
const oc = (id) => file + 'Certificates/OC/' + id + '_OC_signed.pdf'
const house = 'https://www.youtube.com/watch?v=IdTJl1jaCjY'
const villa = 'https://www.youtube.com/watch?v=-SbPAbbfdfY'
const hideaway = 'https://www.youtube.com/watch?v=iGA30b4hh9M'
const crestHome =
  'https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/'
const unit70 =
  'https://www.ifciltd.com/2025/Notice_Leasing_out_Property_Bara_hindu_Rao_and_World_One.pdf#page=3'
const sources = (id) => [
  { title: 'Lodha · Developer website', url: project },
  {
    title: 'Tower brochure · Plans',
    url: id === 'view' ? viewBrochure + 35 : brochure + (id === 'crest' ? 63 : 60),
  },
  {
    title: 'Pei Cobb Freed & Partners · Architecture',
    url: 'https://www.pcf-p.com/projects/the-world-towers/',
  },
  { title: 'The Skyscraper Center · Heights', url: 'https://www.skyscrapercenter.com/complex/731' },
  { title: 'Mumbai municipal block plan · PDF, 26 MB', url: block },
]

function plan(code, beds, page, info, side, view = false) {
  return {
    code,
    beds,
    page,
    name: code + ' · ' + beds + ' bed',
    url: (view ? viewBrochure : brochure) + page,
    info,
    side,
  }
}
function range(from, to, title, text, url) {
  return { from, to, title, text, url }
}

export const towers = [
  {
    id: 'one',
    name: 'World One',
    count: 78,
    height: 280,
    type: 'storeys',
    url: project,
    summary:
      'The tallest of the three towers changes shape as it rises. Wraparound terraces follow the curves of its lower wings, with Lodha Ciel above.',
    plans: [
      plan('W1', 3, 60, 'The foyer separates the dining area and kitchen from the bedroom gallery.', 'left'),
      plan('W2', 3, 60, 'The dining area sits at the bend in the outer terrace.', 'right'),
      plan('N1', 4, 61, 'The deck wraps around the western curve of the north wing.', 'left'),
      plan('N2', 4, 61, 'The main suite is at the opposite end from the living and dining spaces.', 'right'),
      plan('E1', 3, 62, 'The living area opens to a curved deck at the end of the east wing.', 'left'),
      plan('E2', 4, 62, 'A gallery serves four bedrooms with the kitchen beside the dining space.', 'right'),
    ],
    facts: [
      {
        title: 'Two tiers',
        text: 'The architects describe six residences per floor in the lower tier and two villas per floor in the upper tier.',
      },
      {
        title: 'Corner rooms',
        text: 'The cloverleaf wings place the living and dining areas at the corners. The terraces shade the glazing below.',
      },
      {
        title: 'Reading the plans',
        text: 'Lodha publishes furnished three- and four-bedroom examples. The municipal block plan labels this tower R-1 and numbers its upper floors 6–76.',
      },
    ],
    ranges: [
      range(
        6,
        43,
        'Lower tier · R-1',
        'Mumbai’s July 2017 certificate groups upper floors 6–43 with part of the ground floor.',
        city + 'ADCR_6787_16/337%28NEW%29/Certificates/OC/2088340_OC_signed.pdf',
      ),
      range(
        44,
        50,
        'Second tier · R-1',
        'The municipal record places the start of the second tier at floor 44. Its January 2019 certificate covers floors 44–70.',
        oc(2206173),
      ),
      range(
        51,
        51,
        'House of Contours',
        'On floor 51, Shimona Bhansali combined the kitchen, dining and living spaces in one Lodha Ciel home. See the home in Lodha’s film.',
        house,
      ),
      range(
        52,
        69,
        'Second tier · R-1',
        'The January 2019 municipal certificate covers floors 44–70 of this tier. The architects describe two villas per typical upper floor.',
        oc(2206173),
      ),
      range(
        70,
        70,
        'West wing · A four-bedroom villa',
        'IFCI’s 2025 description of a floor 70 home lists a study, a staff room and 4,729 sq ft of carpet area. See page 3.',
        unit70,
      ),
      range(
        71,
        71,
        'Upper tier · R-1',
        'Floor 71 appears in the September 2019 municipal certificate alongside floors 73–76 and part of floor 72.',
        oc(2230145),
      ),
      range(
        72,
        72,
        'A mixed floor · R-1',
        'The September 2019 record identifies a refuge area on part of floor 72. The February 2020 record covers a residential portion.',
        oc(2243133),
      ),
      range(
        73,
        75,
        'Upper tier · R-1',
        'The September 2019 certificate groups floors 73–76 together above the partial refuge level.',
        oc(2230145),
      ),
      range(
        76,
        76,
        'Lodha Ciel · Sky villa',
        'Banashree Gala’s independent film visits a sky villa on floor 76 of World One.',
        villa,
      ),
    ],
    sources: [
      ...sources('one'),

      { title: 'Lodha · House of Contours film', url: 'https://www.youtube.com/watch?v=IdTJl1jaCjY' },
      { title: 'IFCI · West wing, floor 70', url: unit70 },
      { title: 'Banashree Gala · Sky villa, floor 76', url: villa },
    ],
  },
  {
    id: 'view',
    name: 'World View',
    count: 79,
    height: 278,
    type: 'storeys',
    url: project,
    summary:
      'The central tower keeps its three curved wings from base to crown. Depending on orientation, views extend towards the Sea Link, the racecourse or the courtyard fountains.',
    plans: [
      plan('A1', 4, 35, 'Four-bedroom example on the south side of the A wing.', 'left', true),
      plan('A2', 3, 35, 'A curved deck wraps around the south-west end of this wing.', 'right', true),
      plan('B1', 4, 36, 'The deck follows the western curve of the B wing.', 'left', true),
      plan('B2', 3, 36, 'The kitchen and terrace occupy the north end of this wing.', 'right', true),
      plan('C1', 4, 37, 'The terrace faces east along the long arm of the C wing.', 'left', true),
      plan(
        'C2',
        3,
        37,
        'The kitchen sits beside the entrance and the deck wraps around the eastern tip.',
        'right',
        true,
      ),
    ],
    facts: [
      {
        title: 'Three wings',
        text: 'World View repeats the cloverleaf outline of World One’s lower tier. The small key on each plan marks the position of the residence.',
      },
      {
        title: 'Reading the plans',
        text: 'The brochure pairs A2, B2 and C2 as three-bedroom homes and A1, B1 and C1 as four-bedroom homes.',
      },
      {
        title: 'Municipal numbering',
        text: 'The city’s block plan identifies World View as R-4, with two basements, a ground floor, four podiums, a stilt level and upper floors 6–77.',
      },
    ],
    ranges: [
      range(
        6,
        41,
        'Residential floors · R-4',
        'The February 2020 municipal certificate covers residential floors 6–69 above the four podiums and stilt level.',
        oc(2243133),
      ),
      range(
        42,
        42,
        'Titan Hideaway',
        'Lodha’s film and photo essay follow a home on floor 42. LMC Architects paired a curved living room with a breakfast nook and a palette of blue, grey and timber.',
        hideaway,
      ),
      range(
        43,
        69,
        'Residential floors · R-4',
        'The February 2020 municipal certificate covers residential floors 6–69. A separate certificate covers floors 70–72.',
        oc(2243133),
      ),
      range(
        70,
        72,
        'Upper floors · R-4',
        'The March 2020 municipal certificate groups upper floors 70–72 together.',
        oc(2245198),
      ),
      range(
        73,
        73,
        'Upper floors · R-4',
        'The December 2020 certificate covers floors 73 and 76 together with a portion of floor 74.',
        oc(2253457),
      ),
      range(
        74,
        74,
        'Partial refuge area · R-4',
        'The October 2021 municipal document identifies part of floor 74 as a refuge area.',
        oc(2294230),
      ),
      range(
        75,
        75,
        'Upper floors · R-4',
        'Mumbai’s October 2021 record names floor 75. A further certificate in April 2022 refers to part of that floor.',
        oc(2326074),
      ),
      range(
        76,
        76,
        'Upper floors · R-4',
        'The December 2020 certificate covers floor 76 alongside floor 73 and part of floor 74.',
        oc(2253457),
      ),
      range(
        77,
        77,
        'Top of the municipal schedule',
        'The September 2020 certificate specifically identifies floor 77, the highest R-4 floor number on the city’s block plan.',
        oc(2252450),
      ),
    ],
    sources: [
      ...sources('view'),

      { title: 'Lodha · Titan Hideaway film', url: 'https://www.youtube.com/watch?v=iGA30b4hh9M' },
    ],
  },
  {
    id: 'crest',
    name: 'World Crest',
    count: 60,
    height: 225,
    type: 'habitable storeys',
    url: project,
    summary:
      'A single sweeping curve defines the shortest tower. Lodha places the first residential floor about 100 feet above ground, with sundecks extending from each room.',
    plans: [
      plan('E1', 3, 64, 'Levels 9–18. This east-side layout gains a bedroom in the higher tier.', 'left'),
      plan('E1', 4, 64, 'From level 19. Compare with the three-bedroom version on the same sheet.', 'right'),
      plan('E2', 4, 65, 'Levels 9–18. The middle home on the east curve has four bedrooms.', 'left'),
      plan('E2', 3, 65, 'From level 19. The higher tier shows a three-bedroom arrangement.', 'right'),
      plan(
        'E3',
        3,
        66,
        'A three-bedroom home at the lower end of the eastern curve in both typical plans.',
        'left',
      ),
      plan('W1', 4, 66, 'A four-bedroom residence on the west side in both typical plans.', 'right'),
      plan('W2', 3, 67, 'A three-bedroom residence on the inner curve in both typical plans.', 'left'),
    ],
    facts: [
      {
        title: 'One continuous curve',
        text: 'The architects describe a kidney-shaped floor plate, similar to the upper tier of World One.',
      },
      {
        title: 'Residential details',
        text: 'Lodha describes walk-in wardrobes, five-fixture bathrooms in the main suites and views towards the Eastern Seaboard or the racecourse and Arabian Sea.',
      },
      {
        title: 'Reading the plans',
        text: 'Crest’s brochure shows two typical arrangements. E1 and E2 change bedroom counts from level 19. Municipal records number the R-2 upper floors 6–58.',
      },
    ],
    ranges: [
      range(
        4,
        5,
        'Fitness centre · Podium levels',
        'The 2019 municipal record places a fitness centre at P4 and P5 within the R-2 footprint. These are podium labels, separate from the residential floor numbers.',
        oc(2206173),
      ),
      range(
        6,
        29,
        'Residential floors · R-2',
        'Sheet 1 of the municipal block plan places upper floors 6–58 above a stilt level and four podiums.',
        block,
      ),
      range(
        30,
        30,
        'A four-bedroom home',
        'Architectural Digest India photographed a World Crest apartment on floor 30. Asumi Rawat designed the 2,500 sq ft home around its curved walls.',
        crestHome,
      ),
      range(
        31,
        58,
        'Residential floors · R-2',
        'Sheet 1 of the municipal block plan gives 58 as the highest numbered upper floor of R-2. Lodha separately describes 60 habitable storeys.',
        block,
      ),
    ],
    sources: [
      ...sources('crest'),
      { title: 'Architectural Digest India · Floor 30', url: crestHome },
      { title: 'Mumbai municipal record · Fitness centre', url: oc(2206173) },
    ],
  },
]
