import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout/Layout.vue'
import Start from '../pages/Start.vue'
import Register from '../pages/Register.vue'
import Login from '../pages/Login.vue'
import Welcome from '../pages/Welcome.vue'
import NewTask from '../pages/NewTask.vue'
import { useUserStore } from '../stores/useuserstore.ts'

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        component: Start
      },
      {
        path: 'auth',
        children: [
            {
                path: 'register',
                component: Register
            },
            {
                path: 'login',
                component: Login
            }
        ]
      },
      {
        path: 'welcome',
        component: Welcome
      },
      {
        path: 'todo/newtask',
        component: NewTask
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// router.beforeEach((to, from, next) => {
//   const userStore = useUserStore();
//   userStore.loadFromStorage();

//   const hasUsers = userStore.userDataList.length > 0;
//   const isLoggedIn = !!userStore.currentUser;

//   const protectedRoutes = ['/welcome', '/todo/newtask'];
//   if (protectedRoutes.includes(to.path) && !isLoggedIn) {
//     return next('/auth/login');
//   }

//   // If user is logged in, redirect from auth pages to welcome
//   if (isLoggedIn && (to.path === '/auth/login' || to.path === '/auth/register')) {
//     return next('/welcome');
//   }

//   // If returning user (has registered before) and trying to access start/register, redirect to login
//   if (hasUsers && (to.path === '/' || to.path === '/auth/register')) {
//     return next('/auth/login');
//   }

//   // Allow navigation for all other cases
//   next();
// }); 

export default router
