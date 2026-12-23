import { getDisplayName } from './memberUtils'
import { memberKey } from './sgUtils'

/**
 * What to call each of these people: the name they go by, and only where two
 * of them would otherwise be the same "Ana", a surname's first letter as
 * well, or the whole surname if that is the same too. A schedule that says
 * "Jayson" twice has both of them wondering which Sunday is theirs.
 */
export const namesAmong = (people = []) => {
  const lastName = (member) => String(member?.lastName || '').trim()
  const initialled = (member) => {
    const name = getDisplayName(member)
    return lastName(member) ? `${name} ${lastName(member)[0].toUpperCase()}.` : name
  }
  const count = (texts) =>
    texts.reduce((counts, text) => counts.set(text.toLowerCase(), (counts.get(text.toLowerCase()) || 0) + 1), new Map())
  // Once each, however many times they are on it.
  const each = [...new Map(people.filter(Boolean).map((member) => [memberKey(member), member])).values()]
  const names = count(each.map(getDisplayName))
  const initials = count(each.map(initialled))

  return (member) => {
    if (!member) return ''
    const name = getDisplayName(member)
    if ((names.get(name.toLowerCase()) || 0) <= 1) return name
    const short = initialled(member)
    return initials.get(short.toLowerCase()) === 1 ? short : `${name} ${lastName(member)}`.trim()
  }
}

// Worked out once for a roll, not once for every name on a page.
const byRoll = new WeakMap()

/** What a schedule calls somebody, told apart from everyone else on the roll. */
export const nameOnRoll = (member, members) => {
  if (!Array.isArray(members)) return getDisplayName(member)
  if (!byRoll.has(members)) byRoll.set(members, namesAmong(members))
  return byRoll.get(members)(member)
}
