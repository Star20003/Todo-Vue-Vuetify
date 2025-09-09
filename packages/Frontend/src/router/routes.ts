import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout/Layout.vue'
import Start from '../pages/Start.vue'
import Register from '../pages/Register.vue'
import Login from '../pages/Login.vue'
import Welcome from '../pages/Welcome.vue'
import NewTask from '../pages/NewTask.vue'
import IconManagement from '../pages/IconManagement.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        name: 'Start',
        component: Start,
      },
      {
        path: 'auth',
        children: [
            {
                path: 'register',
                name: 'Register',
                component: Register,
            },
            {
                path: 'login',
                name: 'Login',
                component: Login,
            }
        ]
      },
      {
        path: 'welcome',
        name: 'Welcome',
        component: Welcome
      },
      {
        path: 'todo/newtask',
        name: 'NewTask',
        component: NewTask
      },
      {
        path: 'setting/iconmanagement',
        name: 'IconManagement',
        component: IconManagement
      },
    ]
  }
] as any

const router = createRouter({
  history: createWebHistory(),
  routes,
})


export default router
