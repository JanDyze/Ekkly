import { formatServiceDate, serviceRoles } from './lineupUtils'
import { namesAmong } from './rosterNames'

// The schedule as a message: what a planner types out by hand every month for
// the church's group chat, and gets wrong the week somebody swaps. Plain text,
// because Messenger, Viber and WhatsApp each treat bold their own way.

/**
 * The message for one Sunday or a month of them. A role with nobody on it is
 * left out, and so is a Sunday with nothing planned: this goes to everybody,
 * and a gap is for the planners to see, not to announce.
 *
 * @param heading  the first line, "Grace Fellowship: schedule for January 2027"
 */
export const scheduleText = ({ heading = '', sundays = [], roles = [], members = [] }) => {
  const services = sundays.map((sunday) => serviceRoles(sunday, roles, members))
  // Told apart among the people on these Sundays, not the whole roll: the
  // message has nobody else in it to confuse them with.
  const nameOf = namesAmong(services.flatMap((service) => service.flatMap(({ people }) => people.map((p) => p.member))))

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
