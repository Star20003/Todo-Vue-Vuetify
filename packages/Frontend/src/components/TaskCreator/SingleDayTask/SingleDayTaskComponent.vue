<template>
  <form id="taskForm">
    <div class="d-flex justify-space-between align-center mt-n8 px-4 fade-in-up delay-400">
      <div class="d-flex align-center justify-center px-2" style="height: 50px; width: 100%;">
        <IconPicker :icon="props.task.icon" @update:icon="props.task.icon = $event"/>
        <v-text-field id="title-input" v-model="props.task.title" placeholder="عنوان تسک را وارد کنید..."
          style="max-width: 250px; font-size: 14px;" hide-details density="compact" solo :dir="'rtl'" variant="plain"
          class="mr-3 transparent-input vazirmatn-regular" tabindex="0" />
        <div style="direction: rtl;">
          <DatePicker v-model="props.task.dateOnly" format="jYYYY/jMM/jDD" display-format="jYYYY/jMM/jDD"
            :input-class="'custom-datepicker-input'" :placeholder="today" tabindex="0" @keydown="handleKeyDown"
            @close="handleClose" @open="handleOpen" />
        </div>
      </div>
    </div>
    <div class="mt-6 px-8 d-flex flex-column" style="direction: rtl;">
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
import { onMounted } from 'vue'
import DatePicker from 'vue3-persian-datetime-picker'
import IconPicker from '../../IconPicker/IconPicker.vue';
import moment from 'moment-jalaali'
import type { SingleDayTask } from '@core';

const props = defineProps<{
  task: SingleDayTask
}>()

const today = moment().format('jYYYY/jMM/jDD');

let lastKey: string | null = null
let islocked = false

function handleKeyDown(e: KeyboardEvent) {
  if (islocked) return

  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    lastKey = e.key
  }
}

function handleOpen() {
  islocked = true
}

function handleClose() {
  setTimeout(() => {
    if (lastKey === 'ArrowDown') {
      const firstRadio = document.querySelector<HTMLInputElement>('.v-radio input')
      firstRadio?.focus()
    } else if (lastKey === 'ArrowUp') {
      const titleInput = document.querySelector<HTMLInputElement>('#title-input')
      titleInput?.focus()
    }
    lastKey = null
  }, 0)
}

onMounted(() => {
  const iconLabel = document.querySelector('.vpd-icon-btn') as HTMLElement | null
  if (iconLabel) iconLabel.style.backgroundColor = '#36ACAC'
  const form = document.querySelector('#taskForm')
  if (form) {
    form.addEventListener('keydown', handleFormNavigation, true)
  }
})

function getFocusableElements() {
  return Array.from(
    document.querySelectorAll<HTMLElement>(
      'input, textarea, .v-select input, .custom-datepicker-input, .v-radio input'
    )
  ).filter(el => !el.hasAttribute('disabled') && el.tabIndex >= 0)
}

function waitUntilClosed(wrapper: HTMLElement, cb: () => void) {
  let tries = 0
  const maxTries = 30
  const tick = () => {
    const isOpen = wrapper.getAttribute('aria-expanded') === 'true'
    if (!isOpen) {
      cb()
    } else if (tries++ < maxTries) {
      setTimeout(tick, 10)
    }
  }
  setTimeout(tick, 10)
}

function handleFormNavigation(e: KeyboardEvent) {

  const focusable = getFocusableElements()
  const active = document.activeElement as HTMLElement
  const index = focusable.indexOf(active)
  const isDateInput = active?.classList?.contains('custom-datepicker-input')
  const isVSelect = !!active?.closest('.v-select')
  const isRadio = !!active?.closest('.v-radio')
  const vSelectWrapper = (isVSelect ? active.closest('.v-field') : null) as HTMLElement | null
  const vSelectOpen = !!vSelectWrapper && vSelectWrapper.getAttribute('aria-expanded') === 'true'

  // ENTER
  if (e.key === 'Enter') {
    e.preventDefault()

    if (isDateInput) {
      const btn = active.parentElement?.querySelector('.vpd-icon-btn') as HTMLElement | null
      btn?.click()
      return
    }

    if (isVSelect) {
      if (!vSelectOpen) {
        (active as HTMLElement).click()
      } else {
        if (vSelectWrapper) {
          waitUntilClosed(vSelectWrapper, () => {
            const focusIdx = focusable.indexOf(active)
            if (focusIdx >= 0 && focusIdx < focusable.length - 1) {
              focusable[focusIdx + 1].focus()
            }
          })
        }
      }
      return
    }

    if (isRadio) {
      if (index >= 0 && index < focusable.length - 1) focusable[index + 1].focus()
      return
    }

    if (index >= 0 && index < focusable.length - 1) focusable[index + 1].focus()
    return
  }

  // ARROW DOWN
  if (e.key === 'ArrowDown') {
    lastKey = 'ArrowDown'

    if (isDateInput) {
      e.preventDefault()
      const btn = active.parentElement?.querySelector('.vpd-icon-btn') as HTMLElement | null
      btn?.click()
      return
    }

    if (isVSelect && vSelectOpen) return
    e.preventDefault()
    e.stopPropagation()

    if (index >= 0 && index < focusable.length - 1) focusable[index + 1].focus()
    return
  }

  // ARROW UP
  if (e.key === 'ArrowUp') {

    lastKey = 'ArrowUp'

    if (isVSelect && vSelectOpen) return
    e.preventDefault()
    e.stopPropagation()

    if (index > 0) focusable[index - 1].focus()
    return
  }

  // ESC
  if (e.key === 'Escape' && isVSelect && vSelectOpen && vSelectWrapper) {
    return
  }
}
</script>

<style scoped>
::v-deep(.custom-datepicker-input) {
  font-family: 'Vazirmatn', sans-serif;
  font-size: 14px;
  color: #333;
  background-color: #f4f9f9;
  border: 1px solid #36ACAC;
  padding: 6px 6px;
  width: 110px;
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

::v-deep(.v-radio .v-label) {
  font-size: 13px !important;
  line-height: 18px !important;
}

::v-deep(.v-field) {
  font-size: 14px !important;
}
</style>
