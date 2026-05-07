import { App, createApp } from 'vue';
import ToastComponent from './index.vue';

let toastInstance: any = null;

export const Toast = {
  install(app: App) {
    // 创建挂载点
    const mountNode = document.createElement('div');
    document.body.appendChild(mountNode);

    // 创建应用实例并挂载
    const toastApp = createApp(ToastComponent);
    toastInstance = toastApp.mount(mountNode);

    // 挂载到全局
    app.config.globalProperties.$toast = {
      show: toastInstance.show,
      success: toastInstance.success,
      warning: toastInstance.warning,
      error: toastInstance.error,
      clear: toastInstance.clear
    };
  },

  // 直接调用方法
  show(options: any) {
    if (!toastInstance) {
      this.init();
    }
    return toastInstance?.show(options);
  },

  success(message: string, duration?: number) {
    return this.show({ message, type: 'success', duration });
  },

  warning(message: string, duration?: number) {
    return this.show({ message, type: 'warning', duration });
  },

  error(message: string, duration?: number) {
    return this.show({ message, type: 'danger', duration });
  },

  clear() {
    return toastInstance?.clear();
  },

  init() {
    const mountNode = document.createElement('div');
    document.body.appendChild(mountNode);
    const toastApp = createApp(ToastComponent);
    toastInstance = toastApp.mount(mountNode);
  }
};

export default Toast;
