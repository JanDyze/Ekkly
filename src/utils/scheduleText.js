import { findRosterMember, formatServiceDate, serviceRoles } from './lineupUtils'
import { getDisplayName } from './memberUtils'

// The schedule as a message: what a planner types out by hand every month for
// the church's group chat, and gets wrong the week somebody swaps. Plain text,
// because Messenger, Viber and WhatsApp each treat bold their own way.

/**
 * What to call each person on these Sundays. The name they go by, as the
 * schedule has it, and only where two people on it would otherwise be the same
 * "Ana", a surname's first letter, or the whole of it if that is the same too.
 */
const namesOn = (services, members) => {
  const people = new Map()
  services.forEach((service) =>
    service.forEach(({ people: ids }) =>
      ids.forEach(({ id }) => {
        const member = findRosterMember(members, id)
        if (member) people.set(member, getDisplayName(member))
      })
    )
  )
  const lastName = (member) => String(member.lastName || '').trim()
  const initialled = (member, name) => (lastName(member) ? `${name} ${lastName(member)[0].toUpperCase()}.` : name)
  const count = (texts) => texts.reduce((counts, text) => counts.set(text, (counts.get(text) || 0) + 1), new Map())
  const names = count([...people.values()])
  const initials = count([...people].map(([member, name]) => initialled(member, name)))

  return (member) => {
    // Someone since taken off the roll has no name left to give.
    if (!member) return ''
    const name = people.get(member)
    if (names.get(name) === 1) return name
    const short = initialled(member, name)
    return initials.get(short) === 1 ? short : `${name} ${lastName(member)}`.trim()
  }
}

/**
 * The message for one Sunday or a month of them. A role with nobody on it is
 * left out, and so is a Sunday with nothing planned: this goes to everybody,
 * and a gap is for the planners to see, not to announce.
 *
 * @param heading  the first line, "Grace Fellowship: schedule for January 2027"
 */
export const scheduleText = ({ heading = '', sundays = [], roles = [], members = [] }) => {
  const services = sundays.map((sunday) => serviceRoles(sunday, roles, members))
  const nameOf = namesOn(services, members)

  const blocks = sundays
    .map((sunday, index) => {
      const lines = services[index]
        .map(({ role, people }) => ({ role, names: people.map((p) => nameOf(p.member)).filter(Boolean) }))
        .filter(({ names }) => names.length)
        .map(({ role, names }) => `${role.name}: ${names.join(', ')}`)
      if (sunday.theme) lines.unshift(`Theme: ${sunday.theme}`)
      return lines.length ? [formatServiceDate(sunday.date), ...lines].join('\n') : ''
    })
    .filter(Boolean)

  if (!blocks.length) return ''
  return [heading, ...blocks].filter(Boolean).join('\n\n')
}
