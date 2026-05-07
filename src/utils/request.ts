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
import { alertController, loadingController } from '@ionic/vue';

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

// 自定义 Toast 样式（Element UI 风格，距离顶部 70px）
let currentToastElement: HTMLDivElement | null = null;
let currentStyleElement: HTMLStyleElement | null = null;
let toastTimer: NodeJS.Timeout | null = null;

async function showToast(message: string, type: 'success' | 'warning' | 'danger' = 'success') {
  // Element UI 风格的配色
  const colorMap = {
    success: '#67c23a',
    warning: '#e6a23c',
    danger: '#f56c6c'
  };

  const bgColorMap = {
    success: '#f0f9eb',
    warning: '#fdf6ec',
    danger: '#fef0f0'
  };

  // 移除已存在的 Toast
  if (currentToastElement) {
    if (currentToastElement.parentNode) {
      currentToastElement.parentNode.removeChild(currentToastElement);
    }
    currentToastElement = null;
  }

  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }

  // 创建弹窗容器
  const toastElement = document.createElement('div');
  toastElement.className = 'custom-toast';
  toastElement.textContent = message;
  document.body.appendChild(toastElement);
  currentToastElement = toastElement;

  // 添加全局样式（只添加一次）
  if (!currentStyleElement) {
    currentStyleElement = document.createElement('style');
    currentStyleElement.textContent = `
      @keyframes customToastFadeInOut {
        0% {
          opacity: 0;
          transform: translateX(-50%) translateY(-20px);
        }
        10% {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        90% {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        100% {
          opacity: 0;
          transform: translateX(-50%) translateY(-20px);
          visibility: hidden;
        }
      }
    `;
    document.head.appendChild(currentStyleElement);
  }

  // 应用样式（距离顶部 70px）
  toastElement.style.cssText = `
    position: fixed;
    top: 70px;
    left: 50%;
    transform: translateX(-50%);
    background: ${bgColorMap[type]};
    color: ${colorMap[type]};
    border-radius: 8px;
    padding: 10px 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    line-height: 1.5;
    font-weight: 500;
    z-index: 100000;
    white-space: nowrap;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    pointer-events: none;
    animation: customToastFadeInOut 2s ease-in-out forwards;
    max-width: 80vw;
    text-align: center;
  `;

  // 长文本换行处理
  if (message.length > 30) {
    toastElement.style.whiteSpace = 'normal';
    toastElement.style.maxWidth = '300px';
    toastElement.style.wordBreak = 'break-word';
  }

  // 2秒后移除弹窗
  toastTimer = setTimeout(() => {
    if (currentToastElement && currentToastElement.parentNode) {
      currentToastElement.parentNode.removeChild(currentToastElement);
      currentToastElement = null;
    }
    toastTimer = null;
  }, 2000);
}

// 清除所有 Toast
function clearToast() {
  if (currentToastElement && currentToastElement.parentNode) {
    currentToastElement.parentNode.removeChild(currentToastElement);
    currentToastElement = null;
  }
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
}

// ====== Ionic Confirm (保留，因为需要 Ionic 的 alert) ======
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

// ====== Ionic Loading (保留，因为需要 Ionic 的 loading) ======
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
    // console.log('====== Axios Request ======');
    // console.log("API:", import.meta.env.VITE_APP_BASE_API);
    // console.log('URL:', config.url);
    // console.log('Method:', config.method);
    // console.log('Headers:', config.headers);
    // console.log('Params:', config.params);
    // console.log('Data:', config.data);
    // console.log('==========================');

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
    // console.log('响应拦截器 - 成功响应:', res);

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
      // 提取HTTP状态码
      const statusCode = message.match(/\d{3}/);
      if (statusCode) {
        message = `系统接口${statusCode[0]}异常`;
      } else {
        message = '系统接口异常';
      }
      await showToast(message, 'danger');
    } else if (message === '数据正在处理，请勿重复提交') {
      // 重复提交的错误，显示提示
      await showToast(message, 'warning');
    } else {
      // 其他未处理的错误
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
      // 避免重复提示，检查错误是否已被处理
      if (!r.isHandled) {
        await showToast('下载文件出现错误，请联系管理员！', 'danger');
      }
      await hideLoading();
    });
}

// 导出 axios 实例
export default service;
