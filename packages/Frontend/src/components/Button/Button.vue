<template>
  <v-btn
    :type="type"
    class="custom-btn"
    elevation="10"
    @click="$emit('click')"
  >
    <span class="custom-label vazirmatn-semibold">{{ label }}</span>
  </v-btn>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'button'
  }
})
</script>

<style scoped>
.vazirmatn-semibold {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 600;
}
.custom-btn {
  width: 378px !important;
  height: 60px !important;
  background-color: #2ABEBE !important;
  border-radius: 8px;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.custom-btn:hover {
  filter: brightness(1.1);
  transform: scale(1.04);
  box-shadow: 0 0 16px #2ABEBE !important;
}

.custom-btn:active {
  transform: scale(0.95);
}

.custom-label {
  color: white;
  font-weight: 600;
  font-size: 1.5rem;
}
</style>
