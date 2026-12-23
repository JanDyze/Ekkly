import XLSX from 'xlsx-js-style'
import { fitColumns } from './sheetColumns'
import { attendanceYear, sheetNames } from './attendanceYear'
import { getChurchIdentity } from '../composables/useAppSettings'
import { accentCell } from '../composables/useBrandTheme'

// Dressed like the app's other exports, so every spreadsheet leaving Ekkly
// looks as if it came from one office.
const styles = {
  church: { font: { bold: true, sz: 13, get color() { return accentCell() } } },
  title: { font: { bold: true, sz: 11 } },
  header: {
    font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
    fill: { get fgColor() { return accentCell() } },
    alignment: { horizontal: 'center' },
  },
  cell: { font: { sz: 10 } },
  number: { font: { sz: 10 }, alignment: { horizontal: 'center' } },
}

const text = (value, style = styles.cell) => ({ v: String(value ?? ''), t: 's', s: style })
// Real numbers, so a column can be totalled. A blank rather than a nought where
// there is nothing: a page of zeroes hides the ones that matter.
const number = (value) => (value ? { v: value, t: 'n', s: styles.number } : text('', styles.number))

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const dayHeader = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`

const churchName = () => {
  const { fullName, branch } = getChurchIdentity()
  return [fullName, branch].filter(Boolean).join(' ')
}

const sheet = (title, headers, rows) => {
  const ws = XLSX.utils.aoa_to_sheet([
    [text(churchName(), styles.church)],
    [text(title, styles.title)],
    [],
    headers.map((header) => text(header, styles.header)),
    ...rows,
  ])
  return fitColumns(ws, { from: 3, min: 6, max: 40 })
}

/** Downloads a year's attendance as a workbook. */
export const exportAttendanceYear = (recorded, members, year) => {
  const { gatherings, people, series } = attendanceYear(recorded, members, year)
  const wb = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      `Gatherings, ${year}`,
      ['Date', 'Gathering', 'Present', 'Head count', 'Expected'],
      gatherings.map((g) => [text(g.date), text(g.title), number(g.count), number(g.headCount), number(g.expected)])
    ),
    'Gatherings'
  )
  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      `How often each person came, ${year}`,
      ['Name', 'Times', 'Last came', ...MONTHS],
      people.map((p) => [text(p.name), number(p.times), text(p.last), ...p.months.map(number)])
    ),
    'People'
  )
  // A 1 for each time somebody came, so a row or a column adds up.
  const names = sheetNames(series.map((s) => s.title), ['Gatherings', 'People', 'History'])
  series.forEach((s, index) => {
    XLSX.utils.book_append_sheet(
      wb,
      sheet(
        `${s.title}, ${year}`,
        ['Name', 'Times', ...s.dates.map(dayHeader)],
        s.people.map((p) => [text(p.name), number(p.came.filter(Boolean).length), ...p.came.map((came) => number(came ? 1 : 0))])
      ),
      names[index]
    )
  })

  const prefix = (getChurchIdentity().shortName || 'Church').replace(/[^\w-]+/g, '_').slice(0, 40)
  XLSX.writeFile(wb, `${prefix}_Attendance_${year}.xlsx`)
}
