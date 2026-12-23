// The sums and shapes a church relies on and nobody would notice going wrong.
// `npm test`. No database and no network: only functions that take what they
// are given and hand something back.
import test from 'node:test'
import assert from 'node:assert/strict'
import { load } from './load.mjs'

const { withAgenda, withoutAgendaItem } = await load('/src/utils/minuteStructure.js')
const { runningBalances, statementFor } = await load('/src/utils/ledgerUtils.js')
const { decodeCsv, parseBirthday } = await load('/src/utils/memberImport.js')
const { collectOccurrences } = await load('/lib/occurrences.js')
const { calendarYears } = await load('/src/utils/calendarYears.js')
const { scheduleText } = await load('/src/utils/scheduleText.js')
const { attendanceYear, sheetNames, yearsCounted } = await load('/src/utils/attendanceYear.js')
const { birthdaysInMonth, birthdayText } = await load('/src/utils/birthdayMonth.js')
const { namesAmong } = await load('/src/utils/rosterNames.js')
const { quietSince } = await load('/src/utils/quietPeople.js')
const { mergeTeamEdit } = await load('/src/data/scheduleTeams.js')

test('taking out an agenda item moves everything under the ones below it', () => {
  const minute = {
    agenda: ['Budget', 'Roof', 'Camp'],
    discussions: { 0: 'b', 1: 'r', 2: 'c' },
    decisions: { 2: 'go' },
    rawDiscussions: { 2: 'raw c' },
    comments: { overall: ['x'], 1: ['y'], 2: ['z'] },
    actionItems: [{ text: 'call' }],
  }
  const next = withoutAgendaItem(minute, 1)
  assert.deepEqual(next.agenda, ['Budget', 'Camp'])
  assert.deepEqual(next.discussions, { 0: 'b', 1: 'c' })
  assert.deepEqual(next.decisions, { 1: 'go' })
  assert.deepEqual(next.rawDiscussions, { 1: 'raw c' })
  assert.deepEqual(next.comments, { overall: ['x'], 1: ['z'] })
  assert.deepEqual(next.actionItems, [{ text: 'call' }])
})

test('an agenda item just added starts with nothing under it', () => {
  const next = withAgenda({ agenda: ['A', 'B'], discussions: { 0: 'a', 1: 'b' } }, ['B', 'New', 'A'], [1, null, 0])
  assert.deepEqual(next.discussions, { 0: 'b', 2: 'a' })
})

const opening = { asOf: '2026-03-10', cash: 100000, bank: 0 }
const entries = [
  { date: '2026-03-05', direction: 'in', amount: 5000, account: 'cash', createdAt: '1' },
  { date: '2026-03-12', direction: 'in', amount: 20000, account: 'cash', createdAt: '2' },
  { date: '2026-03-15', direction: 'transfer', amount: 30000, account: 'cash', toAccount: 'bank', createdAt: '3' },
  { date: '2026-03-20', direction: 'out', amount: 7000, account: 'bank', createdAt: '4' },
]

test('the book ends where the statement closes, with an entry from before the opening balance', () => {
  const book = runningBalances(entries, opening, '2026-03')
  const statement = statementFor(entries, '2026-03', opening)
  assert.equal(book.at(-1).balance, 113000)
  assert.equal(statement.closing.total, 113000)
  assert.equal(statement.closing.bank, 23000)
  assert.equal(statement.net, 18000)
  assert.equal(statement.beforeOpening, 5000)
  assert.equal(statementFor(entries.slice(1), '2026-03', opening).beforeOpening, null)
})

test('a CSV keeps its accents however it was saved', () => {
  assert.equal(decodeCsv(new TextEncoder().encode('Niño')), 'Niño')
  assert.equal(decodeCsv(Uint8Array.from([0x4e, 0x69, 0xf1, 0x6f])), 'Niño')
})

test('birthdays are read however they are written', () => {
  for (const written of ['1985-10-09', '10/9/1985', 'Oct 9, 1985', '9 October 1985']) {
    assert.equal(parseBirthday(written), '1985-10-09')
  }
  assert.equal(parseBirthday('October 9'), '0000-10-09')
  assert.equal(parseBirthday('soon'), '')
})

test('a calendar entry edited for one day replaces the generated one', () => {
  const schedules = [{ id: 's', title: 'Sunday Service', weekday: 0, time: '09:00' }]
  const events = [{ id: 'e', title: 'Moved', date: '2026-12-27', overrideOf: 'recurring-s-2026-12-27' }]
  const found = collectOccurrences({ schedules, events }, '2026-12-20', '2027-01-03')
  assert.deepEqual(found.map((o) => [o.date, o.title]), [
    ['2026-12-20', 'Sunday Service'],
    ['2026-12-27', 'Moved'],
    ['2027-01-03', 'Sunday Service'],
  ])
})

test('a 29 February birthday is kept on 1 March, and one with no year has no age', () => {
  const members = [{ id: 'm', firstName: 'Leah', dateOfBirth: '0000-02-29' }]
  const [plain] = collectOccurrences({ members }, '2027-02-20', '2027-03-05')
  assert.equal(plain.date, '2027-03-01')
  assert.ok(!/turns/.test(plain.description))
  assert.equal(collectOccurrences({ members }, '2028-02-20', '2028-03-05')[0].date, '2028-02-29')
})

test('the calendar reaches into the next year', () => {
  assert.deepEqual(calendarYears(new Date(2026, 11, 24)), [2025, 2026, 2027])
})

const roles = [
  { id: 'preacher', name: 'Preacher', team: 'preaching' },
  { id: 'ushers', name: 'Ushers', team: 'ushers' },
]
const members = [
  { id: 1, firestoreId: 'a', firstName: 'Ana', lastName: 'Cruz' },
  { id: 2, firestoreId: 'b', firstName: 'Ana', lastName: 'Reyes' },
  { id: 3, firestoreId: 'c', firstName: 'Benjamin', lastName: 'Lim', nickname: 'Ben' },
]

test('the schedule as a message names people apart and says nothing of the gaps', () => {
  const text = scheduleText({
    heading: 'Grace: schedule for January 2027',
    sundays: [
      { date: '2027-01-03', theme: 'Hope', assignments: { preacher: ['3'], ushers: ['1', 'b', 'gone'] } },
      { date: '2027-01-10', assignments: {} },
      { date: '2027-01-17', assignments: { ushers: ['3'] } },
    ],
    roles,
    members,
  })
  assert.equal(
    text,
    'Grace: schedule for January 2027\n\nSunday, January 3\nTheme: Hope\nPreacher: Ben\nUshers: Ana C., Ana R.\n\nSunday, January 17\nUshers: Ben'
  )
  assert.equal(scheduleText({ heading: 'x', sundays: [{ date: '2027-01-03' }], roles, members }), '')

  // The same first name and the same initial: only the surname tells them apart.
  const alike = [members[0], { ...members[1], lastName: 'Castro' }]
  const sunday = { date: '2027-01-03', assignments: { ushers: ['1', '2'] } }
  assert.match(scheduleText({ sundays: [sunday], roles, members: alike }), /Ushers: Ana Cruz, Ana Castro$/)
})

test('two people of one name are told apart, and nobody else is touched', () => {
  const roll = [
    { id: 1, firstName: 'Jayson', lastName: 'Cruz' },
    { id: 2, firstName: 'Jay', nickname: 'jayson', lastName: 'Reyes' },
    { id: 3, firstName: 'Mar', lastName: 'Lopez' },
  ]
  const nameOf = namesAmong([...roll, roll[2]])
  assert.deepEqual(roll.map(nameOf), ['Jayson C.', 'jayson R.', 'Mar'])
  assert.equal(nameOf({ id: 9, firstName: 'Visitor' }), 'Visitor')
})

test('one team saving leaves the others as they are', () => {
  const live = { date: '2027-01-03', theme: 'New theme', assignments: { preacher: ['3'], ushers: ['1'] } }
  const stale = { date: '2027-01-03', theme: 'Old theme', assignments: { ushers: ['2'] } }
  assert.deepEqual(mergeTeamEdit(live, stale, 'ushers', roles), {
    date: '2027-01-03',
    theme: 'New theme',
    assignments: { preacher: ['3'], ushers: ['2'] },
  })
})

test('a year of attendance counts a person once, whichever id a record holds', () => {
  const row = (date, attendees) => ({ date, eventTitle: 'Sunday Service', attendees, totalAttendees: attendees.length })
  const recorded = [row('2026-01-04', ['1', 3]), row('2026-01-11', ['a']), row('2026-02-01', ['a', '1']), row('2025-12-28', ['1'])]
  const { gatherings, people, series } = attendanceYear(recorded, members, '2026')
  assert.equal(gatherings.length, 3)
  assert.deepEqual(people.map((p) => [p.name, p.times, p.last]), [
    ['Ana Cruz', 3, '2026-02-01'],
    ['Ana Reyes', 0, ''],
    ['Benjamin Lim', 1, '2026-01-04'],
  ])
  assert.deepEqual(series[0].dates, ['2026-01-04', '2026-01-11', '2026-02-01'])
  assert.deepEqual(series[0].people.map((p) => p.came), [[true, true, true], [true, false, false]])
  assert.deepEqual(yearsCounted(recorded), [{ year: '2026', gatherings: 3 }, { year: '2025', gatherings: 1 }])
})

test('a month of birthdays is this year’s, or next year’s once the month has gone', () => {
  const born = (firstName, dateOfBirth) => ({ firstName, lastName: 'Cruz', dateOfBirth })
  const roll = [born('Ana', '1990-12-28'), born('Ben', '2000-12-01'), born('Cy', '0000-03-05'), born('Di', '')]
  const today = new Date(2026, 11, 24)
  assert.deepEqual(birthdaysInMonth(roll, 12, today).map((r) => [r.member.firstName, r.days, r.turning]), [['Ben', -23, 26], ['Ana', 4, 36]])
  const march = birthdaysInMonth(roll, 3, today)
  assert.deepEqual(march.map((r) => [r.days, r.turning]), [[71, null]])
  assert.equal(birthdayText('March', march), 'March\n\nMar 5: Cy Cruz')
  assert.equal(birthdayText('June', []), '')
})

test('nobody is gone quiet for weeks nobody counted', () => {
  const worship = (date, attendees) => ({ date, attendees, eventType: 'worship', eventTitle: 'Sunday service' })
  const before = [worship('2026-08-02', ['a', 'b']), worship('2026-08-09', ['a', 'b'])]
  // No counting since: nobody is missing. Nor does a council meeting say so.
  assert.deepEqual(quietSince(before, '2026-10-01'), [])
  const council = ['2026-09-01', '2026-09-08'].map((date) => ({ date, attendees: ['c'], eventType: 'meeting' }))
  assert.deepEqual(quietSince([...before, ...council], '2026-10-01'), [])
  // Counted twice without b, who comes to worship.
  const after = [worship('2026-10-04', ['a']), worship('2026-10-11', ['a']), { ...worship('2026-10-18', []), totalAttendees: 40 }]
  assert.deepEqual(quietSince([...before, ...after], '2026-10-01'), [{ id: 'b', date: '2026-08-09', missed: 2 }])
})

test('sheet names are ones a spreadsheet accepts', () => {
  const long = 'Young people and their families fellowship'
  const names = sheetNames(['Prayer: Wed/Fri', 'People', long, long.toUpperCase()], ['People'])
  assert.equal(names[0], 'Prayer Wed Fri')
  assert.equal(names[1], 'People 2')
  assert.equal(new Set(names.map((n) => n.toLowerCase())).size, 4)
  assert.ok(names.every((n) => n.length <= 31))
})
