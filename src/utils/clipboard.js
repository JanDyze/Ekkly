/** Writes to the clipboard, resolving false instead of throwing when the
 *  browser blocks it (insecure context, denied permission). */
export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * Hands a message to whichever app the person sends it from: the phone's share
 * sheet, where the group chat is one tap away, or the clipboard on a computer,
 * whose share dialog rarely has the chat in it. Resolves 'shared', 'copied',
 * 'dismissed' or 'failed'.
 */
export const shareText = async (text) => {
  if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ text })
      return 'shared'
    } catch (error) {
      // Closing the sheet rejects too, and is an answer rather than a failure.
      if (error?.name === 'AbortError') return 'dismissed'
    }
  }
  return (await copyText(text)) ? 'copied' : 'failed'
}
