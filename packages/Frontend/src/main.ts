import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from '../src/router/routes.ts'

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { MotionPlugin } from '@vueuse/motion'
import { createPinia } from 'pinia'

const vuetify = createVuetify({
  components,
  directives,
})

const pinia = createPinia()

createApp(App)
  .use(pinia)
  .use(MotionPlugin)
  .use(router)
  .use(vuetify)
  .mount('#app')
  

