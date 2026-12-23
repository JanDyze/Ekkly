import { onMounted, onUnmounted, ref } from 'vue'
import { saveAwayDates, subscribeToAwayDates } from '../api/awayDatesService'
import { todayIso } from '../utils/lineupUtils'

// Shared across callers, like useTasks: who has said they are away, and when.
const away = ref({})
const loading = ref(true)
let stop = null
let subscribers = 0

export function useAwayDates() {
  onMounted(() => {
    subscribers += 1
    if (stop) return
    stop = subscribeToAwayDates((data) => {
      away.value = data
      loading.value = false
    })
  })

  onUnmounted(() => {
    subscribers -= 1
    if (subscribers <= 0 && stop) {
      stop()
      stop = null
      subscribers = 0
    }
  })

  const datesOf = (member) => away.value[String(member?.firestoreId)] || []
  const isAway = (member, date) => Boolean(member && date) && datesOf(member).includes(date)

  /** Marks one date, or takes the mark off. Dates gone by are let go of. */
  const toggleAway = (member, date) => {
    const today = todayIso()
    const kept = datesOf(member).filter((d) => d >= today && d !== date)
    return saveAwayDates(member.firestoreId, isAway(member, date) ? kept : [...kept, date])
  }

  return { loading, isAway, toggleAway }
}
