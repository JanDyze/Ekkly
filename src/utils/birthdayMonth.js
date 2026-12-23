import { birthdayParts, getFullName } from './memberUtils'

const DAY = 86400000

/**
 * Everyone whose birthday is in a month (1 to 12), by day: this year's, or
 * next year's for a month already gone, since it is the one still to be
 * planned. `days` is how far off it is, below nought once it has passed.
 */
export const birthdaysInMonth = (members = [], month, today = new Date()) => {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const year = start.getFullYear() + (month < start.getMonth() + 1 ? 1 : 0)
  return members
    .map((member) => ({ member, parts: birthdayParts(member.dateOfBirth) }))
    .filter(({ parts }) => parts?.month === month)
    .map(({ member, parts }) => ({
      member,
      day: parts.day,
      // Rounded, because a day is not always 24 hours where clocks change.
      days: Math.round((new Date(year, month - 1, parts.day) - start) / DAY),
      turning: parts.year ? year - parts.year : null,
    }))
    .sort((a, b) => a.day - b.day || getFullName(a.member).localeCompare(getFullName(b.member)))
}

/**
 * The celebrants as a message for the group chat. Names and days, never ages:
 * it goes to everybody, and not everybody wants theirs read out.
 */
export const birthdayText = (heading, rows = []) => {
  if (!rows.length) return ''
  const lines = rows.map(({ member }) => {
    const { month, day } = birthdayParts(member.dateOfBirth)
    const when = new Date(2000, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    return `${when}: ${getFullName(member)}`
  })
  return [heading, lines.join('\n')].join('\n\n')
}
