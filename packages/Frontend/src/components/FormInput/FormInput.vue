<template>
  <div>
    <Field :name="name" v-slot="{ field, errorMessage }">
      <v-text-field
        v-bind="field"
        :placeholder="placeholderText"
        hide-details="auto"
        :error="!!errorMessage"
        :error-messages="errorMessage"
        class="custom-input "
      />
    </Field>
  </div>
</template>

<script setup>
import { Field } from 'vee-validate'

const props = defineProps({
  placeholderText: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
})
</script>

<style scoped>

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

.custom-input :deep(.v-input__control) {
  border-radius: 30px !important;
  background-color: white !important;
  height: 55px;
  width: 378px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  transition: box-shadow 0.3s ease;
  overflow: hidden; 
  display: flex;
  align-items: center; 
}

.custom-input :deep(input) {
  color: black;
  caret-color: #2abebe;
  text-align: right;
  padding-right: 16px;
}

.custom-input :deep(input) {
  color: black;
  caret-color: #2abebe;
  text-align: right;
  padding-right: 16px;
}

.custom-input :deep(.v-input__details),
.custom-input :deep(.v-messages__message) {
  direction: rtl;
  text-align: right;
  font-family: 'Vazirmatn', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #d32f2f;
  margin-right: 4px;
  margin-top: 1px;
}

</style>
