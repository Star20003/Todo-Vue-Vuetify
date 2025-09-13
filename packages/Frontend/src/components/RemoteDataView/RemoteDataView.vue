<template>
    <div class="remote-data-view">

        <!-- Status:Fetched-->
        <slot v-if="props.remoteData.status === 'Fetched'" name="default" :data="props.remoteData.data"></slot>

        <!--Status:Loading-->
        <div v-else-if="props.remoteData.status === 'Loading'" class="skeleton-container py-4">
            <div v-for="n in 3" :key="n" class="skeleton-card">
                <div class="skeleton-header">
                    <div class="skeleton-circle"></div>
                    <div class="skeleton-line short"></div>
                </div>
                <div class="skeleton-line medium"></div>
                <div class="skeleton-line long"></div>
            </div>
        </div>

        <!--Status:Failed-->
        <v-snackbar v-else-if="props.remoteData.status === 'Failed'" v-model="showError" color="error" timeout="4000">
            {{ props.remoteData.error }}
            <template #actions>
                <v-btn text @click="showError = false">بستن</v-btn>
            </template>
        </v-snackbar>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { RemoteData } from '../../class/RemoteData.ts'
import type { Task } from '@core'

const props = defineProps<{
    remoteData: RemoteData<Task[]>
}>()

const showError = ref(true)

</script>

<style scoped>
.skeleton-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 180px;
    overflow-y: auto;
    padding-right: 5px;
    direction: rtl;
    padding-left: 12px;
}

.skeleton-card {
    background-color: #d9f0f0;
    border-radius: 12px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.skeleton-header {
    display: flex;
    align-items: center;
    gap: 8px;
}

.skeleton-circle {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #36ACAC;
}

.skeleton-line {
    height: 12px;
    background-color: #a0d9d9;
    border-radius: 6px;
}

.skeleton-line.short {
    width: 80px;
}

.skeleton-line.medium {
    width: 60%;
}

.skeleton-line.long {
    width: 100%;
}


.skeleton-container::-webkit-scrollbar {
    width: 8px;
    height: 10px;
}

.skeleton-container::-webkit-scrollbar-track {
    background: rgba(40, 158, 157, 0.1);
    border-radius: 10px;
    margin-top: 20px;
    margin-bottom: 20px;
}

.skeleton-container::-webkit-scrollbar-thumb {
    background-color: #289e9d;
    border-radius: 10px;
    border: 2px solid rgba(40, 158, 157, 0.3);
}
</style>