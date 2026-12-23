/**
 * The years the calendar is filled in for: last year, this one and the next.
 *
 * Weekly services and birthdays are not stored; they are worked out from the
 * schedules and the roll. They used to be worked out for the current year
 * alone, so in December the calendar had no January: no Sunday services, no
 * birthdays, nothing coming up past the 31st, and no way to call off or edit a
 * service only a week away. In January, December was just as empty.
 */
export const calendarYears = (today = new Date()) => {
  const year = today.getFullYear()
  return [year - 1, year, year + 1]
}
