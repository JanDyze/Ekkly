import { memberKey } from './sgUtils'

// A year of attendance, laid out for a spreadsheet: every gathering counted,
// how often each person came, and for each gathering that repeats, who was at
// which one. Only the shape; attendanceExport.js draws the workbook.

/** A gathering held this many times in the year gets a sheet of its own. */
const MIN_FOR_SHEET = 3

const fullName = (member) => [member?.firstName, member?.lastName].map((part) => String(part || '').trim()).filter(Boolean).join(' ')

/** The years with something counted, newest first, and how many gatherings. */
export const yearsCounted = (recorded = []) => {
  const counts = new Map()
  recorded.forEach((row) => {
    const year = String(row.date || '').slice(0, 4)
    if (year) counts.set(year, (counts.get(year) || 0) + 1)
  })
  return [...counts].map(([year, gatherings]) => ({ year, gatherings })).sort((a, b) => b.year.localeCompare(a.year))
}

/**
 * @param recorded  gatherings that were counted (useAttendanceStats' `recorded`)
 * @param members   the roll
 */
export const attendanceYear = (recorded = [], members = [], year) => {
  const rows = recorded
    .filter((row) => String(row.date || '').startsWith(`${year}-`))
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time || '').localeCompare(String(b.time || '')))

  // A record may hold a roll number or a document id for the same person.
  const byAnyId = new Map()
  members.forEach((member) => {
    if (member.firestoreId) byAnyId.set(String(member.firestoreId), member)
    byAnyId.set(memberKey(member), member)
  })

  const gatherings = rows.map((row) => {
    const ids = (row.attendees || []).map(String)
    const present = new Set(ids.map((id) => byAnyId.get(id)).filter(Boolean))
    return {
      date: row.date,
      title: String(row.eventTitle || '').trim() || 'Untitled',
      count: row.totalAttendees ?? ids.length,
      headCount: row.headCount || 0,
      expected: row.expectedAttendees || 0,
      present,
    }
  })

  // Everyone on the roll, those who never came included: a list of absences is
  // half of what somebody opens this for.
  const roll = members
    .map((member) => ({ member, name: fullName(member) }))
    .sort((a, b) => a.name.localeCompare(b.name))

  const people = roll.map(({ member, name }) => {
    const months = Array(12).fill(0)
    let last = ''
    gatherings.forEach((g) => {
      if (!g.present.has(member)) return
      months[Number(g.date.slice(5, 7)) - 1] += 1
      last = g.date
    })
    return { name, months, times: months.reduce((sum, n) => sum + n, 0), last }
  })

  const groups = new Map()
  gatherings.forEach((g) => {
    // A count with no names on it has nobody to put in a column.
    if (!g.present.size) return
    const key = g.title.toLowerCase()
    if (!groups.has(key)) groups.set(key, { title: g.title, held: [] })
    groups.get(key).held.push(g)
  })
  const series = [...groups.values()]
    .filter((group) => group.held.length >= MIN_FOR_SHEET)
    .sort((a, b) => b.held.length - a.held.length)
    .map(({ title, held }) => ({
      title,
      dates: held.map((g) => g.date),
      people: roll
        .map(({ member, name }) => ({ name, came: held.map((g) => g.present.has(member)) }))
        .filter((person) => person.came.some(Boolean)),
    }))

  return { gatherings, people, series }
}

/**
 * Names a spreadsheet will accept for its sheets: 31 characters, none of the
 * ones Excel refuses, and no two alike.
 */
export const sheetNames = (titles, taken = []) => {
  const used = new Set(taken.map((name) => name.toLowerCase()))
  return titles.map((title) => {
    const clean = title.replace(/[[\]:*?/\\]/g, ' ').replace(/^'+|'+$/g, '').replace(/\s+/g, ' ').trim() || 'Gathering'
    let name = clean.slice(0, 31).trim()
    for (let n = 2; used.has(name.toLowerCase()); n += 1) {
      name = `${clean.slice(0, 31 - String(n).length - 1).trim()} ${n}`
    }
    used.add(name.toLowerCase())
    return name
  })
}
