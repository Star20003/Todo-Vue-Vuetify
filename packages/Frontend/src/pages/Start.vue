<template>
  <div>
    <v-img
      :src="circleGroup"
      alt="circlegroup"
      width="250"
      height="250"
      class="img-offset"
    />

    <v-container class="d-flex justify-center align-center pa-0">
      <v-img
        :src="bgImg"
        alt="bgImg"
        width="230"
        height="230"
        class="img-offset-inner"
      />
    </v-container>

    <v-container class="d-flex flex-column align-center pa-6 text-center">
      <span class="text-h5 font-weight-semibold text-shadow-xl mt-title vazirmatn-semibold" style="direction: rtl;">
        با TODo، امور خود را سامان‌دهی کنید
      </span>

      <span class="text-body-2 px-6 mt-description vazirmatn-regular" style="direction: rtl;">
        <p>اپلیکیشن TODo طراحی شده است تا با بهره‌گیری از فناوری روز و رابط کاربری ساده و کاربردی، برنامه‌ریزی و مدیریت وظایف روزمره را برای شما تسهیل کند.</p>
        <p>با قابلیت‌های متنوعی همچون یادآوری دقیق، اولویت‌بندی هوشمند و سازمان‌دهی مؤثر، TODo همراه مطمئن شما در مسیر بهره‌وری و نظم فردی خواهد بود.</p>
        <P>اگر به دنبال ابزاری کارآمد برای مدیریت زمان و انجام به‌موقع فعالیت‌ها هستید،
        TODo انتخابی شایسته برای شماست.</P>
      </span>

      <div class="mt-button mb-button">
        <router-link to="/auth/register">
          <Button label="شروع" type="submit"/>
        </router-link>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import circleGroup from '../assets/circle-group.svg'
import bgImg from '../assets/bg-img.svg'
import Button from '../components/Button/Button.vue'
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

.text-shadow-xl {
  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
}

.img-offset {
  margin-top: -5%;
  margin-right: 42%;
}

.img-offset-inner {
  margin-top: -56px;
}

.mt-title {
  margin-top: 56px;
}

.mt-description {
  margin-top: 40px;
}

.mt-button {
  margin-top: 45px;
}

.mb-button {
  margin-bottom: 40px;
}

</style>
