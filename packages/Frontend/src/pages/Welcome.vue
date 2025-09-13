<template>
  <div class="pb-12">
    <div class="relative"
      style="background-color: #C7F3F3; min-height: 350px; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; overflow: hidden;">
      <img :src="circleGroup2" alt="circleGroup2" class="position-absolute"
        style="left: 36.4%; width: 250px; z-index: 10;" />

      <router-link to="/">
        <v-img :src="arrowIcon" alt="arrowIcon" width="34" height="71" class="position-absolute"
          style="margin-right: 355px; margin-top: 65px; z-index: 20;" />
      </router-link>

      <div class="position-absolute" style="top: 85px; right: 38%; z-index: 30;">
        <Drawer v-if="display.mobile.value"></Drawer>
        <DropdownMenu v-else></DropdownMenu>
      </div>

      <div class="position-absolute d-flex align-center justify-center"
        style="top: 120px; left: 50%; transform: translateX(-50%); width: 125px; height: 125px; border-radius: 9999px; background: white; border: 2px solid #2e9898; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25); z-index: 30;">
        <input type="file" accept="image/*" @change="selectImage" class="position-absolute"
          style="inset: 0; opacity: 0; cursor: pointer; z-index: 10;" />
        <v-img :src="imageUrl" cover class="position-absolute"
          style="width: 100%; height: 100%; border-radius: 9999px; object-fit: cover; bottom: 3px;" />
      </div>

      <div class="position-absolute d-flex justify-center" style="top: 255px; left: 0; width: 100%; z-index: 40;">
        <span class="font-weight-semibold text-h6 vazirmatn-regular" style="color: #13A9A9; margin-top: 38px;">
          خوش آمدی {{ userStore.currentUser?.fullName || 'مهمان' }}
        </span>
      </div>

      <div style="margin-top: 140px; margin-right: 250px;">
        <v-img :src="bgImg4" alt="bgImg4" width="180" height="184" />
      </div>
    </div>

    <div class="d-flex justify-start align-start" style="margin-right: 24px;">
      <span class="mt-5 ml-4 text-caption text-shadow-xl vazirmatn-regular" style="font-size: 22px !important;">
        {{ greeting }}
      </span>
    </div>

    <div class="d-flex justify-center align-center mt-5">
      <Clock />
    </div>

    <div class="mt-10">
      <TasksList :plus-button="true" :filter-chips="false" />
    </div>
  </div>
</template>

<script setup>
import circleGroup2 from '../assets/circle-group2.svg'
import arrowIcon from '../assets/arrow.svg'
import bgImg4 from '../assets/bg-img4.svg'
import user from '../assets/user.png'
import Clock from '../components/Clock/Clock.vue'
import TasksList from '../components/TasksList/TasksList.vue'
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/useuserstore.ts'
import Drawer from '../components/Drawer/Drawer.vue'
import DropdownMenu from '../components/DropdownMenu/DropdownMenu.vue'
import { useDisplay } from 'vuetify'

const userStore = useUserStore();

const display = useDisplay()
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
    return 'صبح بخیر'
  } else if (hour >= 12 && hour < 18) {
    return 'ظهر بخیر'
  } else {
    return 'عصر بخیر'
  }
})
</script>

<style scoped>
.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.vazirmatn-semibold {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 600;
}
</style>
