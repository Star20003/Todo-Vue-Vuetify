<template>
  <v-snackbar v-model="snackbar.show" :timeout="snackbar.timeout" :color="snackbar.color" top right elevation="5"
    class="vazirmatn-regular">
    {{ snackbar.text }}
    <template #actions>
      <v-btn text color="white" @click="snackbar.show = false">
        <v-icon size="small" color="white">mdi-close</v-icon>
      </v-btn>
    </template>
  </v-snackbar>
  <div style="padding-bottom: 80px !important;">
    <div class="position-relative"
      style="background-color: #C7F3F3; min-height: 350px; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px;">
      <img :src="circleGroup2" alt="circleGroup2" class="position-absolute"
        style="left: 0; width: 250px; z-index: 10;" />

      <router-link to="/welcome">
        <v-img :src="arrowIcon" alt="arrowIcon" width="34" height="71" class="position-absolute"
          style="margin-right: 355px; margin-top: 65px; z-index: 20;" />
      </router-link>

      <div class="position-absolute" style="top: 85px; right: 35px; z-index: 30;">
        <Drawer v-if="display.mobile.value"></Drawer>
        <DropdownMenu v-else></DropdownMenu>
      </div>

     <div class="position-absolute" style="top: 125px; left: 310px; z-index: 60;">
        <span class="text-subtitle-1 font-weight-semibold text-shadow-xl vazirmatn-regular"
          style="font-size: 16px !important; font-weight: 500;">فهرست کارها</span>
      </div>

      <div class="tasks-container">
        <TasksList :plus-button="false" :filter-chips="true" />
      </div>

    </div>

    <div>
      <div class="d-flex justify-center align-center mt-100">
        <v-btn-toggle v-model="selectedType" mandatory class="custom-toggle">
          <v-btn class="vazirmatn-regular" value="SingleDay">رویداد روزانه</v-btn>
          <v-btn class="vazirmatn-regular" value="FixedTime">رویداد زمان‌دار</v-btn>
          <v-btn class="vazirmatn-regular" value="TimeRanged">رویداد بازه‌ای</v-btn>
        </v-btn-toggle>
      </div>

      <div class="mt-100">
        <SingleDayTaskComponent v-if='selectedType == "SingleDay"' :task="componentsMap[selectedType].model()" />
        <FixedTimeTaskComponent v-if='selectedType == "FixedTime"' :task="componentsMap[selectedType].model()" />
        <TimeRangedTaskComponent v-if='selectedType == "TimeRanged"' :task="componentsMap[selectedType].model()" />
      </div>

      <div class="d-flex justify-center align-center mt-7">
        <div style="width: 3969px; height: 2.2px; background-color: #D9D9D9;"></div>
      </div>

      <div class="d-flex justify-start align-start pr-4" style="z-index: 0;">
        <button class="mt-5 text-white"
          style="width: 92px; height: 28px; border-radius: 9999px; background-color: #36ACAC; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);"
          @click="addNewTask">
          افزودن
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import arrowIcon from '../assets/arrow.svg'
import circleGroup2 from '../assets/circle-group2.svg'
import TasksList from '../components/TasksList/TasksList.vue'
import Drawer from '../components/Drawer/Drawer.vue'
import DropdownMenu from '../components/DropdownMenu/DropdownMenu.vue'
import FixedTimeTaskComponent from '../components/TaskCreator/FixedTimeTask/FixedTimeTaskComponent.vue'
import SingleDayTaskComponent from '../components/TaskCreator/SingleDayTask/SingleDayTaskComponent.vue'
import TimeRangedTaskComponent from '../components/TaskCreator/TimeRangedTask/TimeRangedTaskComponent.vue'
import { useTaskStore } from '../stores/usetaskstore'
import * as yup from 'yup'
import { singleDaySchema } from '../validations/singleDaySchema'
import { fixedTimeSchema } from '../validations/fixedTimeSchema'
import { timeRangedSchema } from '../validations/timeRangedSchema'
import type { FixedTimeTask, SingleDayTask, Task, TimeRangedTask } from '@core'
import jMoment from 'moment-jalaali'
import { v4 as uuidv4 } from 'uuid';
import { SuccessResponse } from '@core'
import { useDisplay } from 'vuetify'

const display = useDisplay()

const selectedType = ref<Task["type"]>('SingleDay')

const task = reactive<Task>({
  id: uuidv4(),
  icon: '',
  type: "SingleDay",
  title: '',
  dateOnly: new Date(),
  done: false,
  priority: 'کم',
  category: [],
  description: ''
})

watch(selectedType, (newType) => {
  task.type = newType
})

const bottom = (msg = "mismatch type") => {
  throw new Error(msg);
}

const componentsMap = {
  SingleDay: {
    component: SingleDayTaskComponent,
    schema: singleDaySchema,
    model: (): SingleDayTask => task.type == "SingleDay" ? task : bottom(),
  },
  FixedTime: {
    component: FixedTimeTaskComponent,
    schema: fixedTimeSchema,
    model: (): FixedTimeTask => task.type == "FixedTime" ? task : bottom(),
  },
  TimeRanged: {
    component: TimeRangedTaskComponent,
    schema: timeRangedSchema,
    model: (): TimeRangedTask => task.type == "TimeRanged" ? task : bottom(),
  }
}

//snackbar (Notification)
const snackbar = reactive({
  show: false,
  text: '',
  color: 'success',
  timeout: 3000,
})

function showSnackbar(text, color = 'success') {
  snackbar.text = text
  snackbar.color = color
  snackbar.show = true
}

//store

const taskStore = useTaskStore()

async function addNewTask() {
  const schema = componentsMap[selectedType.value].schema

  try {
    await schema.validate(task, { abortEarly: false })

    const taskToSaveInStore = { ...task }
    if (task.type === 'FixedTime') {
      const fixedTask = taskToSaveInStore as FixedTimeTask
      fixedTask.dateTime = jMoment(fixedTask.dateTime, 'jYYYY/jMM/jDD HH:mm').toDate()
    }
    const result = await taskStore.handleSendingTasks(taskToSaveInStore)

    if (SuccessResponse.is(result)) {

      showSnackbar('وظیفه با موفقیت افزوده شد!', 'success')

      if (task.type === 'SingleDay') {
        task.title = ''
        task.dateOnly = new Date()
        task.priority = 'کم'
        task.category = []
        task.description = ''
      } else if (task.type === 'FixedTime') {
        task.title = ''
        task.dateTime = new Date()
        task.priority = 'کم'
        task.category = []
        task.description = ''
        task.reminder = 0
      } else {
        task.title = ''
        task.startsAt = new Date()
        task.endsAt = new Date()
        task.reputation = []
        task.priority = 'کم'
        task.category = []
        task.description = ''
      }
    } else {
      console.log("fail", result)
      showSnackbar(result.message || 'خطایی رخ داده است.', 'error')
    }

  } catch (err) {
    if (err instanceof yup.ValidationError) {
      err.errors.forEach(message => {
        showSnackbar(message, 'error')
      })
    }
  }
}

watch(selectedType, (newType) => {
  task.type = newType

  if (newType === "TimeRanged") {
    if (!(task as TimeRangedTask).reputation) {
      (task as TimeRangedTask).reputation = []
    }
    if (!(task as TimeRangedTask).startsAt) {
      (task as TimeRangedTask).startsAt = new Date()
    }
    if (!(task as TimeRangedTask).endsAt) {
      (task as TimeRangedTask).endsAt = new Date()
    }
  } else if (newType === "FixedTime") {
    if (!(task as FixedTimeTask).reminder) {
      (task as FixedTimeTask).reminder = 0
    }
    if (!(task as FixedTimeTask).dateTime) {
      (task as FixedTimeTask).dateTime = new Date()
    }
  }
})


watch(selectedType, val => {
  console.log('selectedType changed ->', val)
})
</script>

<style scoped>

.tasks-container {
  position: absolute;
  top: 42%;
  left: 50%; 
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  align-items: flex-end; 
  width: 100%; 
  z-index: 50;
}

.transparent-input>>>.v-field {
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
}

.transparent-input>>>.v-field__overlay {
  background-color: transparent !important;
}

.transparent-input>>>.v-input__control {
  border: none !important;
  box-shadow: none !important;
}

.transparent-input>>>input {
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  direction: rtl !important;
  text-align: right !important;
}

.transparent-input>>>input:focus {
  outline: none !important;
  box-shadow: none !important;
}

.custom-toggle .v-btn {
  background: transparent !important;
  color: black;
  box-shadow: none !important;
  border-radius: 0 !important;
  min-width: 120px;
  position: relative;
}

.custom-toggle .v-btn.v-btn--active {
  color: #2ABEBE !important;
}

.custom-toggle .v-btn.v-btn--active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  width: 100%;
  background-color: #2ABEBE;
  border-radius: 2px 2px 0 0;
}

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.vazirmatn-semibold {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 600;
}

.mt-100 {
  margin-top: 110px;
}
</style>
