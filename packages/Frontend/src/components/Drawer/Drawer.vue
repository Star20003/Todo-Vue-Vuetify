<template>
  <v-icon size="small" color="#000" @click="ToggleDrawer">mdi-menu</v-icon>

  <v-navigation-drawer v-model="openDrawer" location="right" mobile temporary
  scrim class="custom-drawer" width="260">
    <v-list density="comfortable">
      <v-list-group value="settings" class="drawer-group">
        <template #activator="{ props }">
          <v-list-item v-bind="props" prepend-icon="mdi-cog" title="تنظیمات" />
        </template>
        <v-list-item :to="{ name: 'IconManagement' }" class="drawer-item">
          <v-list-item-title>مدیریت آیکون‌ها</v-list-item-title>
        </v-list-item>
      </v-list-group>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openDrawer = ref(false)

function ToggleDrawer() {
  openDrawer.value = !openDrawer.value
}

</script>


<style scoped>
.custom-drawer {
  background-color: #ffffff;
  border-radius: 0 24px 24px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding-top: 20px;
  font-family: 'Vazirmatn', sans-serif;
  z-index: 1000 !important;
}

.custom-dropdown {
  border-radius: 12px;
  overflow: hidden;
}

.drawer-group {
  font-weight: 600;
  color: #2ABEBE;
}

.drawer-item {
  font-size: 10px;
  border-radius: 12px;
  margin: 4px 8px;
  transition: background-color 0.3s ease;
}

.drawer-item:hover {
  background-color: #C7F3F3;
}

.v-list-item--active {
  background-color: #2ABEBE !important;
  color: #fff !important;
}
</style>