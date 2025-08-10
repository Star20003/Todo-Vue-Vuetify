<template>
  <div class="d-flex justify-center align-center mt-3">
    <div
      class="glass-card"
      style="
        width: 363px;
        height: 246px;
        border-radius: 16px;
        padding-top: 8px;
        padding-left: 16px;
        padding-right: 16px;
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.4);
      "
    >
      <div class="d-flex justify-space-between align-center mb-1 px-3">
        <router-link to="/todo/newtask">
          <v-img :src="plus" alt="plusbutton" width="18" height="18" />
        </router-link>
        <h5 class="Amiri-semibold" style="font-size: 0.875rem; font-weight: 600 !important;">لیست وظایف امروز</h5>
      </div>

      <div class="d-flex justify-center align-center">
        <div
          style="
            background-color: #D9D9D9;
            margin-top: 4px;
            border-radius: 9999px;
            width: 304px;
            height: 2px;
          "
        ></div>
      </div>

      <ul class="task-list">
        <li
          v-for="(task, index) in taskStore.tasks"
          :key="index"
          class="d-flex align-center"
          style="gap: 12px; cursor: pointer;"
        >
          <div
            @click="task.done = !task.done"
            :style="task.done
              ? 'width: 14px; height: 14px; background-color: #88E5E5; border: 2px solid black; border-radius: 4px; transition: all 0.2s;'
              : 'width: 14px; height: 14px; background-color: transparent; border: 1px solid black; border-radius: 4px; transition: all 0.2s;'"
          ></div>

          <!-- SingleDay -->
          <template v-if="task.type === 'SingleDay'">
            <div class="task-card SingleDay w-100 ml-3" :style="task.done ? doneStyle : undoneStyle">
              <div class="task-type-icon">
                <v-icon color="#289e9d">mdi-calendar</v-icon>
              </div>
              <span class="task-title Amiri-semibold">{{ task.title }}</span>
              <div class="task-detail">
                <v-icon small color="gray">mdi-calendar-blank</v-icon>
                <span class="vazirmatn-regular">
                  {{ new Date(task.dateOnly).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }) }}
                </span>
              </div>
            </div>
          </template>

          <!-- FixedTime -->
          <template v-else-if="task.type === 'FixedTime'">
            <div class="task-card FixedTime w-100 ml-3" :style="task.done ? doneStyle : undoneStyle">
              <div class="task-type-icon">
                <v-icon color="#2196f3">mdi-clock</v-icon>
              </div>
              <span class="task-title Amiri-semibold">{{ task.title }}</span>
              <div class="task-detail">
                <v-icon small color="gray">mdi-calendar-blank</v-icon>
                <span>
                  {{ new Date(task.dateTime).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }) }}
                </span>
              </div>
              <div class="task-detail">
                <v-icon small color="gray">mdi-clock-outline</v-icon>
                <span class="vazirmatn-regular">
                  {{ new Date(task.dateTime).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }}
                </span>
              </div>
            </div>
          </template>

          <!-- TimeRanged -->
          <template v-else-if="task.type === 'TimeRanged'">
            <div class="task-card TimeRanged w-100 ml-3" :style="task.done ? doneStyle : undoneStyle">
              <div class="task-type-icon">
                <v-icon color="#607d8b">mdi-timer-sand</v-icon>
              </div>
              <span class="task-title Amiri-semibold">{{ task.title }}</span>
              
              <div class="task-detail">
                <v-icon small color="gray">mdi-calendar-range</v-icon>
                <span class="vazirmatn-regular">
                  {{ new Date(task.startsAt).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }) }}
                  تا
                  {{ new Date(task.endsAt).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }) }}
                </span>
              </div>

              <div class="task-detail">
                <v-icon small color="gray">mdi-clock-outline</v-icon>
                <span class="vazirmatn-regular">
                  {{ new Date(task.startsAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }}
                  تا
                  {{ new Date(task.endsAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }}
                </span>
              </div>
            </div>
          </template>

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

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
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

.task-card {
  position: relative;
  padding: 10px 12px;
  border-radius: 10px;
  margin-bottom: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.task-type-icon {
  position: absolute;
  top: 8px;
  left: 8px;
}

.task-title {
  font-weight: 600;
}

.task-detail {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.85rem;
  color: gray;
}

.SingleDay {
  background-color: rgba(40, 158, 157, 0.15);
  border: 1px solid rgba(40, 158, 157, 0.4);
}

.FixedTime {
  background-color: rgba(33, 150, 243, 0.15);
  border: 1px solid rgba(33, 150, 243, 0.4);
}

.TimeRanged {
  background-color: rgba(96, 125, 139, 0.15);
  border: 1px solid rgba(96, 125, 139, 0.4);
}


</style>
