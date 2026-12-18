// Join on printed level numbers only. A site-plan range describes the tower,
// while a typical plan illustrates the brochure's layouts. Neither identifies
// a particular apartment, its current condition or its availability.
const site = 'https://autodcr.mcgm.gov.in/uploadedfiles/Proposal/CTY/ADCR_26596_18/337%28NEW%294/Drawing.pdf'
const worldView = 'https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1751979735_brochure.pdf'
const towers = 'https://doc.squareyards.com/ProjectKnowledge/Brochure_527996ee6f824460b0892adc41d1f450.pdf'
const range = (first, last) => Array.from({ length: last - first + 1 }, (_, index) => first + index)

// The table on municipal sheet 1 flags exceptions inside the brochure ranges.
// Leave these levels with the site plan only. The typical plate may differ.
const typicalView = range(8, 71).filter(
  (level) => ![14, 20, 22, 29, 36, 40, 41, 45, 52, 59, 61, 67].includes(level),
)
const typicalCrest = range(9, 58).filter((level) => ![13, 20, 27, 34, 41, 48, 55].includes(level))
const viewPlans = ['A', 'B', 'C'].map((wing, index) => ({
  tower: 'view',
  levels: typicalView,
  title: `World View · ${wing}1 and ${wing}2`,
  info: `The brochure labels floors 8–71. Compare the four-bedroom ${wing}1 with the three-bedroom ${wing}2 on PDF page ${35 + index}.`,
  url: worldView + '#page=' + (35 + index),
}))

// The second plate says “19th Floor Onwards”. End the index at the last
// numbered level on municipal sheet 1, distinct from the marketed storey count.
const crestPlans = [
  {
    tower: 'crest',
    levels: typicalCrest.filter((level) => level < 19),
    title: 'World Crest · floors 9–18',
    info: 'The left plate on PDF page 63 shows five layouts. E1, E3 and W2 have three bedrooms. E2 and W1 have four.',
    url: towers + '#page=63',
  },
  {
    tower: 'crest',
    levels: typicalCrest.filter((level) => level >= 19),
    title: 'World Crest · from floor 19',
    info: 'The right plate on PDF page 63 changes two layouts. E1 gains a fourth bedroom and E2 becomes a three-bedroom home.',
    url: towers + '#page=63',
  },
  {
    tower: 'crest',
    levels: typicalCrest,
    title: 'E1 · layout comparison',
    info: 'PDF page 64 pairs the three-bedroom plan for floors 9–18 with the four-bedroom version from floor 19.',
    url: towers + '#page=64',
  },
  {
    tower: 'crest',
    levels: typicalCrest,
    title: 'E2 · layout comparison',
    info: 'PDF page 65 pairs the four-bedroom plan for floors 9–18 with the three-bedroom version from floor 19.',
    url: towers + '#page=65',
  },
]

const sitePlans = [
  ['one', 'R-1', 76],
  ['crest', 'R-2', 58],
  ['view', 'R-4', 77],
].map(([tower, code, top]) => ({
  tower,
  levels: range(6, top),
  title: `Municipal site plan · ${code}`,
  info: `Sheet 1 labels ${code} with floors 6–${top} above the podium and stilt. These are drawing numbers. The developer counts storeys separately.`,
  url: site + '#page=1',
}))

export const drawings = [...viewPlans, ...crestPlans, ...sitePlans]
