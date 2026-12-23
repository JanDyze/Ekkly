import { computed } from 'vue';
import { getFullName } from '../utils/memberUtils';
import { calendarYears } from '../utils/calendarYears';
import { toDateString } from '../../lib/occurrences';

export function useBirthdayEvents(members, firestoreEvents = { value: [] }) {
  // Birthdays from the roll, for every year the calendar is filled in for.
  const birthdayEvents = computed(() => {
    if (!members.value || members.value.length === 0) return [];

    const years = calendarYears();
    const events = [];

    // Birthdays somebody edited or hid: a stored event stands in for them.
    const overridden = new Set(firestoreEvents.value.map((e) => e.overrideOf).filter(Boolean));

    members.value.forEach((member) => {
      if (!member.dateOfBirth) return;

      // Parse date parts directly to avoid timezone issues
      // A year of 0000 is a birthday whose year nobody knows (memberUtils'
      // YEARLESS): still a birthday, with no age to put on it.
      const [bornYear, month, day] = member.dateOfBirth.split('-').map(Number);
      if (!month || !day) return;

      const memberId = member.firestoreId || member.id;
      const fullName = getFullName(member);
      const displayName = member.nickname || member.firstName;

      years.forEach((year) => {
        // Nobody has a birthday before they were born.
        if (bornYear && year < bornYear) return;
        const virtualId = `birthday-${memberId}-${year}`;
        if (overridden.has(virtualId)) return;

        // Calculate age they'll turn that year
        const turningAge = bornYear ? year - bornYear : null;

        events.push({
          id: virtualId,
          firestoreId: null, // Virtual event, not in Firestore
          title: `${displayName}'s Birthday`,
          type: 'celebration',
          // Through a Date, so 29 February is 1 March in a year without one,
          // the day People keeps it on too (daysUntilBirthday).
          date: toDateString(new Date(year, month - 1, day)),
          time: '06:00',
          location: '',
          description: turningAge ? `${fullName} turns ${turningAge} years old!` : `It's ${fullName}'s birthday!`,
          attendees: 0,
          icon: 'Cake',
          // Birthday-specific fields
          isBirthday: true,
          isVirtual: true,
          memberId,
          memberName: displayName,
          turningAge,
        });
      });
    });

    return events;
  });

  return { birthdayEvents };
}
