<template>
    <v-menu offset-y width="230px" transition="slide-y-transition" :close-on-content-click="false"
        class="custom-dropdown">
        <template v-slot:activator="{ props }">
            <v-icon v-bind="props" size="small" color="#000">mdi-menu</v-icon>
        </template>
        <v-card class="dropdown-card">
            <v-card-text>
                <v-list density="comfortable" class="dropdown-list">
                    <v-list-group value="settings" class="dropdown-group">
                        <template #activator="{ props }">
                            <v-list-item slim v-bind="props" style="font-size: 10px;" prepend-icon="mdi-cog"
                                title="تنظیمات" />
                        </template>
                        <v-list-item :to="{ name: 'IconManagement' }" class="dropdown-item">
                            <v-list-item-title>مدیریت آیکون‌ها</v-list-item-title>
                        </v-list-item>
                    </v-list-group>
                    <v-list-item :to="{ name: 'Welcome' }" class="dropdown-item">
                        <v-list-item-title>صفحه اصلی</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-card-text>
        </v-card>
    </v-menu>
</template>
<script setup lang="ts">

</script>


<style scoped>
.custom-dropdown {
    border-radius: 12px;
    overflow: hidden;
}

.dropdown-card {
    border-radius: 16px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    min-width: 200px;
    background: linear-gradient(145deg, #ffffff, #f8f9fb);
}

.dropdown-list {
    font-family: 'Vazirmatn', sans-serif;
}

.dropdown-group {
    margin: 0px;
    font-weight: 600;
    color: #444;
}

.dropdown-item {
    border-radius: 10px;
    transition: background-color 0.25s ease, transform 0.15s ease;
}

.dropdown-item:hover {
    background-color: #EAF9F9;
    transform: translateX(4px);
}

.v-list-item--active {
    background-color: #2ABEBE !important;
    color: #fff !important;
}
</style>