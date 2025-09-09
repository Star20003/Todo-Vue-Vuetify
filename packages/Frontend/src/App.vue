<template>
  <v-app>
    <v-locale-provider rtl>
      <v-main class="app-wrapper">
        <div class="mobile-container">
          <layout />
        </div>
      </v-main>
    </v-locale-provider>
  </v-app>
</template>

<script setup>
import Layout from './components/Layout/Layout.vue'
</script>

<style>

.app-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.mobile-container {
  width: 430px;
  max-width: 100%;
  min-height: 100vh;
  background: #E3F5F5;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
              0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>
