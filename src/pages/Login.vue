<template>
  <v-container class="page-container animate-fade-slide" fluid>
    <v-img :src="circleGroup" class="mt-n8 ml-n4" alt="circlegroup" width="250" height="250" />

    <router-link to="/auth/register">
      <v-img :src="arrowIcon" class="arrowPosition arrow-bounce" alt="arrowIcon" width="34" height="71" />
    </router-link>

    <v-row justify="center" class="text-mt text-animate">
      <v-col cols="12" class="text-center">
        <span class="text-h5 font-weight-medium Amiri-semibold" style="direction: rtl;">!خوش برگشتی</span>
      </v-col>
    </v-row>

    <v-row justify="end" class="mt-5">
      <v-img :src="bgImg3" alt="bgImg3" width="20" height="210" />
    </v-row>

    <Form @submit="onSubmit" class="form-animate" style="display: flex; flex-direction: column; align-items: center; margin-top: 64px; gap: 20px;">
      <FormInput name="email" placeholderText="ایمیل خود را وارد کنید" />
      <FormInput name="password" placeholderText="رمز عبور خود را وارد کنید" />

      <div class="d-flex justify-end align-end">
        <router-link to="/auth/register" style="color: #36ACAC; font-weight: 600; margin-top: 12px; direction: rtl; text-decoration: none;" class="vazirmatn-regular">رمز عبور را فراموش کرده‌اید؟</router-link>
      </div>
      <div style="margin-top: 25px; margin-bottom: 56px;">
        <Button label="ورود" type="submit" />
      </div>
    </Form>
  </v-container>
</template>


<script setup>
import { ref } from 'vue'
import circleGroup from '../assets/circle-group.svg'
import bgImg3 from '../assets/bg-img3.svg'
import FormInput from '../components/FormInput/FormInput.vue'
import arrowIcon from '../assets/arrow.svg'
import Button from '../components/Button/Button.vue'
import { useForm } from 'vee-validate'
import { useUserStore } from '../stores/useuserstore.ts'
import { useRouter } from 'vue-router'
import * as yup from 'yup'

const userStore = useUserStore()
const router = useRouter()

const LoginSchema = yup.object({
    email: yup.string().email('ایمیل معتبر نیست').required('ایمیل الزامی است'),
    password: yup.string().min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد').required('رمز عبور الزامی است')
})

const { handleSubmit } = useForm({
    validationSchema: LoginSchema,
    validateOnBlur: true,
  })

const onSubmit = handleSubmit((values) => {
  const user = userStore.checkUser(values.email, values.password);
  if (user) {
    userStore.setCurrentUser(user);
    router.push('/welcome');
  } else {
    errorMessage.value = 'Invalid email or password';
  }
});


</script>

<style scoped>
/* Key Animations */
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

/* Animation Classes */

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

/* Custom Positioning */
.arrowPosition {
  position: relative;
  top: -180px;
  left: 30px;
}

.text-mt {
  margin-top: -120px;
}
</style>

