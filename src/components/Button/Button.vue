<template>
  <button
    :type="type"
    class="!bg-[#2ABEBE] w-[378px] h-[60px] rounded-md shadow-xl transition-all duration-300 
           hover:brightness-110 hover:shadow-[0_0_16px_#2ABEBE] hover:scale-105
           active:scale-95"
  >
    <span class="text-white font-semibold text-2xl">{{ label }}</span>
  </button>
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
