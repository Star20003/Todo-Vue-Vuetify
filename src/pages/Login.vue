<template>
  <div class="page-container animate-fade-slide">
    <v-img :src="circleGroup" class="mt-n6" alt="circlegroup" width="250" height="250"/>

    <router-link to="/auth/register">
      <v-img :src="arrowIcon" class="arrowPosition arrow-bounce" alt="arrowIcon" width="34" height="71"/>
    </router-link>

    <div class="flex justify-center items-center flex-col text-mt text-animate">
      <span class="text-2xl font-semibold drop-shadow-2xl">
        welcome Back !
      </span>
    </div>

    <div class="flex justify-end items-end mt-5">
      <v-img :src="bgImg3" alt="bgImg2" width="20" height="210"/>
    </div>

    <Form @submit="onSubmit" class="flex flex-col items-center !mt-16 !gap-5 form-animate">
      <FormInput name="email" placeholderText="Enter your email"/>
      <FormInput name="password" placeholderText="Enter your password"/>

      <router-link to="/auth/register" class="flex !justify-start !items-start mt-2 text-[#36ACAC] font-semibold" style="margin-right: 205px;">Forget Password?</router-link>

      <div class="mt-5 mb-14">
        <Button label="Login" type="submit"/>
      </div>
    </Form>

  </div>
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
    email: yup.string().email('Email must be valid').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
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
