<template>
  <form id="taskForm">
    <div class="d-flex justify-center align-center mt-100 px-14 ga-16" style="margin-top: -10%;">
      <div class="d-flex align-center justify-center mb-8" style="height: 50px; width: 100%;">
        <IconPicker :icon="props.task.icon" @update:icon="props.task.icon = $event"/>
        <v-text-field v-model="props.task.title" placeholder="عنوان تسک را وارد کنید..."
          style="max-width: 250px; font-size: 14px;" hide-details density="compact" solo :dir="'rtl'" variant="plain"
          class="mr-3 transparent-input vazirmatn-regular" />
      </div>
    </div>
    <div class="mt-6 d-flex justify-center align-center flex-column ga-3">
      <div class="d-flex align-center justify-center gap-100" style="direction: rtl;">
        <label class="d-block vazirmatn-regular">شروع:</label>
        <DatePicker v-model="props.task.startsAt" format="jYYYY/jMM/jDD HH:mm" display-format="jYYYY/jMM/jDD HH:mm"
          type="datetime" :input-class="'custom-datepicker-input'" placeholder="YYYY/MM/DD HH:mm" />
      </div>
      <div class="d-flex align-center justify-center gap-107" style="direction: rtl;">
        <label class="d-block vazirmatn-regular">پایان:</label>
        <DatePicker v-model="props.task.endsAt" format="jYYYY/jMM/jDD HH:mm" display-format="jYYYY/jMM/jDD HH:mm"
          type="datetime" :input-class="'custom-datepicker-input'" placeholder="YYYY/MM/DD HH:mm" />
      </div>
    </div>
    <div class="mt-10 px-8 d-flex flex-column" style="direction: rtl;">
      <label class="mb-2 d-block vazirmatn-regular">تکرار:</label>
      <WeekdayPicker v-model="props.task.reputation"/>
    </div>
    <div class="mt-5 px-8 d-flex flex-column" style="direction: rtl;">
      <div class="d-flex justify-center align-start ga-3 flex-column">
        <label class="mb-2 d-block vazirmatn-regular">اولویت:</label>
        <v-radio-group v-model="props.task.priority" density="compact" hide-details inline tabindex="0">
          <div style="display:flex; gap: 100px;">
            <v-radio class="vazirmatn-regular" checked color="#36ACAC" label="کم" value="کم"></v-radio>
            <v-radio class="vazirmatn-regular" color="#36ACAC" label="متوسط" value="متوسط"></v-radio>
            <v-radio class="vazirmatn-regular" color="#36ACAC" label="زیاد" value="زیاد"></v-radio>
          </div>
        </v-radio-group>
      </div>
      <v-select style="font-size: 14px !important;" dir="rtl" class="mt-7 vazirmatn-regular"
        v-model="props.task.category" :items="['کاری', 'شخصی', 'آکادمیک', 'سلامتی', 'سایر']" label="دسته‌بندی"
        variant="outlined" density="compact" hide-details tabindex="0" multiple chips />
      <v-textarea class="mt-7 vazirmatn-regular" v-model="props.task.description" label="توضیحات" variant="outlined"
        density="compact" auto-grow hide-details tabindex="0" />
    </div>
  </form>

</template>

<script setup lang="ts">
import type { TimeRangedTask } from '@core'
import DatePicker from 'vue3-persian-datetime-picker'
import IconPicker from '../../IconPicker/IconPicker.vue';
import WeekdayPicker from '../../WeekdayPicker/WeekdayPicker.vue';
import { onMounted } from 'vue';

const props = defineProps<{
  task: TimeRangedTask,
}>()

onMounted(() => {
  const iconLabel = document.querySelector('.vpd-icon-btn') as HTMLElement | null
  if (iconLabel) iconLabel.style.backgroundColor = '#36ACAC'
})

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

::v-deep(.v-radio .v-label) {
  font-size: 13px !important;
  line-height: 18px !important;
}

::v-deep(.v-field) {
  font-size: 14px !important;
}

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.gap-100 {
  gap: 100px;
}

.gap-107 {
  gap: 107px;
}
</style>