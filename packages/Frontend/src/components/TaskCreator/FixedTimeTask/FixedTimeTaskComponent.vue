<template>
  <form id="taskForm">
    <div class="d-flex justify-space-between align-center mt-n7 px-5 fade-in-up delay-400">
      <div class="d-flex align-center justify-center" style="height: 50px; width: 100%;">
        <IconPicker :icon="props.task.icon" @update:icon="props.task.icon = $event"/>
        <v-text-field id="title-input" v-model="props.task.title" placeholder="عنوان تسک را وارد کنید..."
          style="max-width: 250px; font-size: 14px;" hide-details density="compact" solo :dir="'rtl'" variant="plain"
          class="mr-1 transparent-input vazirmatn-regular" tabindex="0" />
      </div>
      <div style="direction: rtl;">
        <DatePicker v-model="props.task.dateTime" format="jYYYY/jMM/jDD HH:mm" display-format="jYYYY/jMM/jDD HH:mm"
          type="datetime" :input-class="'custom-datepicker-input'" placeholder="YYYY/MM/DD HH:mm" />
      </div>
    </div>
    <div class="mt-5 px-8 d-flex flex-column" style="direction: rtl;">
      <label class="mb-2 d-block vazirmatn-regular">یادآور:</label>
      <v-select v-model="props.task.reminder" :items="reminderOptions" item-title="label" item-value="value"
        label="انتخاب یادآور" variant="outlined" density="compact" hide-details class="vazirmatn-regular mt-2" />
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
import type { FixedTimeTask } from '@core'
import DatePicker from 'vue3-persian-datetime-picker'
import IconPicker from '../../IconPicker/IconPicker.vue';
import { onMounted, watch } from 'vue'

const props = defineProps<{ task: FixedTimeTask }>()

const reminderOptions = [
  { label: 'بدون یادآور', value: 0 },
  { label: '۵ دقیقه قبل', value: 5 },
  { label: '۱۰ دقیقه قبل', value: 10 },
  { label: '۳۰ دقیقه قبل', value: 30 },
  { label: '۱ ساعت قبل', value: 60 },
]

if (props.task.reminder === undefined) {
  props.task.reminder = 0
}

onMounted(() => {
  const iconLabel = document.querySelector('.vpd-icon-btn') as HTMLElement | null
  if (iconLabel) iconLabel.style.backgroundColor = '#36ACAC'

  if (Notification.permission !== 'granted') {
    Notification.requestPermission()
  }
})

watch(
  () => [props.task.dateTime, props.task.reminder],
  ([dateTime, reminder]) => {
    if (!dateTime || typeof reminder !== 'number' || reminder === 0) return

    const currentTime = new Date(props.task.dateTime).getTime()
    const reminderTime = currentTime - reminder * 60 * 1000
    const now = Date.now()
    const delay = reminderTime - now

    if (delay > 0) {
      setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('یادآور', {
            body: `${props.task.title} (${reminder} دقیقه قبل)`,
          })
        }
      }, delay)
    }
  },
  { immediate: true }
)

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

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

::v-deep(.v-radio .v-label) {
  font-size: 13px !important;
  line-height: 18px !important;
}

::v-deep(.v-field) {
  font-size: 14px !important;
}
</style>