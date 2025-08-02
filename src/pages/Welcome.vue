<template>
  <div class="pb-12">
    <div class="relative bg-[#C7F3F3] min-h-[350px] rounded-b-3xl overflow-hidden">

      <img :src="circleGroup2" alt="circleGroup2" class="absolute top-[-8px] left-0 w-[250px] z-10" />

      <router-link to="/">
        <img
          :src="arrowIcon"
          class="absolute ml-10 z-20 arrow-bounce"
          alt="arrowIcon"
          width="34"
          height="71"
          style="margin-top: 80px;"
        />
      </router-link>

      <div class="absolute z-30" style="top: 77px; right: 20px">
        <img :src="menu" alt="menu" width="25px" height="25px" />
      </div>

      <div
        class="absolute left-1/2 transform -translate-x-1/2 z-30 !rounded-full !bg-white !w-[125px] !h-[125px] border-[2px] flex items-center justify-center"
        style="top: 120px; border-color: #2e9898; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);"
      >
        <input
          type="file"
          accept="image/*"
          @change="selectImage"
          class="absolute inset-0 opacity-0 cursor-pointer z-10"
        />
        <v-img
          :src="imageUrl"
          cover
          class="w-full h-full !rounded-full !object-cover !absolute !bottom-[3px]"
        />
      </div>

      <div
        class="absolute w-full flex justify-center"
        style="top: 255px; left: 0; z-index: 40;"
      >
        <span
          class="!text-[#13A9A9] font-semibold text-xl fade-up delay-100 !mt-[38px]"
        >
          welcome {{ userStore.currentUser?.fullName || 'Guest' }}
        </span>
      </div>

      <div style="margin-top: 140px; margin-right: 70px !important;">
        <v-img :src="bgImg4" alt="bgImg4" width="180" height="184"/>
      </div>
    </div>

    <div class="d-flex justify-end align-end mr-6 fade-up delay-200">
      <span class="mt-5 text-md font-semibold drop-shadow-2xl text-shadow-xl">{{ greeting }}</span>
    </div>

    <div class="d-flex justify-center align-center mt-5 fade-up delay-300">
      <Clock />
    </div>

    <div class="d-flex justify-start align-start !pl-12 mt-5 fade-up delay-400">
      <span class="mt-5 text-md font-semibold drop-shadow-2xl text-shadow-xl">Tasks List</span>
    </div>

    <div class="fade-up delay-500">
      <TasksList />
    </div>
  </div>
</template>

<script setup>
import circleGroup2 from '../assets/circle-group2.svg'
import arrowIcon from '../assets/arrow.svg'
import bgImg4 from '../assets/bg-img4.svg'
import user from '../assets/user.png'
import menu from '../assets/menu.svg'
import Clock from '../components/Clock/Clock.vue'
import TasksList from '../components/TasksList/TasksList.vue'
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/useuserstore.ts'
const userStore = useUserStore();

const imageUrl = ref(user)

function selectImage(event) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()

  reader.onload = () => {
    imageUrl.value = reader.result
  }

  reader.readAsDataURL(file)
}

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) {
    return 'Good morning'
  } else if (hour >= 12 && hour < 18) {
    return 'Good afternoon'
  } else {
    return 'Good evening'
  }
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

@keyframes fadeUp {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.arrow-bounce {
  animation: bounce 2s infinite ease-in-out;
}

.fade-up {
  animation: fadeUp 0.8s ease-out forwards;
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

</style>
