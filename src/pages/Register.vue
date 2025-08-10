<template>
  <v-container class="page-container animate-fade-slide pb-12" fluid>
    <v-img :src="circleGroup" class="mt-n8 ml-n4" alt="circlegroup" width="250" height="250" />

    <router-link to="/">
      <v-img :src="arrowIcon" class="arrowPosition arrow-bounce" alt="arrowIcon" width="34" height="71" />
    </router-link>

    <v-row justify="end" class="bgPosition">
      <v-img :src="bgImg2" alt="bgImg2" class="bgPosition" width="230" height="130" />
    </v-row>

    <v-row justify="center" class="text-mt text-animate">
      <v-col cols="12" class="text-center">
        <div class="text-h5 font-weight-medium drop-shadow Amiri-semibold" style="direction: rtl;">خوش‌آمدید!</div>
        <div class="mt-4 text-subtitle-1 vazirmatn-regular" style="direction: rtl;">در مسیر انجام وظایف، همراه شما خواهیم بود</div>
      </v-col>
    </v-row>

    <Form @submit.prevent="onSubmit" class="form-animate" style="display: flex; flex-direction: column; align-items: center; margin-top: 64px;">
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
@keyframes fadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.vazirmatn-regular {
  font-family: 'Vazirmatn', sans-serif;
  font-weight: 400;
}

.Amiri-semibold {
  font-family: 'Amiri', serif;
  font-weight: 600;
}

.animate-fade-slide {
  animation: fadeSlideIn 0.8s ease-out;
}

.text-animate {
  animation: fadeUp 1.2s ease forwards;
}

.arrow-bounce {
  animation: bounce 2s infinite ease-in-out;
}

.form-animate {
  animation: fadeUp 1.4s ease forwards;
}

.bgPosition {
  position: relative;
  top: -90px;
  left: 55px;
}

.arrowPosition {
  position: relative;
  top: -180px;
  left: 30px;
}

.text-mt {
  margin-top: -158px;
}
</style>
