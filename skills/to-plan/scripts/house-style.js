// Puts shapes drawn by helpers.mermaid into the plan's house style.
// Prepend this file to the /exec snippet that draws the diagram, then call it with the new shapes' ids:
//
//   const before = new Set(editor.getCurrentPageShapeIds())
//   await helpers.mermaid(source, { blueprintRender: { position: { x, y } } })
//   await houseStyle([...editor.getCurrentPageShapeIds()].filter((id) => !before.has(id)))
//
// Colour the nodes in the mermaid source with classDef (start = blue, done = green, fail = orange,
// leave = grey); a node with no class becomes a violet step. Starts stay solid, every other card is semi.
async function houseStyle(ids) {
  const all = [...editor.getShapeAndDescendantIds(ids)]
  const updates = []
  for (const id of all) {
    const s = editor.getShape(id)
    if (s.type === 'geo') {
      const color = s.props.color === 'black' ? 'violet' : s.props.color
      const fill = color === 'blue' ? 'solid' : 'semi'
      updates.push({ id, type: 'geo', props: { font: 'sans', size: 's', labelColor: 'black', dash: 'draw', color, fill } })
    } else if (s.type === 'arrow') {
      updates.push({ id, type: 'arrow', props: { font: 'sans', size: 's', color: 'black' } })
    } else if (s.type === 'text') {
      updates.push({ id, type: 'text', props: { font: 'sans', color: 'black' } })
    }
  }
  editor.updateShapes(updates)
  return updates.length
}
