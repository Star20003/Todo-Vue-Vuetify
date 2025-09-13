<template>
  <div class="weekdays-picker d-flex gap-3">
    <div
      v-for="day in weekdays"
      :key="day.value"
      class="day-item"
      :class="{ selected: selected.includes(day.value) }"
      @click="toggleDay(day.value)"
    >
      {{ day.label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref , watch } from 'vue'

const weekdays = [
  { label: 'شنبه', value: 0 },
  { label: 'یکشنبه', value: 1 },
  { label: 'دوشنبه', value: 2 },
  { label: 'سه‌شنبه', value: 3 },
  { label: 'چهارشنبه', value: 4 },
  { label: 'پنج‌شنبه', value: 5 },
  { label: 'جمعه', value: 6 },
]

const props = defineProps<{ modelValue: number[] }>()
const emit = defineEmits(['update:modelValue'])

const selected = ref<number[]>(props.modelValue ?? [])

watch(selected, (val) => {
  emit('update:modelValue', val)
})

function toggleDay(day: number) {
  if (selected.value.includes(day)) {
    selected.value = selected.value.filter(d => d !== day)
  } else {
    selected.value.push(day)
  }
}
</script>

<style scoped>
.weekdays-picker {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 9px;
  margin: 0.5rem;
}

.day-item {
  padding: 8px 12px;
  border-radius: 999px;
  border: 2px solid #36ACAC44;
  cursor: pointer;
  font-family: 'Vazirmatn', sans-serif;
  font-size: 12px;
  transition: all 0.2s;
}

.day-item.selected {
  background-color: #36ACAC;
  color: white;
  border-color: #36ACAC;
}
</style>
