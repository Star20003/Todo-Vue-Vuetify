<template>
  <div>
    <v-img :src="circleGroup" class="mt-n6" alt="circlegroup" width="250" height="250" v-motion="fadeIn" />

    <div class="flex justify-center items-center">
      <v-img :src="bgImg" class="mt-n14" alt="bgImg" width="230" height="230" v-motion="fadeUp" />
    </div>

    <div class="flex justify-center items-center flex-col px-12" v-motion="fadeDelay">
      <span class="mt-14 text-2xl font-semibold drop-shadow-2xl text-shadow-xl">
        Gets things done with TODo
      </span>

      <div class="flex justify-center items-center">
        <span class="mt-10 text-md text-center">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
        </span>
      </div>

      <div class="mt-10 mb-14">
        <router-link to="/auth/register"><Button label="Get Started" type="submit"/></router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import circleGroup from '../assets/circle-group.svg'
import bgImg from '../assets/bg-img.svg'
import Button from '../components/Button/Button.vue'


const fadeIn = {
  initial: {
    opacity: 0,
    y: -20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 600,
    },
  },
}

const fadeUp = {
  initial: {
    opacity: 0,
    y: 30,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 700,
    },
  },
}

const fadeDelay = {
  initial: {
    opacity: 0,
    scale: 0.9,
  },
  enter: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 300,
      duration: 800,
    },
  },
}
</script>

<style scoped>
.text-shadow-xl {
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
}
</style>
