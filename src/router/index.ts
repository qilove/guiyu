import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';


// 公共路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/index'
  },
  {
    path: '/splash',           // 第一屏广告/欢迎页面
    name: 'splash',
    component: () => import('@/views/splash/index.vue'),
    meta: { requiresAuth: false, isFirstScreen: true }
  },
  {
    path: '/guide',          // 引导页 新手教程
    name: 'guide',
    component: () => import('@/views/guide/index.vue'),
    meta: { requiresAuth: false, isWelcome: true }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/about/index.vue')
  },
  {
    path: '/copyright',
    name: 'copyright',
    component: () => import('@/views/copyright/index.vue')
  },

  {
    path: '/index',
    name: 'Index',
    component: () => import('@/views/index.vue'),
    meta: { title: '首页面板', icon: 'dashboard', affix: true }
  },

  {
    path: '/message',
    name: 'message',
    component: () => import('@/views/message/index.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/profile/index.vue')
  },
  {
    path: '/mySetting',
    name: 'mySetting',
    component: () => import('@/views/mySetting/index.vue')
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: () => import('@/views/pricing/index.vue')
  },
  {
    path: '/editGuiyu',
    name: 'editGuiyu',
    component: () => import('@/views/editGuiyu/index.vue')
  },

  {
    path: '/receiverSelect',
    name: 'receiverSelect',
    component: () => import('@/views/receiverSelect/index.vue')
  },
  {
    path: '/user-agreement',
    name: 'user-agreement',
    component: () => import('@/views/UserAgreement/index.vue')
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: () => import('@/views/PrivacyPolicy/index.vue')
  },
  {
    path: '/sales-policy',
    name: 'sales-policy',
    component: () => import('@/views/SalesPolicy/index.vue')
  },
  {
    path: '/promoCode',
    name: 'promoCode',
    component: () => import('@/views/promoCode/index.vue')
  },

  {
    path: '/accountSecurity',
    name: 'accountSecurity',
    component: () => import('@/views/accountSecurity/index.vue')
  },

  {
    path: '/editPhoneNumber',
    name: 'editPhoneNumber',
    component: () => import('@/views/editPhoneNumber/index.vue')
  },

  {
    path: '/unsubscribe',
    name: 'unsubscribe',
    component: () => import('@/views/unsubscribe/index.vue')
  },

  {
    path: '/promoRecord',
    name: 'promoRecord',
    component: () => import('@/views/promoRecord/index.vue')
  },

  {
    path: '/email',
    name: 'email',
    component: () => import('@/views/email/index.vue')
  },



  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/register.vue'),
    meta: { requiresAuth: false }
  }
];


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes,
    // 刷新时，滚动条位置还原
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }
        return { top: 0 };
    }
})


// 动态路由，基于用户权限动态去加载
export const dynamicRoutes: RouteRecordRaw[] = [

];

export default router;
