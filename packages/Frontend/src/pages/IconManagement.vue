<template>
    <v-container class="page-container" fluid>

       <img :src="circleGroup2" alt="circleGroup2" style="margin-right:41.2%; margin-top: -4%; width: 250px; z-index: 10;" />

        <div class="position-absolute" style="margin-top: -10%; margin-right: 35px; z-index: 30;">
            <Drawer v-if="display.mobile.value"></Drawer>
            <DropdownMenu v-else></DropdownMenu>
        </div>

        <div class="upload-box mx-auto">
            <v-icon size="36" color="#888">mdi-cloud-upload</v-icon>
            <p class="upload-text">عکس خود را بارگذاری نمایید</p>
            <input type="file" class="hidden-input" accept="image/*" />
        </div>

        <v-container class="icons-grid mt-6" fluid>
            <v-row>
                <v-col v-for="(icon, index) in availableIcons" :key="index" cols="6" sm="4" md="3"
                    class="d-flex justify-center">
                    <v-card height="80px" width="80px" class="icon-card" elevation="2">
                        <v-card-text class="text-center">
                            <v-icon size="28" color="#2ABEBE">{{ icon }}</v-icon>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-container>
</template>

<script setup>

import circleGroup2 from '../assets/circle-group2.svg'
import Drawer from '../components/Drawer/Drawer.vue'
import DropdownMenu from '../components/DropdownMenu/DropdownMenu.vue'
import { useDisplay } from 'vuetify'

const display = useDisplay()

const availableIcons = [
    "mdi-briefcase",
    "mdi-school",
    "mdi-heart",
    "mdi-dumbbell",
    "mdi-star",
    "mdi-note",
    "mdi-check-circle"
];
</script>

<style scoped>
.upload-box {
    border: 2px dashed #bbb;
    border-radius: 16px;
    width: 100%;
    max-width: 400px;
    padding: 40px 20px;
    text-align: center;
    background-color: #fafafa;
    cursor: pointer;
    transition: border-color 0.3s ease, background-color 0.3s ease;
}

.upload-box:hover {
    border-color: #2abebe;
    background-color: #f0fefe;
}

.upload-text {
    margin-top: 8px;
    font-size: 16px;
    color: #555;
}

.hidden-input {
    display: none;
}

.icon-card {
    border-radius: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.icon-card:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}
</style>
