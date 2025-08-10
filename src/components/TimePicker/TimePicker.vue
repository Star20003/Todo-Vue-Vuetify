<template>
  <div class="ml-3 timepicker-dropdown-above">
    <VueTimepicker
        v-model="internalTime"
        :is24="false"
        format="hh:mm"
        :minute-interval="5"
        hide-clear-button
        @change="updateTime"
        class="custom-timepicker"
        append-to-body
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import VueTimepicker from 'vue3-timepicker'
import 'vue3-timepicker/dist/VueTimepicker.css'

const props = defineProps({
  modelValue: {
    type: String,
    default: '00:00',
  },
})
const emit = defineEmits(['update:modelValue'])

const internalTime = ref(props.modelValue)

watch(
  () => props.modelValue,
  (newVal) => {
    internalTime.value = newVal
  }
)

function updateTime(newTime) {
  emit('update:modelValue', newTime.displayTime)
}
</script>

<style scoped>

::v-deep(.vue__time-picker-dropdown) {
  position: absolute !important;
  z-index: 9999 !important;
  bottom: 100% !important;
  top: auto !important;
  left: 0 !important;
  margin-bottom: 8px !important;
}

::v-deep(.vue__time-picker) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  width: auto !important;
  display: inline-block;
}

::v-deep(.vue__time-picker-input) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
  font-weight: 500;
  font-size: 0.875rem;
  color: #175858;
  width: 52px !important;  
  text-align: center;
}

.v-time-picker {
  z-index: 9999 !important;
}

</style>
