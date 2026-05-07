import { getToken } from '@/utils/auth';
import { toastController } from '@ionic/vue';
import { useNoticeStore } from '@/store/modules/notice';

// 初始化socket
export const initWebSocket = (url: any) => {
  if (import.meta.env.VITE_APP_WEBSOCKET === 'false') {
    return;
  }
  url = url + '?Authorization=Bearer ' + getToken() + '&clientid=' + import.meta.env.VITE_APP_CLIENT_ID;

  useWebSocket(url, {
    autoReconnect: {
      // 重连最大次数
      retries: 3,
      // 重连间隔
      delay: 1000,
      onFailed() {
        console.log('websocket重连失败');
      }
    },
    heartbeat: {
      message: JSON.stringify({ type: 'ping' }),
      // 发送心跳的间隔
      interval: 10000,
      // 接收到心跳response的超时时间
      pongTimeout: 2000
    },
    onConnected() {
      console.log('websocket已经连接');
    },
    onDisconnected() {
      console.log('websocket已经断开');
    },
    onMessage: async (_, e) => {
      if (e.data.indexOf('ping') > 0) {
        return;
      }

      // 添加到store
      useNoticeStore().addNotice({
        message: e.data,
        read: false,
        time: new Date().toLocaleString()
      });

      // 使用 Ionic Toast 显示通知
      try {
        const toast = await toastController.create({
          message: e.data,
          duration: 3000,
          position: 'top',
          color: 'primary',
          cssClass: 'notice-toast'
        });
        await toast.present();
      } catch (error) {
        console.error('显示通知失败:', error);
      }
    }
  });
};
