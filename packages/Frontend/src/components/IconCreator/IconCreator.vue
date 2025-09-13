<template>
  <v-card height="60px" width="60px" class="icon-card" elevation="3">
    <v-card-text class="text-center">
      <v-icon v-if="isMdi" size="24" color="#2ABEBE">{{ icon }}</v-icon>
      <img v-else :src="decodedImage" alt="icon" class="icon-img" />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  icon: string; 
}>()

const isMdi = computed(() => props.icon.startsWith('mdi-'))

const decodedImage = computed(() => {
  if (isMdi.value) return ''
  return props.icon
})
</script>

<style scoped>
.icon-card {
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.icon-card:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.icon-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 100px;
}
</style>
