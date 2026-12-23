// Who has stopped coming, told only from gatherings somebody counted.
//
// It used to be anyone not marked present in three weeks, which is the same
// thing only in a church that counts every week. One that stopped counting in
// August was told by October that most of its people had gone, when all that
// had gone was the counting.

/** Unseen for this long, having come before, is worth somebody's attention. */
export const QUIET_DAYS = 21

/** And this many counted gatherings gone by without them. */
export const QUIET_MISSED = 2

const nameOf = (row) => String(row.eventTitle || '').trim().toLowerCase()
// The kind of gathering: a worship service whatever it was called that week.
const kindOf = (row) => String(row.eventType || '').trim().toLowerCase() || nameOf(row)

/**
 * @param recorded  gatherings that were counted, each { date, attendees, eventType, eventTitle }
 * @param cutoff    'YYYY-MM-DD': last seen on or after this is not quiet
 * @param personKey one key per person, whichever id a record held
 * @returns [{ id, date, missed }], longest away first. `missed` is how many
 *          counted gatherings of a kind they used to come to went by since.
 */
export const quietSince = (recorded = [], cutoff, personKey = String) => {
  const people = new Map()
  recorded.forEach((row) => {
    new Set((row.attendees || []).map(personKey)).forEach((id) => {
      const person = people.get(id) || { date: '', kinds: new Set() }
      person.kinds.add(kindOf(row))
      if (String(row.date) > person.date) person.date = String(row.date)
      people.set(id, person)
    })
  })

  // A head count with no names says how many came and not who, so it is no
  // evidence that somebody did not.
  const named = recorded.filter((row) => row.attendees?.length)
  return [...people]
    .filter(([, person]) => person.date < cutoff)
    .map(([id, person]) => ({
      id,
      date: person.date,
      missed: named.filter((row) => String(row.date) > person.date && person.kinds.has(kindOf(row))).length,
    }))
    .filter((person) => person.missed >= QUIET_MISSED)
    .sort((a, b) => a.date.localeCompare(b.date))
}
