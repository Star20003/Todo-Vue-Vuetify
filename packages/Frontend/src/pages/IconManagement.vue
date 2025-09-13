<template>
    <v-container class="page-container" fluid>
        <v-snackbar class="vazirmatn-regular" v-model="snackbar.show" :timeout="snackbar.timeout"
            :color="snackbar.color" top right>
            {{ snackbar.text }}
        </v-snackbar>

        <img :src="circleGroup2" alt="circleGroup2"
            style="margin-right:41.2%; margin-top: -4%; width: 250px; z-index: 10;" />

        <router-link to="/todo/newtask">
            <v-img :src="arrowIcon" class="arrowPosition" alt="arrowIcon" width="34" height="71" />
        </router-link>

        <div class="position-absolute" style="margin-top: -225px; margin-right: 35px; z-index: 30;">
            <Drawer v-if="display.mobile.value"></Drawer>
            <DropdownMenu v-else></DropdownMenu>
        </div>

        <div class="upload-box mx-auto" role="button" @keydown.enter="openFileDialog" @click="openFileDialog"
            tabindex="0">
            <v-icon size="36" color="#888">mdi-cloud-upload</v-icon>
            <p class="upload-text vazirmatn-regular">عکس خود را بارگذاری نمایید</p>
            <input ref="fileInput" type="file" class="hidden-input" accept="image/*" @change="onFileChange" />
        </div>

        <v-container class="d-flex flex-wrap justify-center mt-6" style="gap: 16px;">
            <IconCreator v-for="(icon, index) in iconStore.icons" :key="index" :icon="icon" />
        </v-container>


        <v-dialog v-model="cropperDialog.show" max-width="500">
            <v-card>
                <v-card-title class="vazirmatn-regular d-flex justify-center mt-2" style="font-size: 18px;">لطفا سایز
                    تصویر را تنظیم نمایید</v-card-title>
                <v-card-text>
                    <Cropper ref="cropperRef" :src="cropperDialog.src" :stencil-props="{
                        aspectRatio: 1,
                        movable: true,
                        resizable: false,
                        scalable: false
                    }" />
                </v-card-text>
                <v-card-actions class="d-flex justify-start mt-n5 mb-2">
                    <v-btn color="#2ABEBE" @click="cropImage" class="vazirmatn-semibold">تایید</v-btn>
                    <v-btn color="#808080" text @click="cropperDialog.show = false"
                        class="vazirmatn-semibold">لغو</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script setup>

import circleGroup2 from '../assets/circle-group2.svg'
import arrowIcon from '../assets/arrow.svg'
import Drawer from '../components/Drawer/Drawer.vue'
import IconCreator from '../components/IconCreator/IconCreator.vue'
import DropdownMenu from '../components/DropdownMenu/DropdownMenu.vue'
import { useIconStore } from '../stores/useiconstore'
import { useDisplay } from 'vuetify'
import { ref, onMounted } from 'vue'
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

const display = useDisplay()

const snackbar = ref({
    show: false,
    text: '',
    color: 'error',
    timeout: 3000
})

onMounted(() => {
    iconStore.handleloadingIcons()
})

const cropperDialog = ref({
    show: false,
    src: null
})
const cropperRef = ref(null)
const fileInput = ref(null)
const uploadedFile = ref(null)

const openFileDialog = () => {
    fileInput.value?.click()
}

const onFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
        snackbar.value = {
            show: true,
            text: 'لطفا یک فایل تصویری انتخاب کنید',
            color: 'error',
            timeout: 3000
        }
        event.target.value = ''
        return
    }

    uploadedFile.value = file
    cropperDialog.value.src = URL.createObjectURL(file)
    cropperDialog.value.show = true

    event.target.value = ''
}

const iconStore = useIconStore()

const cropImage = () => {
    if (!cropperRef.value) return

    const { canvas } = cropperRef.value.getResult()
    if (!canvas) return

    canvas.toBlob((blob) => {
        if (!blob) return

        uploadedFile.value = new File([blob], 'cropped.png', { type: 'image/png' })

        const reader = new FileReader()
        reader.onloadend = async () => {
            const base64data = reader.result
            const result = await iconStore.handleSendingIcons(base64data)

            if (result._tag === 'Success') {
                snackbar.value = {
                    show: true,
                    text: 'آیکون با موفقیت ارسال شد',
                    color: 'success',
                    timeout: 3000
                }
            } else {
                snackbar.value = {
                    show: true,
                    text: 'خطا در ارسال آیکون',
                    color: 'error',
                    timeout: 3000
                }
            }
        }
        reader.readAsDataURL(blob)

        cropperDialog.value.show = false
    }, 'image/png')
}

</script>

<style scoped>
.upload-box {
    margin-top: -25%;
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
    font-size: 15px;
    color: #555;
}

.hidden-input {
    display: none;
}

.arrowPosition {
    position: relative;
    top: -180px;
    right: 346px;
}

.vazirmatn-regular {
    font-family: 'Vazirmatn', sans-serif;
    font-weight: 400;
}

.vazirmatn-semibold {
    font-family: 'Vazirmatn', sans-serif;
    font-weight: 600;
}
</style>
