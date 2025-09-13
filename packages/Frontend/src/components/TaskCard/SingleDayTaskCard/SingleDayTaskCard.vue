<template>
    <div class="task-card SingleDay w-100 ml-3">
        <div class="task-type-icon">
            <v-icon color="#289e9d">mdi-calendar</v-icon>
        </div>
        <TaskTitle :title="props.task.title" :done="props.task.done" :priority="props.task.priority"></TaskTitle>
        <div class="task-detail">
            <v-icon small color="gray">mdi-calendar-blank</v-icon>
            <span class="vazirmatn-regular">
                {{ new Date(props.task.dateOnly).toLocaleDateString('fa-IR', {
                    year: 'numeric', month: 'long', day:
                        'numeric'
                }) }}
            </span>
        </div>
        <div class="flex flex-column">
            <div class="d-flex ga-1">
                <div class="vazirmatn-regular category-circle" v-for="(option, index) in props.task.category" :key="index">{{
                    option }}</div>
            </div>
            <div v-if="task.description" class="d-flex align-center mt-2" style="gap: 4px;">
                <v-icon x-small color="gray">mdi-information-outline</v-icon>
                <span class="vazirmatn-regular" style="font-size: 0.75rem;">{{ props.task.description }}</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { SingleDayTask } from '@core';
import TaskTitle from '../TaskTitle/TaskTitle.vue';

const props = defineProps<{
  task: SingleDayTask
}>()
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

.task-detail {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.85rem;
  color: gray;
}

.category-circle {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 0.7rem;
  color: #289e9d;
  background-color: rgba(40, 158, 157, 0.15);
  backdrop-filter: blur(2px);
}

.SingleDay {
  background-color: rgba(40, 158, 157, 0.15);
  border: 1px solid rgba(40, 158, 157, 0.4);
}
</style>