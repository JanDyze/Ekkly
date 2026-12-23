import { getChurchIdentity } from './useAppSettings'
import { useToast } from './useToast'
import { scheduleText } from '../utils/scheduleText'
import { shareText } from '../utils/clipboard'

/** Sends Sundays to the group chat, from the month and from one Sunday alike. */
export const useShareSchedule = () => {
  const toast = useToast()

  const shareSchedule = async ({ label, sundays, roles, members }) => {
    const { shortName, fullName } = getChurchIdentity()
    const church = shortName || fullName
    const text = scheduleText({ heading: church ? `${church}: ${label}` : label, sundays, roles, members })
    if (!text) {
      toast.error('Nobody is on it yet, so there is nothing to send.')
      return
    }
    const result = await shareText(text)
    if (result === 'copied') toast.success('Copied. Paste it in your group chat.')
    else if (result === 'failed') toast.error('Could not copy the schedule. Please try again.')
  }

  return { shareSchedule }
}
