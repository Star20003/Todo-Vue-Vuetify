<template>
  <v-container class="page-container pb-12" fluid>
    <v-img :src="circleGroup" class="img-offset" alt="circlegroup" width="250" height="250" />

    <router-link to="/">
      <v-img :src="arrowIcon" class="arrowPosition" alt="arrowIcon" width="34" height="71" />
    </router-link>

    <v-row justify="end" class="bgPosition">
      <v-img :src="bgImg2" alt="bgImg2" class="bgPosition" width="230" height="130" />
    </v-row>

    <v-row justify="center" class="text-mt">
      <v-col cols="12" class="text-center">
        <div class="text-h5 font-weight-medium drop-shadow vazirmatn-semibold" style="direction: rtl;">خوش‌آمدید!</div>
        <div class="mt-4 text-subtitle-1 vazirmatn-regular" style="direction: rtl;">در مسیر انجام وظایف، همراه شما خواهیم بود</div>
      </v-col>
    </v-row>

    <Form @submit.prevent="onSubmit" style="display: flex; flex-direction: column; align-items: center; margin-top: 64px;">
      <FormInput name="fullName" placeholderText="نام و نام خانوادگی خود را وارد کنید" class="mb-5" />
      <FormInput name="email" placeholderText="ایمیل خود را وارد کنید" class="mb-5" />
      <FormInput name="password" placeholderText="رمز عبور خود را وارد کنید" class="mb-5" />
      <FormInput name="confirmPassword" placeholderText="تکرار رمز عبور" class="mb-5" />
      <div style="margin-top: 20px; margin-bottom: 56px;">
        <Button label="ثبت‌ نام" type="submit" />
      </div>
    </Form>

    <v-row class="mt-n5 mr-4 vazirmatn-regular" style="direction: rtl; display: flex; align-items: center; justify-items: center;">
      <span>قبلاً ثبت‌نام کرده‌اید؟</span>
      <router-link to="/auth/login" class="font-weight-medium mr-2" style="color: #36ACAC; text-decoration: none;">ورود</router-link>
    </v-row>

  </v-container>
</template>

<script setup>
import circleGroup from '../assets/circle-group.svg'
import bgImg2 from '../assets/bg-img2.svg'
import FormInput from '../components/FormInput/FormInput.vue'
import arrowIcon from '../assets/arrow.svg'
import Button from '../components/Button/Button.vue'
import { useRouter } from 'vue-router'
import * as yup from 'yup'
import { useForm } from 'vee-validate'
import { useUserStore } from '../stores/useuserstore.ts'

const userStore = useUserStore()
const router = useRouter()

const RegistrationSchema = yup.object({
  fullName: yup.string().required('نام و نام خانوادگی الزامی است'),
  email: yup.string().email('ایمیل معتبر نیست').required('ایمیل الزامی است'),
  password: yup.string().min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد').required('رمز عبور الزامی است'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'رمز عبور با تکرار آن مطابقت ندارد')
    .required('تکرار رمز عبور الزامی است')
})

const { handleSubmit } = useForm({
  validationSchema: RegistrationSchema,
  validateOnBlur: true,
})

const onSubmit = handleSubmit((values) => {
  userStore.addUser(values)
  console.log('Data saved in store:', values)
  router.push('/auth/login')
})
</script>

<style scoped>

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.vazirmatn-semibold {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 600;
}

.bgPosition {
  position: relative;
  top: -90px;
  margin-left: 80px;
}

.arrowPosition {
  position: relative;
  top: -180px;
  right: 346px;
}

.img-offset {
  margin-top: -28px;
  margin-right: 164px;
}

.text-mt {
  margin-top: -158px;
}
</style>
