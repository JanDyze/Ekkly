import { getChurchIdentity } from './useAppSettings'
import { useToast } from './useToast'
import { shareText } from '../utils/clipboard'

/**
 * Sends a message to the church's group chat: the phone's share sheet, or
 * copied on a computer (utils/clipboard.js).
 */
export const useSendToChat = () => {
  const toast = useToast()

  /** A message's first line: whose it is and what it is about. */
  const headed = (label) => {
    const { shortName, fullName } = getChurchIdentity()
    const church = shortName || fullName
    return church ? `${church}: ${label}` : label
  }

  /** `empty` is said instead when there is nothing in the message. */
  const send = async (text, empty = 'There is nothing to send yet.') => {
    if (!text) {
      toast.error(empty)
      return
    }
    const result = await shareText(text)
    if (result === 'copied') toast.success('Copied. Paste it in your group chat.')
    else if (result === 'failed') toast.error('Could not copy that. Please try again.')
  }

  return { headed, send }
}
