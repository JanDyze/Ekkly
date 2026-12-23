import { onBeforeRouteLeave } from 'vue-router'
import { confirm } from './useConfirm'

/**
 * Asks before leaving a page with something typed on it that is not saved.
 *
 * Going back inside the app is not a page unload, so the browser's own warning
 * never fires for it, and what was typed went without a word.
 *
 * @param unsaved  a getter: what would be lost, as a sentence, or '' for nothing
 */
export const useLeaveGuard = (unsaved) => {
  onBeforeRouteLeave(() => {
    const message = unsaved()
    if (!message) return true
    return confirm({ title: 'Leave without saving?', message, confirmText: 'Leave', cancelText: 'Stay', danger: true })
  })
}
