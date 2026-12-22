// The publications identify individual homes, not brochure unit codes.
// These pairings are design choices for the tour, across all matching plans.
const studies = {
  view: {
    plan: 'A1',
    style: 'titan',
    name: 'Titan Hideaway',
    level: 42,
    credit: 'LMC Architects',
    story:
      'https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design',
    film: 'https://www.youtube.com/watch?v=iGA30b4hh9M',
    palette: ['#e3c4a7', '#795440', '#faf9f6', '#8ea4ba', '#435d7b', '#c4a273', '#faf8f5', '#d5d4d2'],
    velvet: '#708ba7',
  },
  crest: {
    plan: 'E1',
    style: 'rawat',
    name: 'World Crest',
    level: 30,
    credit: 'Asumi Rawat',
    story: 'https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/',
    palette: ['#f0d6ae', '#845a40', '#fffcf4', '#adcad8', '#305071', '#d5ae6f', '#fffdf9', '#eeeae4'],
    velvet: '#206065',
  },
  one: {
    plan: 'N1',
    style: 'contours',
    name: 'House of Contours',
    level: 51,
    credit: 'Shimona Bhansali',
    story:
      'https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel',
    film: 'https://www.youtube.com/watch?v=IdTJl1jaCjY',
    palette: ['#e6c2a0', '#815342', '#fff1d8', '#8b9071', '#b76642', '#bc9362', '#fff5e9', '#f3dfc8'],
    velvet: '#c98062',
  },
}

export function interior(tower, plan) {
  const study = studies[tower]
  return study?.plan === plan?.code && plan?.beds === 4 ? study : null
}
