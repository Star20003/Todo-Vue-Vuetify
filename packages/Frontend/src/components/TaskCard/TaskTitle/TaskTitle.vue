<template>
    <div class="task-title-wrapper" style="display: flex; align-items: center; gap: 6px;">
        <span :style="{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: getPriorityColor(props.priority)
        }"></span>
        <span class="task-title vazirmatn-semibold"
            :style="props.done ? 'text-decoration: line-through; text-decoration-color: black; color: gray;' : ''"
            style="font-weight: 500;">{{ props.title }}</span>
    </div>
</template>
<script setup lang="ts">

import { defineProps } from 'vue';
import type { Task } from '@core';

const props = defineProps<{
    title: Task['title'],
    done:  Task['done'],
    priority: Task['priority']
}>()

function getPriorityColor(priority) {
    switch (priority) {
        case 'زیاد': return '#FF4C4C' // red
        case 'متوسط': return '#FFCC00' // yellow
        case 'کم': return '#4CAF50' // green
        default: return '#ccc'
    }
}
</script>