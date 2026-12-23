import { nextTick, ref, watch } from 'vue'

/**
 * A sideways scroller that opens at its right-hand end: a run of months whose
 * latest is what somebody came to see. Put the ref it returns on the
 * scroller; `source` is what fills it, so it goes there again once loaded.
 */
export const useOpenAtEnd = (source) => {
  const scroller = ref(null)
  watch(
    [scroller, source],
    async () => {
      await nextTick()
      if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
    },
    { immediate: true }
  )
  return scroller
}
