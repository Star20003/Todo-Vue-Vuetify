<template>
  <div class="d-flex justify-space-between align-center mt-100 px-4 fade-in-up delay-400">
      <div style="direction: rtl;">
          <DatePicker
          v-model="props.task.dateTime"
          format="jYYYY/jMM/jDD HH:mm"
          display-format="jYYYY/jMM/jDD HH:mm"
          type="datetime"
          :input-class="'custom-datepicker-input'"
          placeholder="YYYY/MM/DD HH:mm"
        />
      </div>

      <div class="d-flex align-center justify-center" style="height: 50px; width: 100%;">
        <v-text-field
          v-model="props.task.title"
          placeholder="عنوان تسک را وارد کنید..."
          style="max-width: 250px; font-size: 14px;"
          hide-details
          density="compact"
          solo
          :dir="'rtl'"
          variant="plain"
          class="mr-3 transparent-input vazirmatn-regular"
        />
        <div class="mr-2 mt-2" style="width: 8px; height: 8px; background-color: #36ACAC; border-radius: 9999px;"></div>
      </div>
    </div>

</template>

<script setup lang="ts">
  import type { FixedTimeTask } from '../../../types/Types'
  import DatePicker from 'vue3-persian-datetime-picker'
  import { onMounted } from 'vue'


    onMounted(() => {
    const iconLabel = document.querySelector('.vpd-icon-btn') as HTMLElement | null
    if (iconLabel) {
      iconLabel.style.backgroundColor = '#36ACAC'
    }
  })

  const props = defineProps<{
    task: FixedTimeTask,
  }>()

</script>

<style scoped>
::v-deep(.custom-datepicker-input) {
  font-family: 'Vazirmatn', sans-serif; 
  font-size: 14px;
  color: #333;
  background-color: #f4f9f9;
  border: 1px solid #36ACAC; 
  padding: 6px 6px;
  width: 160px;
  direction: rtl;
  outline: none;
  transition: border-color 0.3s ease;
}

::v-deep(.custom-datepicker-input::placeholder) {
  color: #7fbbb9;
  font-weight: 500;
}

::v-deep(.custom-datepicker-input:focus) {
  border-color: #289e9d; 
  background-color: #e6f2f2;
}

</style>