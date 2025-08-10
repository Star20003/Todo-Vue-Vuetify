<template>
    <v-snackbar
    v-model="snackbar.show"
    :timeout="snackbar.timeout"
    :color="snackbar.color"
    top
    right
    elevation="5"
  >
    {{ snackbar.text }}
    <template #actions>
      <v-btn
        text
        color="white"
        @click="snackbar.show = false"
      >
        بستن
      </v-btn>
    </template>
  </v-snackbar>
  <div style="padding-bottom: 80px !important;">
    <div class="position-relative" style="background-color: #C7F3F3; min-height: 350px; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px;">
      <img :src="circleGroup2" alt="circleGroup2" class="position-absolute fade-in" style="top: -8px; left: 0; width: 250px; z-index: 10;" />

      <router-link to="/welcome">
        <v-img
          :src="arrowIcon"
          alt="arrowIcon"
          width="34"
          height="71"
          class="position-absolute arrow-bounce"
          style="margin-left: 40px; margin-top: 70px; z-index: 20;"
        />
      </router-link>

      <div class="position-absolute fade-in" style="top: 55px; right: 70px; z-index: 40;">
        <v-img :src="bgImg5" alt="bgImg5" width="244" height="219" />
      </div>

      <div class="position-absolute" style="top: 83px; right: 20px; z-index: 30;">
        <v-img :src="menu" alt="menu" width="25" height="25" />
      </div>

      <div class="position-absolute fade-in-up delay-200" style="top: 120px; left: 310px; z-index: 60;">
        <span class="text-subtitle-1 font-weight-semibold text-shadow-xl Amiri-semibold" style="font-size: 16px !important; font-weight: 700 !important;">فهرست کارها</span>
      </div>

      <div class="position-absolute fade-in-up delay-300" style="top: 145px; left: 35px; z-index: 50;">
        <TasksList />
      </div>
    </div>

    <div>
      <div class="d-flex justify-center align-center mt-100">
        <v-btn-toggle v-model="selectedType" mandatory class="custom-toggle">
          <v-btn class="Amiri-semibold" value="TimeRanged">رویداد بازه‌ای</v-btn>
          <v-btn class="Amiri-semibold" value="FixedTime">رویداد زمان‌دار</v-btn>
          <v-btn class="Amiri-semibold" value="SingleDay">رویداد روزانه</v-btn>
        </v-btn-toggle>
      </div>

      <div class="mt-100">
        <component :is="currentComponent" :task="getTaskForSelectedType()" />
      </div>

      <div class="d-flex justify-center align-center mt-7">
        <div style="width: 399px; height: 2.2px; background-color: #D9D9D9;"></div>
      </div>

      <div class="d-flex justify-end align-end pr-4" style="z-index: 0;">
        <button
          class="mt-5 text-white"
          style="width: 92px; height: 28px; border-radius: 9999px; background-color: #36ACAC; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);"
          @click="addNewTask"
        >
          افزودن
      </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue'
import arrowIcon from '../assets/arrow.svg'
import circleGroup2 from '../assets/circle-group2.svg'
import menu from '../assets/menu.svg'
import bgImg5 from '../assets/bg-img5.svg'
import TasksList from '../components/TasksList/TasksList.vue'
import FixedTimeTask from '../components/TaskCreator/FixedTimeTask/FixedTimeTask.vue'
import SingleDayTask from '../components/TaskCreator/SingleDayTask/SingleDayTask.vue'
import TimeRangedTask from '../components/TaskCreator/TimeRangedTask/TimeRangedTask.vue'
import { useTaskStore } from '../stores/usetaskstore' 

const selectedType = ref('SingleDay')

const singleDayTask = reactive({
  type: 'SingleDay',
  title: '',
  dateOnly: new Date(),
  done: false
})

const fixedTimeTask = reactive({
  type: 'FixedTime',
  title: '',
  dateTime: new Date(),
  period: 'صبح',
  done: false
})

const timeRangedTask = reactive({
  type: 'TimeRanged',
  title: '',
  startsAt: new Date(),
  endsAt: new Date(),
  done: false
})

const componentsMap = {
  SingleDay: SingleDayTask,
  FixedTime: FixedTimeTask,
  TimeRanged: TimeRangedTask
}

const currentComponent = computed(() => componentsMap[selectedType.value])

function getTaskForSelectedType() {
  if (selectedType.value === 'SingleDay') return singleDayTask
  if (selectedType.value === 'FixedTime') return fixedTimeTask
  return timeRangedTask
}

// snackbar (Notification)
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

// store
const taskStore = useTaskStore()

async function addNewTask() {
  let taskToSaveInStore
  if (selectedType.value === 'SingleDay') {
    taskToSaveInStore = { ...singleDayTask }
  } else if (selectedType.value === 'FixedTime') {
    taskToSaveInStore = { ...fixedTimeTask }
  } else {
    taskToSaveInStore = { ...timeRangedTask }
  }

  taskStore.addTask(taskToSaveInStore)

  const results = await taskStore.handleSendingTasks()

  results.forEach((res, i) => {
    if (res.success) {
      showSnackbar(`تسک شماره ${i + 1}: ${res.message}`, 'success')
    } else {
      showSnackbar(`تسک شماره ${i + 1}: ${res.message}`, 'error')
    }
  })

  if (selectedType.value === 'SingleDay') {
    singleDayTask.title = ''
    singleDayTask.dateOnly = new Date()
  } else if (selectedType.value === 'FixedTime') {
    fixedTimeTask.title = ''
    fixedTimeTask.dateTime = new Date()
    fixedTimeTask.period = 'صبح'
  } else {
    timeRangedTask.title = ''
    timeRangedTask.startsAt = new Date()
    timeRangedTask.endsAt = new Date()
  }
}

watch(selectedType, val => {
  console.log('selectedType changed ->', val)
})
</script>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  0% {
    opacity: 0;
    transform: translateX(-20px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

.transparent-input >>> .v-field {
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
}

.transparent-input >>> .v-field__overlay {
  background-color: transparent !important;
}

.transparent-input >>> .v-input__control {
  border: none !important;
  box-shadow: none !important;
}

.transparent-input >>> input {
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  direction: rtl !important;
  text-align: right !important; 
}

.transparent-input >>> input:focus {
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

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
  opacity: 0;
}

.mt-100{
  margin-top: 100px;
}

.arrow-bounce {
  animation: bounce 2s infinite ease-in-out;
}

.fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}

.fade-in-left {
  animation: fadeInLeft 0.6s ease-out forwards;
  opacity: 0;
}

.delay-100 {
  animation-delay: 0.1s;
}
.delay-200 {
  animation-delay: 0.2s;
}
.delay-300 {
  animation-delay: 0.3s;
}
.delay-400 {
  animation-delay: 0.4s;
}
.delay-500 {
  animation-delay: 0.5s;
}
.delay-600 {
  animation-delay: 0.6s;
}
.delay-700 {
  animation-delay: 0.7s;
}
</style>
