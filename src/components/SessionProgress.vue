<script setup>
const props = defineProps({
  answered: { type: Number, required: true },
  total: { type: Number, required: true },
})

const percent = () => (props.total === 0 ? 0 : Math.min((props.answered / props.total) * 100, 100))
</script>

<template>
  <div>
    <div class="d-flex justify-space-between text-body-2 text-medium-emphasis mb-1">
      <span>Postęp sesji</span>
      <span>{{ Math.min(answered, total) }} / {{ total }}</span>
    </div>
    <v-progress-linear :model-value="percent()" color="primary" height="8" rounded />
  </div>
</template>
