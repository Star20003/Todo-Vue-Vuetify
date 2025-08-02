<template>
  <div class="page-container animate-fade-slide pb-12">
    <v-img :src="circleGroup" class="mt-n6" alt="circlegroup" width="250" height="250"/>

    <router-link to="/">
      <v-img :src="arrowIcon" class="arrowPosition arrow-bounce" alt="arrowIcon" width="34" height="71"/>
    </router-link>

    <div class="flex justify-end items-end bgPosition">
      <v-img :src="bgImg2" alt="bgImg2" class="bgPosition" width="230" height="130"/>
    </div>

    <div class="flex justify-center items-center flex-col text-mt text-animate">
      <span class="text-2xl font-semibold drop-shadow-2xl">
        welcome Onboard!
      </span>
      <span class="mt-4 text-md text-center">
        let’s help you meet up your tasks
      </span>
    </div>

    <Form @submit="onSubmit" class="flex flex-col items-center !mt-16 !gap-5 form-animate" >
      <FormInput name="fullName" placeholderText="Enter your full name" />
      <FormInput name="email" placeholderText="Enter your email" />
      <FormInput name="password" placeholderText="Enter your password" />
      <FormInput name="confirmPassword" placeholderText="Confirm your password" />
      <div class="mt-5 mb-14">
        <Button label="Register" type="submit"/>
      </div>
    </Form>


    <div class="flex justify-start items-center gap-1" style="margin-top: -32px;">
      <span class="pl-8">Already have an account ?</span>
      <router-link to="/auth/login" class="text-[#36ACAC] absolute z-10 !left-[50.52%] font-semibold">Sign in</router-link>
    </div>
  </div>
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
      fullName: yup.string().required('Full name is required'),
      email: yup.string().email('Email must be valid').required('Email is required'),
      password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'Passwords must match')
        .required('Confirm password is required')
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

/* Animations Key */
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

.bgPosition {
  position: relative;
  top: -95px;
  left: 55px;
}

.arrowPosition {
  position: relative;
  top: -180px;
  left: 30px;
}

.text-mt {
  margin-top: -150px;
}

</style>
