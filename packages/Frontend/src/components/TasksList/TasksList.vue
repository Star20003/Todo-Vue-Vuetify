<template>
  <div class="d-flex justify-center flex-column align-center mt-3">
    <div class="glass-card" :style="{
      backgroundColor: cardBackgroundColor,
      minHeight: '250px',
      maxHeight: cardHeight + 'px',
      transition: 'max-height 0.3s ease'
    }">

      <div class="d-flex justify-space-between align-center mb-1 px-3">
        <div class="filter-chip-container" v-if="props.filterChips">
          <div class="filter-chip" :class="{ 'active': activeFilter === option.value }"
            v-for="(option, index) in filterOptions" :key="index" @click="applyFilter(option.value)">
            {{ option.label }}
          </div>
        </div>
        <h5 v-else class="vazirmatn-regular" style="font-size: 0.875rem; font-weight: 600 !important;">لیست وظایف</h5>
        <router-link to="/todo/newtask" v-if="props.plusButton">
          <v-img :src="plus" alt="plusbutton" width="18" height="18" />
        </router-link>
      </div>

      <div class="d-flex justify-center align-center">
        <div style="
          background-color: #D9D9D9;
          margin-top: 4px;
          border-radius: 9999px;
          width: 304px;
          height: 2px;
        "></div>
      </div>
      <RemoteDataView :remoteData="remoteFilteredTasks" v-if="props.filterChips">
        <template #default="{ data = [] }">
          <ul v-if="data.length > 0" class="task-list"
            :style="{ maxHeight: cardHeight - 180 + 'px', transition: 'max-height 0.4s ease' }">
            <li v-for="(task, index) in data" :key="index" class="d-flex align-center"
              style="gap: 12px; cursor: pointer;">
              <v-checkbox v-model="task.done" hide-details density="compact" color="#289e9d"
                @change="debouncedSendTaskStatus(task)"></v-checkbox>
              <SingleDayTaskCard v-if="task.type === 'SingleDay'" :task='task' />
              <FixedTimeTaskCard v-else-if="task.type === 'FixedTime'" :task='task' />
              <TimeRangedTaskCard v-else-if="task.type === 'TimeRanged'" :task='task' />
            </li>
          </ul>
          <div v-else class="d-flex justify-center align-center flex-column" style="height: 150px; gap: 8px;">
            <p class="vazirmatn-regular">هیچ کاری موجود نیست ✨</p>
          </div>
          <div class="btn">
            <v-btn class="show-more-btn" @click="ExpandModel">
              <v-icon>{{ arrowIcon }}</v-icon>
            </v-btn>
            <v-icon color="#289e9d" size="28" style="margin-right: 112px;" @mousedown="onDragStart"
              @touchstart.prevent="onDragStart">mdi-drag-horizontal</v-icon>
          </div>
        </template>
      </RemoteDataView>
      <RemoteDataView :remoteData="remoteTasks" v-else>
        <template #default="{ data = [] }">
          <ul v-if="data.length > 0" class="task-list"
            :style="{ maxHeight: cardHeight - 180 + 'px', transition: 'max-height 0.4s ease' }">
            <li v-for="(task, index) in data" :key="index" class="d-flex align-center"
              style="gap: 12px; cursor: pointer;">
              <v-checkbox v-model="task.done" hide-details density="compact" color="#289e9d"
                @change="debouncedSendTaskStatus(task)"></v-checkbox>
              <SingleDayTaskCard v-if="task.type === 'SingleDay'" :task='task' />
              <FixedTimeTaskCard v-else-if="task.type === 'FixedTime'" :task='task' />
              <TimeRangedTaskCard v-else-if="task.type === 'TimeRanged'" :task='task' />
            </li>
          </ul>
        </template>
      </RemoteDataView>
    </div>
  </div>
</template>


<script setup lang="ts">
import SingleDayTaskCard from '../TaskCard/SingleDayTaskCard/SingleDayTaskCard.vue'
import FixedTimeTaskCard from '../TaskCard/FixedTimeTaskCard/FixedTimeTaskCard.vue'
import TimeRangedTaskCard from '../TaskCard/TimeRangedTaskCard/TimeRangedTaskCard.vue'
import plus from '../../assets/plus.svg'
import { debounce } from 'lodash';
import type { Task, FilterOptionsType } from '@core'
import { useTaskStore } from '../../stores/usetaskstore.ts'
import RemoteDataView from '../RemoteDataView/RemoteDataView.vue';
import { RemoteData } from '../../class/RemoteData.ts'
import { ref, watch } from 'vue'

const expanded = ref(false)
const cardHeight = ref(350)
const isDragging = ref(false)
const startY = ref(0)
const startHeight = ref(0)
const draggedOnce = ref(false)

function ExpandModel() {
  cardHeight.value = cardHeight.value === 350 ? 600 : 350
  expanded.value = !expanded.value
}

import { computed } from 'vue'

const arrowIcon = computed(() => {
  return cardHeight.value > 350 ? 'mdi-arrow-up' : 'mdi-arrow-down'
})

const cardBackgroundColor = computed(() => {
  return cardHeight.value > 350 ? '#fff' : 'rgba(255, 255, 255, 0.2)'
})

function onDragStart(e: MouseEvent | TouchEvent) {
  isDragging.value = true
  startHeight.value = cardHeight.value
  draggedOnce.value = true
  startY.value = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY

  window.addEventListener('mousemove', onDragMove)
  window.addEventListener('mouseup', onDragEnd)
  window.addEventListener('touchmove', onDragMove)
  window.addEventListener('touchend', onDragEnd)
}

function onDragMove(e: MouseEvent | TouchEvent) {
  if (!isDragging.value) return

  const currentY = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY
  const delta = currentY - startY.value
  cardHeight.value = Math.max(350, startHeight.value + delta)
}

function onDragEnd() {
  isDragging.value = false

  window.removeEventListener('mousemove', onDragMove)
  window.removeEventListener('mouseup', onDragEnd)
  window.removeEventListener('touchmove', onDragMove)
  window.removeEventListener('touchend', onDragEnd)
}

const filterOptions: FilterOptionsType[] = [
  { label: "همه", value: "all" },
  { label: "امروز", value: "today" },
  { label: "انجام نشده", value: "undone" },
  { label: "اولویت بالا", value: "highPriority" },
  { label: "رویداد روزانه", value: "singleday" }
]

const activeFilter = ref('all')

const props = defineProps<{
  plusButton: boolean
  filterChips: boolean
}>()

const taskStore = useTaskStore()
const remoteTasks = RemoteData.mk(taskStore.handleloadingTasks)
const remoteFilteredTasks = RemoteData.mk(() => taskStore.fetchFilteredTasks(activeFilter.value))

function applyFilter(filter: string) {
  activeFilter.value = filter
  remoteFilteredTasks.run()
}

async function sendTaskStatus(task: Task): Promise<void> {
  const result = await taskStore.handleSendingTasks(task)
  if (!result.success) {
    console.log('Error sending task status:', result.message)
  }
}

const debouncedSendTaskStatus = debounce(sendTaskStatus, 500)

function toggleTask(task: Task): void {
  task.done = !task.done
  debouncedSendTaskStatus(task)
}

watch(
  () => taskStore.tasks.length,
  () => {
    remoteTasks.run()
    remoteFilteredTasks.run()
  }
)

</script>

<style scoped>
.vazirmatn-semibold {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 600;
}

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.task-list {
  margin-top: 7px;
  max-height: 180px;
  overflow-y: auto;
  padding-right: 5px;
  direction: rtl;
}

.task-list::-webkit-scrollbar {
  width: 8px;
  height: 10px;
}

.task-list::-webkit-scrollbar-track {
  background: rgba(40, 158, 157, 0.1);
  border-radius: 10px;
  margin-top: 20px;
  margin-bottom: 20px;
}

.task-list::-webkit-scrollbar-thumb {
  background-color: #289e9d;
  border-radius: 10px;
  border: 2px solid rgba(40, 158, 157, 0.3);
}

.glass-card {
  width: 363px;
  border-radius: 16px;
  padding: 8px 16px;
  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(0.5px);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(0.5px);
  -webkit-backdrop-filter: blur(0.5px);
  border-radius: 16px;
}

.btn {
  display: flex;
  justify-content: start;
  align-items: center;
}

.title {
  font-size: 0.875rem;
  font-weight: 600 !important;
}

.divider {
  background-color: #d9d9d9;
  margin-top: 4px;
  border-radius: 9999px;
  width: 304px;
  height: 2px;
  margin: auto;
}

.task-list {
  max-height: 180px;
  overflow-y: auto;
  padding-right: 5px;
  direction: rtl;
}

.filter-chip-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  flex-wrap: wrap;
}

.filter-chip {
  padding: 3px 8px;
  border-radius: 9999px;
  background: rgba(40, 158, 157, 0.15);
  border: 1px solid rgba(40, 158, 157, 0.4);
  color: #289e9d;
  font-size: 0.7rem;
  font-family: 'Vazirmatn', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-chip.active {
  background: #289e9d;
  color: white;
  border-color: #289e9d;
}

.filter-chip:hover {
  background: #6dc2c1;
  color: white;
  border-color: #6dc2c1;
}

.task-container {
  margin-top: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: calc(100vh - 250px);
}

.show-more-btn {
  background-color: #289e9d;
  color: white;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  min-width: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.show-more-btn:hover {
  background-color: #1f7f7d;
  transform: translateY(-2px);
}
</style>
