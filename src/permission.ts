import { to as tos } from 'await-to-js';
import router from './router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { getToken } from '@/utils/auth';
import { isHttp, isPathMatch } from '@/utils/validate';
import { isRelogin } from '@/utils/request';
import { useUserStore } from '@/store/modules/user';
import { useSettingsStore } from '@/store/modules/settings';
import { usePermissionStore } from '@/store/modules/permission';
import { toastController } from '@ionic/vue';

NProgress.configure({ showSpinner: false });

// 本次 App 是否已经经过 splash
let appLaunched = false;

// 白名单 - 不需要登录就可以访问的页面
const whiteList = [
  '/login',
  '/splash', // 开机第一屏幕
  '/about',
  '/register',
  '/social-callback',
  '/register*',
  '/privacy-policy',
  '/user-agreement',
  '/register/*'
];

// 显示错误提示
const showError = async (message: string) => {
  try {
    const toast = await toastController.create({
      message,
      duration: 3000,
      position: 'top',
      color: 'danger',
      buttons: [{ text: '关闭', role: 'cancel' }],
      cssClass: 'permission-error-toast'
    });
    await toast.present();
  } catch (error) {
    console.error('显示错误提示失败:', error);
  }
};

// 白名单检查
const isWhiteList = (path: string | null | undefined): boolean => {
  if (!path) return false;
  return whiteList.some(pattern => isPathMatch(pattern, path));
};

// 路由守卫
router.beforeEach(async (to, from, next) => {
  NProgress.start();
  const path = to.path;
  console.log("path", path);
  if (!path) {
    next('/');
    NProgress.done();
    return;
  }

  // 设置页面标题
  if (to.meta?.title) {
    useSettingsStore().setTitle(to.meta.title as string);
  }

  const token = getToken();

  //未登录处理
  if (!token) {
    if (isWhiteList(path)) {
      next();
    } else {
      const redirect = encodeURIComponent(to.fullPath || '/');
      next(`/login?redirect=${redirect}`);
    }
    NProgress.done();
    return;
  }

  //已登录用户处理
  if (path === '/login') {
    next({ path: '/' });
    NProgress.done();
    return;
  }

  // 每次 cold start 显示 splash（只对已登录用户生效）
  if (!appLaunched && path !== '/splash') {
    appLaunched = true; // 标记本次启动已显示 splash
    next({ path: '/splash', replace: true });
    NProgress.done();
    return;
  }

  // splash 页面直接显示
  if (path === '/splash') {
    next();
    NProgress.done();
    return;
  }

  // 拉取用户信息
  const userStore = useUserStore();
  console.log("userStore", userStore);
  if (userStore.roles.length === 0) {
    console.log("s11")
    isRelogin.show = true;
    const [err] = await tos(userStore.getInfo());

    if (err) {
      await showError(err.message || '获取用户信息失败');
      await userStore.logout();
      next({ path: '/' });
    } else {
      isRelogin.show = false;
      const accessRoutes = await usePermissionStore().generateRoutes();
      accessRoutes.forEach(route => {
        if (!isHttp(route.path)) router.addRoute(route);
      });
      next({ ...to, replace: true });
    }
  } else {
    next();
  }
  NProgress.done();
});

router.afterEach(() => {
  NProgress.done();
});

export default router;
