<template>
   <div>
    <Field :name="name" v-slot="{ field, errorMessage }">
      <input
         v-bind="field"
        :placeholder="placeholderText"
        class="w-[378px] h-[60px] !rounded-full !bg-white placeholder-black/60 px-5 py-2 !shadow-[0_4px_12px_rgba(0,0,0,0.4)] focus:glowstyle outline-none transition-shadow duration-300"
      />
       <span v-if="errorMessage" class="text-red-500 text-sm mt-1 ml-5 block">{{ errorMessage }}</span>
    </Field>
  </div>
</template>

<script setup>

    import { Field } from 'vee-validate'

    const props = defineProps({

        placeholderText: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        }
    })

</script>

<style scoped>
    .glowstyle {
        box-shadow: 0 0 12px 4px rgba(0, 255, 255, 0.7);
    }
</style>

