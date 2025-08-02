<template>
  <div class="d-flex justify-center align-center mt-3">
    <div class="w-[363px] h-[246px] rounded-2xl pt-2 px-4 glass-card shadow-md border border-white/40">
      <div class="d-flex justify-between align-center mb-2">
        <h5 class="text-sm font-medium">Daily Tasks</h5>
        <router-link to="/todo/newtask">
          <v-img :src="plus" alt="plusbutton" width="18px" height="18px" />
        </router-link>
      </div>

      <div class="d-flex justify-center align-center">
        <div class="bg-[#D9D9D9] mt-1 rounded-full" style="width: 304px; height: 2px;"></div>
      </div>

      <ul class="mt-4">
        <li v-for="(task, index) in taskStore.tasks" :key="index" class="flex items-center gap-3 cursor-pointer">
          <div
            class="w-[14px] h-[14px] border border-black rounded-sm transition-all duration-200"
            :class="task.done ? 'bg-[#88E5E5] border-[2px]' : 'bg-transparent border-[1px]'"
            @click="task.done = !task.done"
          ></div>
          <span class="text-[16px] font-light transition-all duration-200"
                :class="task.done ? 'line-through text-gray-500' : ''">
            {{ task.title }} by {{ task.time }} {{ task.period }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import plus from '../../assets/plus.svg'
import { useTaskStore } from '../../stores/usetaskstore.ts'

const taskStore = useTaskStore()

</script>

<style scoped>
.glass-card {
  background-color: rgba(255, 255, 255, 0.2); 
  backdrop-filter: blur(0.5px);               
  -webkit-backdrop-filter: blur(0.5px);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1); 
  border-radius: 16px;
}
</style>
