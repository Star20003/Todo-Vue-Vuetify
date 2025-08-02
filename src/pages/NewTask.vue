<template>
    <div class="!pb-[113px]">
        <div class="relative bg-[#C7F3F3] min-h-[350px] rounded-b-3xl ">
            <img :src="circleGroup2" alt="circleGroup2" class="absolute top-[-8px] left-0 w-[250px] z-10 fade-in"/>

            <router-link to="/welcome">
            <img :src="arrowIcon" class="arrow-bounce absolute ml-10 z-20" alt="arrowIcon" width="34" height="71" style="margin-top: 76px;"/>
            </router-link>

            <div class="absolute fade-in z-40" style="top: 55px; right: 70px;">
                <v-img :src="bgImg5" alt="bgImg5" width="244" height="219"/>
            </div>

            <div class="absolute fade-in delay-100 z-30" style="top: 77px; right: 20px">
                <img :src="menu" alt="menu" width="25px" height="25px"/>
            </div>

            <div class="absolute fade-in-up delay-200 z-60" style="top: 122px; left: 37px">
                <span class="text-md font-semibold !drop-shadow-2xl !text-shadow-xl">Tasks List</span>
            </div>

            <div class="absolute fade-in-up delay-300 z-50" style="top: 145px; left: 35px">
                <TasksList />
            </div>
        </div>
        <div class="d-flex justify-between align-center !mt-[150px] px-4 fade-in-up delay-400">
            <div class="d-flex justify-center align-center transition-all duration-300 ease-out">
                <div class="w-2 h-2 bg-[#36ACAC] rounded-full"></div>
                <input 
                    class="!w-[px] ml-3 !h-5 !focous: outline-none transition-all duration-200 ease-in-out" 
                    placeholder="Enter Your Task Here..."
                    v-model="task.title"
                    />
            </div>
            <div class="d-flex justify-center align-center fade-in-up delay-500">

              <TimePicker v-model="task.time" />

                <div class="flex flex-col !ml-3 rounded-full overflow-hidden bg-[#36ACAC] text-[#175858] text-sm font-medium shadow transition-all duration-300">
                    <button
                        class="py-1 px-2 focus:outline-none transition-colors"
                        :class="{ 'bg-[#2bbaba] text-white': task.period === 'AM' }"
                        @click="task.period = 'AM'"
                        >AM
                    </button>
                    <button
                        class="py-1 px-2 focus:outline-none transition-colors"
                        :class="{ 'bg-[#2bbaba] text-white': task.period === 'PM' }"
                        @click="task.period = 'PM'"
                        >PM
                    </button>
                    <div class="absolute !w-[37px] !h-[1.7px] !bg-[#175858] !top-[49%]"></div>
                </div>
            </div>
        </div>
        <div class="d-flex justify-center align-center mt-3 fade-in-up delay-600">
            <div class="!w-[399px] h-[2.2px] !bg-[#D9D9D9]"> </div>
        </div>
        <div class="d-flex justify-center align-center !pr-4 fade-in-up delay-700 relative" style="z-index: 10;">
            <button class="!w-[92px] mt-5 !h-[25px] !rounded-full !bg-[#36ACAC] d-flex justify-center align-center text-white fade-in-up delay-700"
            @click="addNewTask"
            >Add
        </button>
        </div>
    </div>
</template>

<script setup>
import bgImg5 from '../assets/bg-img5.svg'
import circleGroup2 from '../assets/circle-group2.svg'
import arrowIcon from '../assets/arrow.svg'
import TasksList from '../components/TasksList/TasksList.vue'
import menu from '../assets/menu.svg'
import TimePicker from '../components/TimePicker/TimePicker.vue'
import { reactive } from 'vue'

const task = reactive({
  title: '',
  time: '00:00',
  period: 'AM'
})

// Store
import { useTaskStore } from '../stores/usetaskstore.ts'
const taskStore = useTaskStore()

function addNewTask() {
  if (task.title.trim() !== '') {
    taskStore.addTask({ ...task })
    task.title = ''
    task.time = '00:00'
    task.period = 'AM'
  }
}
</script>


<style>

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

.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
  opacity: 0;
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