<template>
  <div class="d-flex flex-column justify-end align-end mt-100 px-14 fade-in-up delay-400" style="margin-top: -10%;">
      <div class="d-flex align-center justify-end" style="height: 50px; width: 100%;">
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
      <div class="mt-6 d-flex justify-center align-center flex-column ga-3">
        <div class="d-flex align-center justify-center gap-100" style="direction: rtl;">
            <p class="text-body-1 Amiri-semibold">شروع:</p>
            <DatePicker
                v-model="props.task.startsAt"
                format="jYYYY/jMM/jDD HH:mm"
                display-format="jYYYY/jMM/jDD HH:mm"
                type="datetime"
                :input-class="'custom-datepicker-input'"
                placeholder="YYYY/MM/DD HH:mm"
            />
        </div>
      <div class="d-flex align-center justify-center gap-107" style="direction: rtl;">
            <p class="text-body-1 Amiri-semibold">پایان:</p>
            <DatePicker
                v-model="props.task.endsAt"
                format="jYYYY/jMM/jDD HH:mm"
                display-format="jYYYY/jMM/jDD HH:mm"
                type="datetime"
                :input-class="'custom-datepicker-input'"
                placeholder="YYYY/MM/DD HH:mm"
            />
        </div>
    </div>
</div>

</template>

<script setup lang="ts">
  import type { TimeRangedTask } from '../../../types/Types'
  import DatePicker from 'vue3-persian-datetime-picker'
  import { onMounted } from 'vue'


    onMounted(() => {
        const iconLabels = document.querySelectorAll('.vpd-icon-btn') as NodeListOf<HTMLElement>
        iconLabels.forEach(icon => {
            icon.style.backgroundColor = '#36ACAC'
        })
    })

  const props = defineProps<{
    task: TimeRangedTask,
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

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

.gap-100{
    gap: 100px;
}

.gap-107{
    gap: 107px;
}
</style>