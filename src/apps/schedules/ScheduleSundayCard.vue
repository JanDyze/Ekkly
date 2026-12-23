<script setup>
import { computed } from 'vue'
import ListRow from '../../components/appframe/ListRow.vue'
import DateTile from '../../components/appframe/DateTile.vue'
import { isSundayPlanned } from '../../composables/useLineups'
import { findRosterMember } from '../../utils/lineupUtils'
import { SONG_LEADER_ROLE, assignmentsOf, peopleOnService } from '../../data/scheduleRoles'
import { nameOnRoll } from '../../utils/rosterNames'
import { useAwayDates } from '../../composables/useAwayDates'

// One Sunday on the Calendar, as one row of the month's list (ListGroup): the
// date, then one strong line — the theme, or who leads — and one quiet line —
// who leads, how many serve, how many songs. For whoever plans, what still
// needs someone is at the end of the row. Everything else is a tap away on the Sunday's own screen.
//
// A Sunday nobody has planned says so, in amber for whoever plans, and opens
// straight into planning it. In search results, which span months, the quiet
// line is what matched instead.

const props = defineProps({
  sunday: { type: Object, required: true },
  members: { type: Array, default: () => [] },
  roles: { type: Array, default: () => [] },
  // The roles the person looking holds on it.
  myRoles: { type: Array, default: () => [] },
  canPlan: { type: Boolean, default: false },
  past: { type: Boolean, default: false },
  // In search results: what matched, already worded.
  matches: { type: Array, default: null },
})

const planned = computed(() => isSundayPlanned(props.sunday))
const assignments = computed(() => assignmentsOf(props.sunday))
const people = computed(() => peopleOnService(props.sunday).map((id) => findRosterMember(props.members, id)).filter(Boolean))
const crew = computed(() => people.value.length)

const leader = computed(() => {
  const member = findRosterMember(props.members, assignments.value[SONG_LEADER_ROLE]?.[0])
  return member ? nameOnRoll(member, props.members) : ''
})

const empty = computed(() =>
  props.canPlan && !props.past ? props.roles.filter((role) => !(assignments.value[role.id] || []).length) : []
)

// What still needs someone, at the end of the row in amber, where a long line
// cannot cut it off: roles with nobody on them, and people who have said
// since that they are away.
const { isAway } = useAwayDates()
const needs = computed(() => {
  if (!props.canPlan || props.past || !planned.value) return ''
  const away = people.value.filter((member) => isAway(member, props.sunday.date)).length
  return [empty.value.length ? `${empty.value.length} open` : '', away ? `${away} away` : ''].filter(Boolean).join(', ')
})

const title = computed(() => {
  if (!planned.value) return 'Not planned yet'
  return props.sunday.theme || (leader.value ? `${leader.value} leading` : `${crew.value} serving`)
})

const subtitle = computed(() => {
  if (props.matches?.length) return props.matches.join(' · ')
  if (!planned.value) return props.canPlan && !props.past ? 'Tap to plan it' : ''
  // Short, and never the strong line again: who leads unless that is the
  // title, how many serve unless that is the title, and the songs.
  const parts = []
  if (props.sunday.theme && leader.value) parts.push(`${leader.value} leading`)
  if (props.sunday.theme || leader.value) parts.push(`${crew.value} serving`)
  const songs = props.sunday.songs?.length || 0
  if (songs) parts.push(`${songs} song${songs === 1 ? '' : 's'}`)
  return parts.join(' · ')
})

const link = computed(() => ({
  name: 'SchedulesSunday',
  params: { date: props.sunday.date },
  ...(!planned.value && props.canPlan && !props.past ? { query: { edit: '1' } } : {}),
}))
</script>

<template>
  <ListRow
    :to="link"
    :title="title"
    :subtitle="subtitle"
    :warn="!planned && canPlan && !past"
    :muted="!planned && !(canPlan && !past)"
  >
    <template #leading>
      <DateTile :date="sunday.date" :past="past" :highlight="myRoles.length > 0 && !past" />
    </template>
    <template v-if="needs" #trailing>
      <span class="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
        {{ needs }}
      </span>
    </template>
  </ListRow>
</template>
