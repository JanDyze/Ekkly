import { useSendToChat } from './useSendToChat'
import { scheduleText } from '../utils/scheduleText'

/** Sends Sundays to the group chat, from the month and from one Sunday alike. */
export const useShareSchedule = () => {
  const { headed, send } = useSendToChat()

  const shareSchedule = ({ label, sundays, roles, members }) =>
    send(scheduleText({ heading: headed(label), sundays, roles, members }), 'Nobody is on it yet, so there is nothing to send.')

  return { shareSchedule }
}
