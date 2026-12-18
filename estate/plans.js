// Original schematic keys, with the brochure codes and page pairs.
// Each key compares plan examples. It never assigns a home to a level.
const edges = [
  ['E1', 'M84 31 C108 1 158 11 193 43 L155 93 Q141 83 126 78Z', 139, 49],
  ['E2', 'M193 43 Q246 82 247 146 L195 144 Q181 116 155 93Z', 204, 101],
  ['E3', 'M247 146 L249 185 Q249 228 200 235 L195 144Z', 222, 185],
  ['W1', 'M200 235 C153 235 145 203 148 177 L150 145 L195 144Z', 173, 185],
  ['W2', 'M150 145 Q137 125 104 113 Q53 91 84 31 L126 78 L155 93 L177 117Z', 111, 85],
]
const labels = {
  one: 'Typical lower wings',
  view: 'Typical three-wing layout',
  crest: 'Typical curved layout',
}
function shape(code, path, x, y, chosen, choices, angle = 0) {
  const unit = choices.find((p) => p.code === code)
  const active = unit === chosen
  return `<g class="lot ${active ? 'on' : ''}" role="button" aria-label="${unit.name}" aria-pressed="${active}" tabindex="0" data-action="plan:${unit.index}">
 <path d="${path}"/><text transform="translate(${x} ${y}) rotate(${-angle})">${code}</text></g>`
}
function outline(t, chosen, choices) {
  if (t.id === 'crest')
    return (
      edges.map(([code, d, x, y]) => shape(code, d, x, y, chosen, choices)).join('') +
      '<path class="core" d="M155 93 L195 144 L150 145 L177 117 Z"/>'
    )
  const wings =
    t.id === 'one'
      ? [
          ['W', 240],
          ['N', 0],
          ['E', 120],
        ]
      : [
          ['A', 210],
          ['B', -30],
          ['C', 90],
        ]
  return (
    wings
      .map(([wing, angle]) => {
        const right = t.id === 'one' ? '1' : '2',
          left = right === '1' ? '2' : '1'
        return `<g transform="translate(160 125) rotate(${angle})">
 ${shape(wing + right, 'M0 -19 L0 -112 C30 -112 40 -94 36 -61 L36 -21 L19 -11 Z', 18, -69, chosen, choices, angle)}
 ${shape(wing + left, 'M0 -19 L0 -112 C-30 -112 -40 -94 -36 -61 L-36 -21 L-19 -11 Z', -18, -69, chosen, choices, angle)}
 </g>`
      })
      .join('') + '<circle cx="160" cy="125" r="20" class="core"/>'
  )
}
export function planKey(t, level, index, preferred) {
  const crest = t.id === 'crest'
  const variants = t.plans.map((p, index) => ({ ...p, index }))
  const upper = crest && ([1, 3].includes(index) || (![0, 2].includes(index) && (preferred ?? level >= 19)))
  const choices = variants.filter((p) => !crest || !(upper ? [0, 2] : [1, 3]).includes(p.index))
  const selected = choices.find((p) => p.index === index) || choices[0]
  const toggle = (upper) =>
    '<button data-action="plan:' +
    ((selected.code === 'E2' ? 2 : 0) + (upper ? 1 : 0)) +
    '">' +
    (upper ? 'From 19' : '9–18') +
    '</button>'
  const hint =
    t.id === 'one'
      ? 'The upper villas have a different layout.'
      : t.id === 'view'
        ? 'Brochure drawings are labelled 8–71.'
        : 'E1 and E2 change bedroom counts from level 19.'
  return `<section class="wingKey" aria-label="Residence selector">
 <div class="keyTop"><b>${labels[t.id]}</b>${crest ? '<div class="tiers ' + (upper ? 'high' : '') + '">' + toggle(false) + toggle(true) + '</div>' : '<span>Tap a code</span>'}</div>
 <svg viewBox="0 0 320 245" aria-label="${t.name} wing diagram">
 <g class="rings"><circle cx="160" cy="125" r="108"/><circle cx="160" cy="125" r="67"/><path d="M20 125H300 M160 4V242"/></g>
 ${outline(t, selected, choices)}
 </svg>
 <div class="keyInfo" aria-live="polite">
 <h3>${selected.code} · ${selected.beds} bedrooms</h3>
 <p>${selected.info}</p>
 <a href="${selected.url}" target="_blank" rel="noopener noreferrer" class="solid">Open plan · PDF p. ${selected.page} <span aria-hidden="true">↗</span></a>
 <small>${selected.side === 'left' ? 'Left' : 'Right'} drawing</small></div></section>
 <p class="fine">Schematic wing key. ${hint} Examples only. Apartment numbers, availability and actual views are unverified.</p>`
}
