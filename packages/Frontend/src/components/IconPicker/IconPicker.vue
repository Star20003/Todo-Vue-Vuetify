<template>
    <v-menu v-model="iconModal" :close-on-content-click="false" transition="scale-transition" offset-y>
        <template v-slot:activator="{ props }">
            <v-btn v-bind="props" size="small" class="mr-2 mt-2"
                style="min-width: 32px !important; height: 32px; border-radius: 50%; padding: 0; background-color: #36ACAC;">
                <v-icon v-if="iconProp.icon">{{ iconProp.icon }}</v-icon>
                <v-icon v-else>mdi-plus</v-icon>
            </v-btn>
        </template>

        <v-card>
            <v-card-text>
                <div class="d-flex flex-wrap" style="max-width: 200px; gap: 8px;">
                    <v-btn v-for="ic in availableIcons" :key="ic" size="small" variant="outlined" icon
                        @click="selectIcon(ic)">
                        <v-icon>{{ ic }}</v-icon>
                    </v-btn>
                </div>
            </v-card-text>
        </v-card>
    </v-menu>
</template>
<script setup lang="ts">
import { ref } from 'vue';

const iconModal = ref(false)

const iconProp = defineProps<{
    icon: string
}>()

const emit = defineEmits<{
    (e: 'update:icon', value: string): void
}>()

const availableIcons = [
  "mdi-briefcase", 
  "mdi-school", 
  "mdi-heart", 
  "mdi-dumbbell",
  "mdi-star",
  "mdi-note",
  "mdi-check-circle"
]

function selectIcon(selectedIcon: string) {
  emit('update:icon', selectedIcon)
  iconModal.value = false
}

</script>