import { getToken } from '@/utils/auth';
import { toastController } from '@ionic/vue';
import { useNoticeStore } from '@/store/modules/notice';

// 初始化 SSE
export const initSSE = (url: any) => {
  if (import.meta.env.VITE_APP_SSE === 'false') {
    return;
  }

  url = url + '?Authorization=Bearer ' + getToken() + '&clientid=' + import.meta.env.VITE_APP_CLIENT_ID;

  const { data, error } = useEventSource(url, [], {
    autoReconnect: {
      retries: 5,
      delay: 5000,
      onFailed() {
        console.log('Failed to connect after 5 retries');
        // 可以在这里添加重连失败的处理
      }
    }
  });

  watch(error, () => {
    if (error.value) {
      console.log('SSE connection error:', error.value);
      error.value = null;
    }
  });

  watch(data, async () => {
    if (!data.value) return;

    try {
      // 添加到store
      useNoticeStore().addNotice({
        message: data.value,
        read: false,
        time: new Date().toLocaleString()
      });

      // 使用 Ionic Toast 显示通知
      const toast = await toastController.create({
        message: data.value,
        duration: 3000,
        position: 'top',
        color: 'primary',
        cssClass: 'sse-toast'
      });
      await toast.present();

    } catch (error) {
      console.error('显示SSE消息失败:', error);
    } finally {
      data.value = null;
    }
  });
};
// import { getToken } from '@/utils/auth';
// import { ElNotification } from 'element-plus';
// import { useNoticeStore } from '@/store/modules/notice';
//
// // 初始化
// export const initSSE = (url: any) => {
//   if (import.meta.env.VITE_APP_SSE === 'false') {
//     return;
//   }
//
//   url = url + '?Authorization=Bearer ' + getToken() + '&clientid=' + import.meta.env.VITE_APP_CLIENT_ID;
//   const { data, error } = useEventSource(url, [], {
//     autoReconnect: {
//       retries: 5,
//       delay: 5000,
//       onFailed() {
//         console.log('Failed to connect after 5 retries');
//       }
//     }
//   });
//
//   watch(error, () => {
//     console.log('SSE connection error:', error.value);
//     error.value = null;
//   });
//
//   watch(data, () => {
//     if (!data.value) return;
//     useNoticeStore().addNotice({
//       message: data.value,
//       read: false,
//       time: new Date().toLocaleString()
//     });
//     ElNotification({
//       title: '消息',
//       message: data.value,
//       type: 'success',
//       duration: 3000
//     });
//     data.value = null;
//   });
// };
