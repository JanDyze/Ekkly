<script setup>
// The one dialog every confirm() in the app is asked through (useConfirm.js).
import ConfirmationModal from './ConfirmationModal.vue'
import { question, settle } from '../../composables/useConfirm'
</script>

<template>
  <ConfirmationModal
    :show="question.show"
    :title="question.title"
    :message="question.message"
    :confirm-text="question.confirmText"
    :cancel-text="question.cancelText"
    :confirm-button-class="question.danger ? 'bg-red-600 text-white hover:bg-red-700' : undefined"
    @confirm="settle(true)"
    @cancel="settle(false)"
  />
</template>
