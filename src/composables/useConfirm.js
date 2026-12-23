import { reactive } from 'vue'

/**
 * Asks a yes or no question and waits for the answer:
 *
 *   if (!(await confirm({ title: 'Remove Ana', message: '…', confirmText: 'Remove', danger: true }))) return
 *
 * The app's own dialog in place of window.confirm, which is the browser's:
 * grey, in the browser's words, and on a phone headed with the site's address.
 * Drawn once, by ConfirmHost in App.vue.
 */
export const question = reactive({ show: false, title: '', message: '', confirmText: '', cancelText: '', danger: false })

let answer = null

/** Closes the question with its answer. Called by ConfirmHost. */
export const settle = (yes) => {
  question.show = false
  answer?.(yes)
  answer = null
}

export const confirm = ({ title = 'Are you sure?', message, confirmText = 'Confirm', cancelText = 'Cancel', danger = false }) => {
  // A second question while one is up answers the first with a no.
  settle(false)
  Object.assign(question, { show: true, title, message, confirmText, cancelText, danger })
  return new Promise((resolve) => (answer = resolve))
}
