// import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
// import { useUserStore } from '@/store/modules/user';
// import { getToken } from '@/utils/auth';
// import { tansParams, blobValidate } from '@/utils/fengzhi';
// import cache from '@/plugins/cache';
// import { HttpStatus } from '@/enums/RespEnum';
// import { errorCode } from '@/utils/errorCode';
// import FileSaver from 'file-saver';
// import { getLanguage } from '@/lang';
// import { encryptBase64, encryptWithAes, generateAesKey, decryptWithAes, decryptBase64 } from '@/utils/crypto';
// import { encrypt, decrypt } from '@/utils/jsencrypt';
// import router from '@/router';
// import { toastController, alertController, loadingController } from '@ionic/vue';
//
// const encryptHeader = 'x-client-id';
// let downloadLoadingInstance: HTMLIonLoadingElement | null = null;
//
// // 是否显示重新登录
// export const isRelogin = { show: false };
//
// export const globalHeaders = () => ({
//   Authorization: 'Bearer ' + getToken(),
//   clientid: import.meta.env.VITE_APP_CLIENT_ID
// });
//
// // axios 默认配置
// axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8';
// axios.defaults.headers['clientid'] = import.meta.env.VITE_APP_CLIENT_ID;
//
//
// const service = axios.create({
//   baseURL: import.meta.env.VITE_APP_BASE_API,
//   timeout: 50000
// });
// async function showToast(message: string, type: 'success' | 'warning' | 'danger' = 'success') {
//   // Element UI 风格的配色 - 使用更深的颜色
//   const colorMap = {
//     success: '#67c23a', // 保留原来的绿色文字
//     warning: '#e6a23c', // 保留原来的橙色文字
//     danger: '#f56c6c'   // 保留原来的红色文字
//   };
//
//   // Element UI 风格的背景色 - 使用更柔和的背景
//   const bgColorMap = {
//     success: '#f0f9eb', // 浅绿色背景
//     warning: '#fdf6ec', // 浅橙色背景
//     danger: '#fef0f0'   // 浅红色背景
//   };
//
//   const toast = await toastController.create({
//     message: message,
//     duration: 2000,
//     position: 'top',
//     cssClass: `el-toast el-toast-${type}`,
//     mode: 'ios',
//     animated: true
//   });
//
//   await toast.present();
//
//   // 动态设置样式
//   setTimeout(() => {
//     const toastElement = document.querySelector(`ion-toast.el-toast-${type}`);
//     if (!toastElement) return;
//
//     const shadowRoot = toastElement.shadowRoot;
//     if (!shadowRoot) return;
//
//     // 找到容器元素
//     const container = shadowRoot.querySelector('.toast-content') ||
//       shadowRoot.querySelector('.toast-wrapper') ||
//       shadowRoot.querySelector('.ion-toast') ||
//       shadowRoot.querySelector('div:first-child');
//
//     // 找到消息元素
//     const messageEl = shadowRoot.querySelector('.toast-message') ||
//       shadowRoot.querySelector('.ion-toast-message');
//
//     // 清除所有可能的内联样式
//     (toastElement as HTMLElement).style.cssText = '';
//     if (container instanceof HTMLElement) container.style.cssText = '';
//     if (messageEl instanceof HTMLElement) messageEl.style.cssText = '';
//
//     // 设置外层样式 - 完全透明，让容器控制显示
//     (toastElement as HTMLElement).style.cssText = `
//       --background: transparent;
//       --box-shadow: none;
//       --border-radius: 0;
//       --max-width: fit-content;
//       --min-width: fit-content;
//       --width: fit-content;
//       --start: 0;
//       --end: 0;
//       margin: 0 auto;
//       left: 0;
//       right: 0;
//       transform: translateX(0);
//       background: transparent;
//       box-shadow: none;
//       pointer-events: none;
//     `;
//
//     // 设置容器样式 - Element UI 风格
//     if (container instanceof HTMLElement) {
//       container.style.cssText = `
//         background: ${bgColorMap[type]};
//         color: ${colorMap[type]};
//         border-radius: 8px;
//         padding: 8px 20px;
//         margin: 0 auto;
//         width: fit-content;
//         max-width: fit-content;
//         min-width: fit-content;
//         display: inline-flex;
//         align-items: center;
//         justify-content: center;
//         box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
//         border-left: none;
//         font-size: 14px;
//         line-height: 1.5;
//         font-weight: 400;
//         pointer-events: auto;
//       `;
//     }
//
//     // 设置消息样式
//     if (messageEl instanceof HTMLElement) {
//       messageEl.style.cssText = `
//         color: ${colorMap[type]};
//         text-align: center;
//         white-space: nowrap;
//         font-size: 14px;
//         font-weight: 400;
//         line-height: 1.5;
//         margin: 0;
//         padding: 0;
//         display: inline;
//       `;
//     }
//
//   }, 50);
// }// // ====== Ionic Helpers ======
// // async function showToast(message: string, color: 'success' | 'warning' | 'danger' = 'success') {
// //   const toast = await toastController.create({
// //     message,
// //     color,
// //     duration: 3000,
// //     position: 'top'
// //   });
// //   await toast.present();
// // }
//
// async function showConfirm(message: string, header = '系统提示') {
//   const alert = await alertController.create({
//     header,
//     message,
//     buttons: [
//       { text: '取消', role: 'cancel' },
//       {
//         text: '重新登录',
//         handler: () => {
//           useUserStore().logout().then(() => {
//             router.replace({
//               path: '/login',
//               query: { redirect: encodeURIComponent(router.currentRoute.value.fullPath || '/') }
//             });
//           });
//         }
//       }
//     ]
//   });
//   await alert.present();
// }
//
// async function showLoading(message = '请稍候...') {
//   downloadLoadingInstance = await loadingController.create({
//     message,
//     spinner: 'lines',
//     backdropDismiss: false
//   });
//   await downloadLoadingInstance.present();
// }
//
// async function hideLoading() {
//   if (downloadLoadingInstance) {
//     await downloadLoadingInstance.dismiss();
//     downloadLoadingInstance = null;
//   }
// }
//
// // ====== 请求拦截器 ======
// service.interceptors.request.use(
//   (config: InternalAxiosRequestConfig) => {
//
//     // 打印请求信息
//     console.log('====== Axios Request ======');
//     console.log("API:",import.meta.env.VITE_APP_BASE_API)
//     console.log('URL:', config.url);
//     console.log('Method:', config.method);
//     console.log('Headers:', config.headers);
//     console.log('Params:', config.params);
//     console.log('Data:', config.data);
//     console.log('==========================');
//
//
//     config.headers['Content-Language'] = getLanguage();
//
//     const isToken = config.headers?.isToken === false;
//     const isRepeatSubmit = config.headers?.repeatSubmit === false;
//     const isEncrypt = config.headers?.isEncrypt === 'true';
//
//     if (getToken() && !isToken) {
//       config.headers['Authorization'] = 'Bearer ' + getToken();
//     }
//
//     if (config.method === 'get' && config.params) {
//       let url = config.url + '?' + tansParams(config.params);
//       config.params = {};
//       config.url = url.slice(0, -1);
//     }
//
//     if (!isRepeatSubmit && (config.method === 'post' || config.method === 'put')) {
//       const requestObj = {
//         url: config.url,
//         data: typeof config.data === 'object' ? JSON.stringify(config.data) : config.data,
//         time: new Date().getTime()
//       };
//       const sessionObj = cache.session.getJSON('sessionObj');
//       if (!sessionObj) {
//         cache.session.setJSON('sessionObj', requestObj);
//       } else {
//         const { url: s_url, data: s_data, time: s_time } = sessionObj;
//         const interval = 500;
//         if (s_data === requestObj.data && requestObj.time - s_time < interval && s_url === requestObj.url) {
//           const message = '数据正在处理，请勿重复提交';
//           console.warn(`[${s_url}]: ${message}`);
//           return Promise.reject(new Error(message));
//         } else {
//           cache.session.setJSON('sessionObj', requestObj);
//         }
//       }
//     }
//
//     if (import.meta.env.VITE_APP_ENCRYPT === 'true' && isEncrypt && (config.method === 'post' || config.method === 'put')) {
//       const aesKey = generateAesKey();
//       config.headers[encryptHeader] = encrypt(encryptBase64(aesKey));
//       config.data = typeof config.data === 'object'
//         ? encryptWithAes(JSON.stringify(config.data), aesKey)
//         : encryptWithAes(config.data, aesKey);
//     }
//
//     if (config.data instanceof FormData) {
//       delete config.headers['Content-Type'];
//     }
//
//     return config;
//   },
//   (error) => Promise.reject(error)
// );
//
// // ====== 响应拦截器 ======
// service.interceptors.response.use(
//   async (res: AxiosResponse) => {
//
//     // 在 Xcode 中可见的打印语句
//     console.log('响应拦截器 - 成功响应:', res)
//     if (import.meta.env.VITE_APP_ENCRYPT === 'true') {
//       const keyStr = res.headers[encryptHeader];
//       if (keyStr) {
//         const base64Str = decrypt(keyStr);
//         const aesKey = decryptBase64(base64Str.toString());
//         res.data = JSON.parse(decryptWithAes(res.data, aesKey));
//       }
//     }
//
//     const code = res.data.code || HttpStatus.SUCCESS;
//     const msg = errorCode[code] || res.data.msg || errorCode['default'];
//
//     if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
//       return res.data;
//     }
//
//     if (code === 401) {
//       if (!isRelogin.show) {
//         isRelogin.show = true;
//         await showConfirm('登录状态已过期，您可以继续留在该页面，或者重新登录');
//         isRelogin.show = false;
//       }
//       return Promise.reject('无效的会话，或者会话已过期，请重新登录。');
//     } else if (code === HttpStatus.SERVER_ERROR) {
//       await showToast(msg, 'danger');
//       return Promise.reject(new Error(msg));
//     } else if (code === HttpStatus.WARN) {
//       await showToast(msg, 'warning');
//       return Promise.reject(new Error(msg));
//     } else if (code !== HttpStatus.SUCCESS) {
//       await showToast(msg, 'danger');
//       return Promise.reject('error');
//     } else {
//       return Promise.resolve(res.data);
//     }
//   },
//   async (error: any) => {
//     let { message } = error;
//     if (message === 'Network Error') {
//       message = '网络连接异常';
//     } else if (message.includes('timeout')) {
//       message = '系统请求超时';
//     } else if (message.includes('Request failed with status code')) {
//       message = '系统接口' + message.substr(message.length - 3) + '异常';
//     }
//     await showToast(message, 'danger');
//     return Promise.reject(error);
//   }
// );
//
// // ====== 下载方法 ======
// export async function download(url: string, params: any, fileName: string) {
//   await showLoading('正在下载数据，请稍候');
//   return service.post(url, params, {
//     transformRequest: [(params: any) => tansParams(params)],
//     headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
//     responseType: 'blob'
//   })
//     .then(async (resp: any) => {
//       const isLogin = blobValidate(resp);
//       if (isLogin) {
//         const blob = new Blob([resp]);
//         FileSaver.saveAs(blob, fileName);
//       } else {
//         const blob = new Blob([resp]);
//         const resText = await blob.text();
//         const rspObj = JSON.parse(resText);
//         const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
//         await showToast(errMsg, 'danger');
//       }
//       await hideLoading();
//     })
//     .catch(async (r: any) => {
//       console.error(r);
//       await showToast('下载文件出现错误，请联系管理员！', 'danger');
//       await hideLoading();
//     });
// }
//
// // 导出 axios 实例
// export default service;
import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { useUserStore } from '@/store/modules/user';
import { getToken } from '@/utils/auth';
import { tansParams, blobValidate } from '@/utils/fengzhi';
import cache from '@/plugins/cache';
import { HttpStatus } from '@/enums/RespEnum';
import { errorCode } from '@/utils/errorCode';
import FileSaver from 'file-saver';
import { getLanguage } from '@/lang';
import { encryptBase64, encryptWithAes, generateAesKey, decryptWithAes, decryptBase64 } from '@/utils/crypto';
import { encrypt, decrypt } from '@/utils/jsencrypt';
import router from '@/router';
import { toastController, alertController, loadingController } from '@ionic/vue';

const encryptHeader = 'x-client-id';
let downloadLoadingInstance: HTMLIonLoadingElement | null = null;

// 是否显示重新登录
export const isRelogin = { show: false };

export const globalHeaders = () => ({
  Authorization: 'Bearer ' + getToken(),
  clientid: import.meta.env.VITE_APP_CLIENT_ID
});

// axios 默认配置
axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8';
axios.defaults.headers['clientid'] = import.meta.env.VITE_APP_CLIENT_ID;

const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 50000
});

// ====== Ionic Toast ======
async function showToast(message: string, color: 'success' | 'warning' | 'danger' = 'success') {
  const toast = await toastController.create({
    message,
    color,
    duration: 3000,
    position: 'top',
    mode: 'ios',
    cssClass: 'custom-toast'
  });
  await toast.present();
}

// ====== Ionic Confirm ======
async function showConfirm(message: string, header = '系统提示') {
  const alert = await alertController.create({
    header,
    message,
    buttons: [
      { text: '取消', role: 'cancel' },
      {
        text: '重新登录',
        handler: () => {
          useUserStore().logout().then(() => {
            router.replace({
              path: '/login',
              query: { redirect: encodeURIComponent(router.currentRoute.value.fullPath || '/') }
            });
          });
        }
      }
    ]
  });
  await alert.present();
}

// ====== Ionic Loading ======
async function showLoading(message = '请稍候...') {
  downloadLoadingInstance = await loadingController.create({
    message,
    spinner: 'lines',
    backdropDismiss: false
  });
  await downloadLoadingInstance.present();
}

async function hideLoading() {
  if (downloadLoadingInstance) {
    await downloadLoadingInstance.dismiss();
    downloadLoadingInstance = null;
  }
}

// ====== 请求拦截器 ======
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 打印请求信息
    console.log('====== Axios Request ======');
    console.log("API:", import.meta.env.VITE_APP_BASE_API);
    console.log('URL:', config.url);
    console.log('Method:', config.method);
    console.log('Headers:', config.headers);
    console.log('Params:', config.params);
    console.log('Data:', config.data);
    console.log('==========================');

    config.headers['Content-Language'] = getLanguage();

    const isToken = config.headers?.isToken === false;
    const isRepeatSubmit = config.headers?.repeatSubmit === false;
    const isEncrypt = config.headers?.isEncrypt === 'true';

    if (getToken() && !isToken) {
      config.headers['Authorization'] = 'Bearer ' + getToken();
    }

    if (config.method === 'get' && config.params) {
      let url = config.url + '?' + tansParams(config.params);
      config.params = {};
      config.url = url.slice(0, -1);
    }

    if (!isRepeatSubmit && (config.method === 'post' || config.method === 'put')) {
      const requestObj = {
        url: config.url,
        data: typeof config.data === 'object' ? JSON.stringify(config.data) : config.data,
        time: new Date().getTime()
      };
      const sessionObj = cache.session.getJSON('sessionObj');
      if (!sessionObj) {
        cache.session.setJSON('sessionObj', requestObj);
      } else {
        const { url: s_url, data: s_data, time: s_time } = sessionObj;
        const interval = 500;
        if (s_data === requestObj.data && requestObj.time - s_time < interval && s_url === requestObj.url) {
          const message = '数据正在处理，请勿重复提交';
          console.warn(`[${s_url}]: ${message}`);
          return Promise.reject(new Error(message));
        } else {
          cache.session.setJSON('sessionObj', requestObj);
        }
      }
    }

    if (import.meta.env.VITE_APP_ENCRYPT === 'true' && isEncrypt && (config.method === 'post' || config.method === 'put')) {
      const aesKey = generateAesKey();
      config.headers[encryptHeader] = encrypt(encryptBase64(aesKey));
      config.data = typeof config.data === 'object'
        ? encryptWithAes(JSON.stringify(config.data), aesKey)
        : encryptWithAes(config.data, aesKey);
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ====== 响应拦截器 ======
service.interceptors.response.use(
  async (res: AxiosResponse) => {
    // 在 Xcode 中可见的打印语句
    console.log('响应拦截器 - 成功响应:', res);

    if (import.meta.env.VITE_APP_ENCRYPT === 'true') {
      const keyStr = res.headers[encryptHeader];
      if (keyStr) {
        const base64Str = decrypt(keyStr);
        const aesKey = decryptBase64(base64Str.toString());
        res.data = JSON.parse(decryptWithAes(res.data, aesKey));
      }
    }

    const code = res.data.code || HttpStatus.SUCCESS;
    const msg = errorCode[code] || res.data.msg || errorCode['default'];

    // 处理 blob 响应
    if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
      return res.data;
    }

    // 处理各种业务错误码
    if (code === 401) {
      if (!isRelogin.show) {
        isRelogin.show = true;
        await showConfirm('登录状态已过期，您可以继续留在该页面，或者重新登录');
        isRelogin.show = false;
      }
      const error = new Error('无效的会话，或者会话已过期，请重新登录。');
      (error as any).isHandled = true;
      return Promise.reject(error);
    } else if (code === HttpStatus.SERVER_ERROR) {
      await showToast(msg, 'danger');
      const error = new Error(msg);
      (error as any).isHandled = true;
      return Promise.reject(error);
    } else if (code === HttpStatus.WARN) {
      await showToast(msg, 'warning');
      const error = new Error(msg);
      (error as any).isHandled = true;
      return Promise.reject(error);
    } else if (code !== HttpStatus.SUCCESS) {
      await showToast(msg, 'danger');
      const error = new Error(msg);
      (error as any).isHandled = true;
      return Promise.reject(error);
    } else {
      return Promise.resolve(res.data);
    }
  },
  async (error: any) => {
    // 检查错误是否已经被处理过（已经有弹窗提示）
    if (error.isHandled) {
      return Promise.reject(error);
    }

    // 处理网络错误和HTTP错误
    let { message } = error;

    if (message === 'Network Error') {
      message = '网络连接异常';
      await showToast(message, 'danger');
    } else if (message.includes('timeout')) {
      message = '系统请求超时';
      await showToast(message, 'danger');
    } else if (message.includes('Request failed with status code')) {
      const statusCode = message.match(/\d{3}/);
      if (statusCode) {
        message = `系统接口${statusCode[0]}异常`;
      } else {
        message = '系统接口异常';
      }
      await showToast(message, 'danger');
    } else if (message === '数据正在处理，请勿重复提交') {
      await showToast(message, 'warning');
    } else {
      await showToast(message, 'danger');
    }

    return Promise.reject(error);
  }
);

// ====== 下载方法 ======
export async function download(url: string, params: any, fileName: string) {
  await showLoading('正在下载数据，请稍候');
  return service.post(url, params, {
    transformRequest: [(params: any) => tansParams(params)],
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    responseType: 'blob'
  })
    .then(async (resp: any) => {
      const isLogin = blobValidate(resp);
      if (isLogin) {
        const blob = new Blob([resp]);
        FileSaver.saveAs(blob, fileName);
      } else {
        const blob = new Blob([resp]);
        const resText = await blob.text();
        const rspObj = JSON.parse(resText);
        const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
        await showToast(errMsg, 'danger');
      }
      await hideLoading();
    })
    .catch(async (r: any) => {
      console.error(r);
      if (!r.isHandled) {
        await showToast('下载文件出现错误，请联系管理员！', 'danger');
      }
      await hideLoading();
    });
}

// 导出 axios 实例
export default service;
