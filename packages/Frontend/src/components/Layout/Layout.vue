<template>
  <v-container fluid class="pa-0 container-shadow" style="background-color: #E3F5F5 !important; min-height: 100vh; max-width: 100%;">
    <router-view />
  </v-container>
</template>

<script>
export default {

}
</script>

<style>
.container-shadow {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>