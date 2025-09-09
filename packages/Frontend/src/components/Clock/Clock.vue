<template>
  <div class="clock">
    <div class="number n12">12</div>
    <div class="number n3">3</div>
    <div class="number n6">6</div>
    <div class="number n9">9</div>

    <div class="hand hour" ref="hourHand"></div>
    <div class="hand minute" ref="minuteHand"></div>
    <div class="hand second" ref="secondHand"></div>
    <div class="center-dot"></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const hourHand = ref(null)
const minuteHand = ref(null)
const secondHand = ref(null)

onMounted(() => {
  function updateClock() {
    const now = new Date()
    const hours = now.getHours() % 12
    const minutes = now.getMinutes()
    const seconds = now.getSeconds()

    const hourDeg = (hours + minutes / 60) * 30
    const minuteDeg = (minutes + seconds / 60) * 6
    const secondDeg = seconds * 6

    hourHand.value.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`
    minuteHand.value.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`
    secondHand.value.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`
  }

  updateClock()
  setInterval(updateClock, 1000)
})
</script>

<style scoped>
.clock {
  width: 150px;
  height: 150px;
  background-color: #ccf4f4;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.number {
  position: absolute;
  font-weight: bold;
  font-size: 18px;
  color: black;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.number.n12 { top: 5px; left: 50%; transform: translateX(-50%); }
.number.n3  { top: 50%; right: 5px; transform: translateY(-50%); }
.number.n6  { bottom: 5px; left: 50%; transform: translateX(-50%); }
.number.n9  { top: 50%; left: 5px; transform: translateY(-50%); }

.hand {
  position: absolute;
  bottom: 50%;
  left: 50%;
  transform-origin: bottom center;
  transform: translateX(-50%) rotate(0deg);
  border-radius: 6px;
}

.hour {
  width: 3px;
  height: 36px;
  background-color: #555;
  z-index: 3;
}

.minute {
  width: 2px;
  height: 52px;
  background-color: #aaa;
  z-index: 2;
}

.second {
  width: 1.5px;
  height: 67px;
  background-color: #d7bfbf;
  z-index: 1;
}

.center-dot {
  width: 7px;
  height: 7px;
  background-color: #d9d9d9;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
}
</style>
