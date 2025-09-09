<template v-else-if="task.type === 'TimeRanged'">
    <div class="task-card TimeRanged w-100 ml-3">
        <div class="task-type-icon">
            <v-icon color="#607d8b">mdi-timer-sand</v-icon>
        </div>
        <TaskTitle :title="props.task.title" :done="props.task.done" :priority="props.task.priority"></TaskTitle>
        <div class="task-detail">
            <v-icon small color="gray">mdi-calendar-range</v-icon>
            <span class="vazirmatn-regular">
                {{ new Date(props.task.startsAt).toLocaleDateString('fa-IR', {
                    year: 'numeric', month: 'long', day:
                        'numeric'
                }) }}
                تا
                {{ new Date(task.endsAt).toLocaleDateString('fa-IR', {
                    year: 'numeric', month: 'long', day: 'numeric'
                }) }}
            </span>
        </div>
        <div class="task-detail">
            <v-icon small color="gray">mdi-clock-outline</v-icon>
            <span class="vazirmatn-regular">
                {{ new Date(props.task.startsAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }}
                تا
                {{ new Date(props.task.endsAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }}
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
        <div class="repetition-timeline">
            <div v-for="(day, index) in ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']" :key="index"
                :class="['timeline-day', Array.isArray(props.task.reputation) && props.task.reputation.includes(index) ? 'active' : 'inactive']">
                {{ day }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { TimeRangedTask } from '@core';
import TaskTitle from '../TaskTitle/TaskTitle.vue';

const props = defineProps<{
  task: TimeRangedTask
}>()

</script>

<style>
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

.repetition-timeline {
  display: flex;
  gap: 4px;
  margin-top: 4px;
  justify-content: flex-start;
}

.timeline-day {
  width: 20px;
  height: 20px;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid #ccc;
  color: #888;
  transition: all 0.2s;
}

.timeline-day.active {
  background-color: #80D0D0;
  color: white;
  border-color: #80D0D0;
}

.timeline-day.inactive {
  background-color: transparent;
  color: #aaa;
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

.TimeRanged {
    background-color: rgba(96, 125, 139, 0.15);
    border: 1px solid rgba(96, 125, 139, 0.4);
}
</style>
