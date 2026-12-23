// Everything written under an agenda item is filed by the item's place in the
// list: its notes, its decision, the notes as they were first typed, and what
// was asked of its next write-up. Take an item out, and all four have to move
// up with the items below it, or the next item opens on the wrong notes.

const BY_ITEM = ['discussions', 'decisions', 'rawDiscussions', 'comments']

export const blankStructure = () => ({ agenda: [], discussions: {}, decisions: {}, actionItems: [] })

/**
 * The structure with a new agenda, each item keeping what was written under it.
 *
 * @param agenda  the items' titles, in their new order
 * @param from    where each of them was before, null for one just added
 */
export const withAgenda = (structure, agenda, from) => {
  const next = { ...blankStructure(), ...structure, agenda: [...agenda] }
  for (const key of BY_ITEM) {
    const before = structure?.[key]
    if (!before) continue
    const moved = {}
    // Kept as it is: 'overall', the whole meeting's comments, is not an item's.
    for (const [place, value] of Object.entries(before)) {
      if (!/^\d+$/.test(place)) moved[place] = value
    }
    from.forEach((old, index) => {
      if (old !== null && old !== undefined && before[old] !== undefined) moved[index] = before[old]
    })
    next[key] = moved
  }
  return next
}

/** The structure without one of its agenda items. */
export const withoutAgendaItem = (structure, index) => {
  const from = (structure?.agenda || []).map((_, i) => i).filter((i) => i !== index)
  return withAgenda(structure, from.map((i) => structure.agenda[i]), from)
}
