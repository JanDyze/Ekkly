<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'

// A row of chips to choose one from, a tap each: the months of a calendar,
// say. It scrolls sideways under the thumb, bled to the screen's edges so it
// runs off them rather than stopping short, and brings the chosen one into
// view, so arriving on March does not leave its chip out of sight.
//
// options: [{ key, label, note?, dot? }]. `note` is a quieter word after the
// label (a year), `dot` an amber mark with the words it stands for.

const props = defineProps({
  modelValue: { type: String, default: '' },
  options: { type: Array, required: true },
  label: { type: String, required: true },
})
const emit = defineEmits(['update:modelValue'])

const strip = ref(null)
const reveal = () =>
  nextTick(() =>
    strip.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  )
watch(() => props.modelValue, reveal)
onMounted(reveal)
</script>

<template>
  <div ref="strip" class="no-scrollbar -mx-4 mb-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 pt-1" role="tablist" :aria-label="label">
    <button
      v-for="chip in options"
      :key="chip.key"
      type="button"
      role="tab"
      :aria-selected="chip.key === modelValue"
      :class="[
        'relative shrink-0 snap-start scroll-mx-4 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
        chip.key === modelValue
          ? 'bg-primary text-white'
          : 'border border-gray-200 bg-white text-gray-700 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200',
      ]"
      @click="emit('update:modelValue', chip.key)"
    >
      {{ chip.label }}<span v-if="chip.note" class="ml-1 font-normal opacity-70">{{ chip.note }}</span>
      <span
        v-if="chip.dot"
        class="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-amber-500 ring-2 ring-gray-50 dark:ring-gray-900"
        :aria-label="chip.dot"
      />
    </button>
  </div>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
