import { db } from './firebase'
import { collection, doc, onSnapshot, setDoc, Timestamp } from './firestore'

// The Sundays each person has said they cannot serve: one document a person,
// under their record's id, so two people marking theirs never meet.
//
// Dates and nothing else. Everyone in the church can read it, and why somebody
// is away is theirs to tell, so there is nowhere to write a reason.
const AWAY_COLLECTION = 'awayDates'

const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(String(value))

/** Everyone's away dates, by member document id: `{ [id]: ['2027-01-03'] }`. */
export const subscribeToAwayDates = (callback) =>
  onSnapshot(
    collection(db, AWAY_COLLECTION),
    (snapshot) => {
      const byMember = {}
      snapshot.docs.forEach((d) => {
        const dates = d.data()?.dates
        byMember[d.id] = Array.isArray(dates) ? dates.filter(isDate) : []
      })
      callback(byMember)
    },
    (error) => {
      console.error('Error subscribing to away dates:', error)
      callback({})
    }
  )

export const saveAwayDates = (memberId, dates) =>
  setDoc(doc(db, AWAY_COLLECTION, String(memberId)), {
    dates: [...new Set(dates.filter(isDate))].sort(),
    updatedAt: Timestamp.now(),
  })
