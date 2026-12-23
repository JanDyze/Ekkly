import { toRaw, unref } from 'vue'
import { confirm } from './useConfirm'

/**
 * Asks before a sheet closes on something typed and not saved. A tap beside a
 * sheet closes it, and a thumb does that by accident.
 *
 * Call `opened()` once the form is filled in, and `await mayClose()` before
 * closing: true at once when nothing has changed.
 */
export const useDiscardGuard = (form) => {
  let before = ''
  let asking = false
  const now = () => JSON.stringify(toRaw(unref(form)))

  const opened = () => {
    before = now()
  }

  const mayClose = async () => {
    if (now() === before) return true
    // Escape pressed twice is not a second question.
    if (asking) return false
    asking = true
    const yes = await confirm({
      title: 'Close without saving?',
      message: 'What you changed here will be lost.',
      confirmText: 'Discard',
      cancelText: 'Keep editing',
      danger: true,
    })
    asking = false
    return yes
  }

  return { opened, mayClose }
}
