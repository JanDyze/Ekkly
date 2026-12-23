<script setup>
import { computed } from 'vue'
import { ClipboardCheck, HandWaving } from '../../icons'
import AppHome from '../../components/appframe/AppHome.vue'
import AppSidePanel from '../../components/appframe/AppSidePanel.vue'
import CardPanes from '../../components/appframe/CardPanes.vue'
import DeckCard from '../../components/appframe/DeckCard.vue'
import DateTile from '../../components/appframe/DateTile.vue'
import DeckChips from '../../components/appframe/DeckChips.vue'
import AppArt from '../../components/common/AppArt.vue'
import MemberAvatar from '../../components/members/MemberAvatar.vue'
import { useAttendanceOverview } from '../../composables/useAttendanceOverview'
import { usePermissions } from '../../composables/usePermissions'
import { getDisplayName, getFullName, listPhrase } from '../../utils/memberUtils'
import { clockLabel } from '../../utils/timeUtils'

// The Attendance app's home, built the way People's and Schedules' are. One
// screen, and two things on it:
//
//   1. A deck of cards (AppHeroDeck), the most important on top: the oldest
//      gathering nobody has counted, for whoever counts them, and the people
//      not seen in three weeks. Under them, the card that is always there:
//      how many different people the church saw this month — the one number
//      that is about the whole church rather than one service — with the last
//      few turnouts drawn along its foot.
//   2. The doors: every gathering, what is still to count, who has gone
//      quiet, and the months side by side. Each is its name alone, with a
//      badge only when something behind it is waiting on you.
//
// It used to be the list of gatherings itself, with the backlog on the plus
// button. The list is a section now; what it could not say — reach, and who
// has stopped coming — leads.

const { loading, canRecord, stats, recentBars, quietPeople, owedLately, recorded } = useAttendanceOverview()
const { myMember } = usePermissions()

const plural = (n, one, many) => `${n.toLocaleString()} ${n === 1 ? one : many}`
const keyOf = (member) => member.firestoreId || member.id
const shortDate = (date) =>
  date ? new Date(`${date}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''

const greeting = computed(() => {
  const hour = new Date().getHours()
  const part = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const name = myMember.value ? getDisplayName(myMember.value) : ''
  return name ? `${part}, ${name}` : part
})

/* -------------------------------------------------------------- the deck */

const reach = computed(() => stats.value.reach)

/** How this month compares with the last one counted, in people. */
const delta = computed(() => {
  const r = reach.value
  if (!r || r.priorCount === null) return ''
  const by = r.count - r.priorCount
  if (!by) return `the same as ${r.priorLabel}`
  return `${Math.abs(by)} ${by > 0 ? 'more' : 'fewer'} than ${r.priorLabel}`
})

const cards = computed(() => {
  const list = []

  // The latest gathering still owed, the one somebody remembers: one card,
  // the rest behind To record.
  const owed = owedLately.value[0]
  if (canRecord.value && owed) {
    // How many came the last time this same gathering was counted: the number
    // whoever counts it next has in mind before they start.
    const before = [...recorded.value].reverse().find((row) => row.eventTitle && row.eventTitle === owed.eventTitle)
    const beforeCount = before ? before.totalAttendees ?? before.attendees?.length ?? 0 : null
    list.push({
      kind: 'dated',
      key: `owed:${owed.occurrenceKey || owed.id}`,
      tone: 'warn',
      icon: ClipboardCheck,
      dismissible: true,
      kicker: 'Still to count',
      title: `Record ${owed.eventTitle || 'a gathering'}`,
      detail: beforeCount === null ? 'Nobody has counted it before.' : `Last time ${plural(beforeCount, 'person', 'people')} came.`,
      to: { name: 'RecordAttendance', query: { key: String(owed.occurrenceKey || owed.id) } },
      date: owed.date,
      // Every gathering lately owed, this one first.
      chips: owedLately.value.map((row) => ({ key: String(row.occurrenceKey || row.id), label: shortDate(row.date) })),
    })
  }

  // People who used to come and have stopped: the pastoral card. Said as an
  // invitation — "Tara!" — with their faces at full strength, never faded or
  // ringed like someone taken off the roll.
  if (quietPeople.value.length) {
    const people = quietPeople.value
    const names = people.slice(0, 2).map((row) => getDisplayName(row.member))
    if (people.length > 2) names.push(plural(people.length - 2, 'other', 'others'))
    list.push({
      kind: 'quiet',
      key: `quiet:${people.length}:${people.slice(0, 2).map((row) => row.id).join(',')}`,
      tone: 'plain',
      icon: HandWaving,
      dismissible: true,
      kicker: 'Invite them back',
      title: `${plural(people.length, 'person', 'people')} not seen in three weeks`,
      detail: listPhrase(names),
      to: { name: 'AttendanceQuiet' },
      members: people.map((row) => row.member),
    })
  }

  // The card that is always there: how many the church saw this month.
  list.push({
    kind: 'reach',
    key: 'reach',
    tone: 'accent',
    kicker: greeting.value,
    title: loading.value ? 'Attendance' : reach.value ? plural(reach.value.count, 'person', 'people') : 'Nothing counted yet',
    detail: loading.value
      ? ''
      : reach.value
        ? `Seen in ${reach.value.monthLabel}${delta.value ? `, ${delta.value}` : ''}`
        : 'Once a gathering is counted, who came shows here.',
    to: reach.value ? { name: 'AttendanceMonths' } : null,
  })

  return list
})

/* -------------------------------------------------------------- the side */

// Beside the cards on a desktop (AppHome's `side`): the last gatherings
// counted, newest first, each with how many came and how full it was against
// who it was for, so a turnout can be read against the ones before it.
const recentCounts = computed(() =>
  [...recorded.value]
    .reverse()
    .slice(0, 20)
    .map((row) => {
      const count = row.totalAttendees ?? row.attendees?.length ?? 0
      const expected = row.expectedAttendees || 0
      return {
        key: String(row.occurrenceKey || row.id),
        to: { name: 'RecordAttendance', query: { key: String(row.occurrenceKey || row.id) } },
        date: row.date,
        title: row.eventTitle || 'A gathering',
        line: plural(count, 'person', 'people'),
        aside: expected ? `${Math.min(100, Math.round((count / expected) * 100))}%` : '',
      }
    })
)

/* -------------------------------------------------------------- the doors */

// A door is its name and nothing more, unless something behind it is waiting
// on you: then a badge says how many. Turnout, faces and month bars are what
// each section shows the moment it opens, so the grid stays one glance.
const doors = computed(() => {
  const ready = !loading.value
  return [
    { key: 'gatherings', title: 'Gatherings', art: 'attendance-gatherings', to: { name: 'Attendance' } },
    ...(canRecord.value
      ? [
          {
            key: 'owed',
            title: 'To record',
            art: 'attendance-record',
            to: { name: 'AttendanceOwed' },
            // Amber, because a count owed is overdue rather than new.
            badge: ready ? owedLately.value.length : 0,
            urgent: true,
          },
        ]
      : []),
    { key: 'quiet', title: 'Not seen lately', art: 'attendance-quiet', to: { name: 'AttendanceQuiet' } },
    { key: 'months', title: 'By month', art: 'attendance-months', to: { name: 'AttendanceMonths' } },
  ]
})

const FACES = 6

// Simple view's figures (AppHome's `stats`), each opening what it counts.
const simpleStats = computed(() => [
  {
    key: 'reach',
    label: stats.value.reach ? `Came in ${stats.value.reach.monthLabel}` : 'Came this month',
    value: stats.value.reach?.count ?? 0,
    to: { name: 'AttendanceMonths' },
  },
  ...(canRecord.value
    ? [{ key: 'owed', label: 'To record', value: owedLately.value.length, to: { name: 'AttendanceOwed' }, warn: owedLately.value.length > 0 }]
    : []),
  { key: 'recorded', label: 'Gatherings counted', value: recorded.value.length, to: { name: 'Attendance' } },
  { key: 'quiet', label: 'Not seen lately', value: quietPeople.value.length, to: { name: 'AttendanceQuiet' } },
])

// On a desktop the sections show themselves (AppHome's `columns`): the last
// gatherings counted, the ones still to count, and who has not been seen.
const columns = computed(() => [
  { key: 'counted', title: 'Last counted', to: { name: 'Attendance' }, rows: recentCounts.value, empty: 'Nothing counted yet.' },
  ...(canRecord.value
    ? [
        {
          key: 'owed',
          title: 'To record',
          to: { name: 'AttendanceOwed' },
          rows: owedLately.value.map((row) => ({
            key: row.occurrenceKey || `${row.eventTitle}:${row.date}`,
            date: row.date,
            title: row.eventTitle || 'A gathering',
            line: clockLabel(row.time) || '',
            to: { name: 'RecordAttendance', query: { key: String(row.occurrenceKey || row.id) } },
          })),
          empty: 'Everything lately is counted.',
        },
      ]
    : []),
  {
    key: 'quiet',
    title: 'Not seen lately',
    to: { name: 'AttendanceQuiet' },
    total: quietPeople.value.length,
    rows: quietPeople.value.slice(0, 40).map((row) => ({
      key: row.id,
      member: row.member,
      title: getFullName(row.member),
      line: `Last came ${new Date(`${row.date}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`,
      to: { name: 'MemberDetails', params: { id: row.member.id || row.member.firestoreId } },
    })),
    empty: 'Everyone has been seen lately.',
  },
])
</script>

<template>
  <AppHome :columns="columns" :stats="simpleStats" :loading="loading" :cards="cards" scope="attendance" label="Attendance today" :doors="doors" name="Attendance">
    <!-- 1. What matters about attendance, most important on top -->
    <template #card="{ card }">
      <!-- A gathering still to count: its date, the way a calendar shows it. -->
      <DeckCard
        v-if="card.kind === 'dated'"
        :tone="card.tone"
        :icon="card.icon"
        :kicker="card.kicker"
        :title="card.title"
        :detail="card.detail"
        :to="card.to"
        :inset="card.dismissible"
      >
        <template #leading>
          <DateTile :date="card.date" class="size-14! rounded-2xl!" />
        </template>
        <DeckChips :tone="card.tone" :items="card.chips" />
      </DeckCard>

      <!-- People gone quiet: their faces. -->
      <DeckCard
        v-else-if="card.kind === 'quiet'"
        :tone="card.tone"
        :icon="card.icon"
        :kicker="card.kicker"
        :title="card.title"
        :detail="card.detail"
        :to="card.to"
        :inset="card.dismissible"
      >
        <div class="flex items-center">
          <div class="flex -space-x-2.5">
            <MemberAvatar
              v-for="member in card.members.slice(0, FACES)"
              :key="keyOf(member)"
              :member="member"
              alt=""
              size="h-9 w-9"
              plain-class="ring-2 ring-white dark:ring-gray-800"
            />
          </div>
          <span v-if="card.members.length > FACES" class="ml-2 text-sm font-semibold tabular-nums text-gray-500 dark:text-gray-400">
            +{{ card.members.length - FACES }}
          </span>
        </div>
      </DeckCard>

      <!-- How many the church saw: its number, large, and the last few
           gatherings drawn along the foot. -->
      <DeckCard
        v-else
        tone="accent"
        :kicker="card.kicker"
        :title="card.title"
        :detail="card.detail"
        :to="card.to"
      >
        <template #art>
          <CardPanes />
        </template>
        <!-- The Attendance artwork, on white because its orange and blue
             are Ekkly's and need a white ground on a coloured card. -->
        <template #trailing>
          <span class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-gray-200 dark:ring-gray-700">
            <AppArt app-key="attendance" :play="1" class="size-10" />
          </span>
        </template>
        <template v-if="reach" #title>
          <span class="text-5xl font-bold tabular-nums tracking-tight">{{ reach.count.toLocaleString() }}</span>
          <span class="ml-2 text-lg font-semibold text-white/80">{{ reach.count === 1 ? 'person' : 'people' }}</span>
        </template>
        <!-- The last few turnouts, oldest on the left, the latest solid. -->
        <template v-if="recentBars.length" #default>
          <div class="flex h-12 items-end gap-1.5" aria-hidden="true">
            <span
              v-for="bar in [...recentBars].reverse()"
              :key="bar.key"
              :class="['flex-1 rounded-t-md', bar.isLatest ? 'bg-white' : 'bg-white/35']"
              :style="{ height: `${bar.width}%` }"
            />
          </div>
          <p class="mt-1.5 truncate text-xs text-white/80">
            Last: {{ recentBars[0].title }} · {{ recentBars[0].count }} on {{ recentBars[0].dateLabel }}
          </p>
        </template>
      </DeckCard>
    </template>

    <template #side>
      <AppSidePanel
        title="Last counted"
        :rows="recentCounts"
        :loading="loading"
        :count="false"
        :link="{ to: { name: 'Attendance' }, label: 'See all' }"
        doodle="bench"
        few="That’s every count so far."
        :empty="{ title: 'Nothing counted yet', line: 'Each gathering shows here once it is counted.' }"
      />
    </template>
  </AppHome>
</template>
