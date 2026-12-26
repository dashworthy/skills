// Checks every page of a plan canvas against the template's house style.
// Run it with tldraw-offline's /exec: node tq.mjs POST /api/doc/<id>/exec "$(cat page-check.js)"
// Returns one entry per page: placeholders still on it, shapes off the house style, and the canvas lints.
const CARD_COLOURS = ['blue', 'grey', 'green', 'orange', 'violet', 'light-blue', 'light-green', 'yellow', 'red']
const TEXT_COLOURS = ['black', 'grey']
const label = (s) => (s.props.richText ? helpers.richTextToPlainText(s.props.richText) : s.props.text || s.props.name || '')
const offStyle = (s) => {
  const p = s.props, why = []
  if (s.type === 'geo') {
    if (p.font !== 'sans') why.push(`font ${p.font}, not sans`)
    if (!['s', 'm'].includes(p.size)) why.push(`size ${p.size}, not s`)
    if (p.labelColor !== 'black') why.push(`label colour ${p.labelColor}, not black`)
    if (!CARD_COLOURS.includes(p.color)) why.push(`colour ${p.color}, not in the key`)
    if (!['semi', 'solid', 'none'].includes(p.fill)) why.push(`fill ${p.fill}`)
    if (p.fill === 'none' && p.dash !== 'dashed') why.push('no fill but not dashed (only existing, unchanged things are dashed with no fill)')
    if (!['draw', 'dashed'].includes(p.dash)) why.push(`dash ${p.dash}`)
  } else if (s.type === 'text') {
    if (p.font !== 'sans') why.push(`font ${p.font}, not sans`)
    if (!TEXT_COLOURS.includes(p.color)) why.push(`colour ${p.color}, not black or grey`)
  } else if (s.type === 'arrow') {
    if (p.font !== 'sans') why.push(`font ${p.font}, not sans`)
    if (p.color !== 'black') why.push(`colour ${p.color}, not black`)
  } else if (s.type === 'note' || s.type === 'draw' || s.type === 'line' || s.type === 'highlight') {
    why.push(`a ${s.type} shape: use a geo card from the template instead`)
  }
  return why
}
const report = []
const startPage = editor.getCurrentPageId()
for (const page of editor.getPages()) {
  const shapes = [...editor.getPageShapeIds(page.id)].map((id) => editor.getShape(id))
  const placeholders = shapes.filter((s) => /[‹›]/.test(label(s))).map((s) => ({ id: s.id, text: label(s).slice(0, 60) }))
  const off = shapes.map((s) => ({ id: s.id, type: s.type, why: offStyle(s), text: label(s).slice(0, 40) })).filter((x) => x.why.length)
  editor.setCurrentPage(page.id)
  const ids = new Set(shapes.map((s) => s.id.replace(/^shape:/, '')))
  const pageLints = ((await helpers.getLints()).lints || [])
    .filter((l) => (l.shapeIds || []).some((id) => ids.has(String(id).replace(/^shape:/, ''))))
    .map((l) => ({ type: l.type, message: l.message }))
  report.push({
    page: page.name,
    ok: placeholders.length === 0 && off.length === 0 && pageLints.length === 0,
    placeholders: placeholders.length,
    placeholderSamples: placeholders.slice(0, 5),
    offStyle: off,
    lints: pageLints,
  })
}
editor.setCurrentPage(startPage)
return report
