import axios from 'axios';
import FileSaver from 'file-saver';
import errorCode from '@/utils/errorCode';
import { blobValidate } from '@/utils/fengzhi';
import { loadingController, toastController } from '@ionic/vue';
import { globalHeaders } from '@/utils/request';

const baseURL = import.meta.env.VITE_APP_BASE_API;

class DownloadService {
  private loadingInstance: HTMLIonLoadingElement | null = null;

  // 显示加载中
  private async showLoading(message: string = '正在下载数据，请稍候') {
    this.loadingInstance = await loadingController.create({
      message: message,
      spinner: 'circles',
      translucent: true,
      backdropDismiss: false,
      cssClass: 'download-loading'
    });
    await this.loadingInstance.present();
  }

  // 关闭加载
  private async hideLoading() {
    if (this.loadingInstance) {
      await this.loadingInstance.dismiss();
      this.loadingInstance = null;
    }
  }

  // 显示提示消息
  private async showToast(message: string, color: string = 'danger', duration: number = 3000) {
    const toast = await toastController.create({
      message: message,
      duration: duration,
      position: 'top',
      color: color,
      buttons: [
        {
          text: '关闭',
          role: 'cancel',
          icon: 'close'
        }
      ],
      cssClass: 'download-toast'
    });
    await toast.present();
  }

  // 处理错误信息
  private async handleError(data: any) {
    try {
      const resText = await data.text();
      const rspObj = JSON.parse(resText);
      const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
      await this.showToast(errMsg, 'danger');
    } catch (error) {
      console.error('解析错误信息失败:', error);
      await this.showToast('未知错误', 'danger');
    }
  }

  // 通用下载方法
  private async download(url: string, filename?: string, fileType: string = 'octet-stream') {
    try {
      await this.showLoading();

      const res = await axios({
        method: 'get',
        url: url,
        responseType: 'blob',
        headers: globalHeaders()
      });

      const isBlob = blobValidate(res.data);
      if (isBlob) {
        const mimeTypes: Record<string, string> = {
          'zip': 'application/zip',
          'octet-stream': 'application/octet-stream'
        };

        const blob = new Blob([res.data], { type: mimeTypes[fileType] || 'application/octet-stream' });

        // 确定文件名
        const fileName = filename || decodeURIComponent(res.headers['download-filename'] as string);
        FileSaver.saveAs(blob, fileName);

        await this.showToast('下载成功', 'success', 2000);
      } else {
        await this.handleError(res.data);
      }
    } catch (error) {
      console.error('下载失败:', error);
      await this.showToast('下载文件出现错误，请联系管理员！', 'danger');
    } finally {
      await this.hideLoading();
    }
  }

  // 下载OSS文件
  async oss(ossId: string | number) {
    const url = baseURL + '/resource/oss/download/' + ossId;
    await this.download(url);
  }

  // 下载ZIP文件
  async zip(url: string, name: string) {
    const fullUrl = baseURL + url;
    await this.download(fullUrl, name, 'zip');
  }
}

export default new DownloadService();
// import axios from 'axios';
// import FileSaver from 'file-saver';
// import errorCode from '@/utils/errorCode';
// import { blobValidate } from '@/utils/ruoyi';
// import { LoadingInstance } from 'element-plus/es/components/loading/src/loading';
// import { globalHeaders } from '@/utils/request';
//
// const baseURL = import.meta.env.VITE_APP_BASE_API;
// let downloadLoadingInstance: LoadingInstance;
// export default {
//   async oss(ossId: string | number) {
//     const url = baseURL + '/resource/oss/download/' + ossId;
//     downloadLoadingInstance = ElLoading.service({ text: '正在下载数据，请稍候', background: 'rgba(0, 0, 0, 0.7)' });
//     try {
//       const res = await axios({
//         method: 'get',
//         url: url,
//         responseType: 'blob',
//         headers: globalHeaders()
//       });
//       const isBlob = blobValidate(res.data);
//       if (isBlob) {
//         const blob = new Blob([res.data], { type: 'application/octet-stream' });
//         FileSaver.saveAs(blob, decodeURIComponent(res.headers['download-filename'] as string));
//       } else {
//         this.printErrMsg(res.data);
//       }
//       downloadLoadingInstance.close();
//     } catch (r) {
//       console.error(r);
//       ElMessage.error('下载文件出现错误，请联系管理员！');
//       downloadLoadingInstance.close();
//     }
//   },
//   async zip(url: string, name: string) {
//     url = baseURL + url;
//     downloadLoadingInstance = ElLoading.service({ text: '正在下载数据，请稍候', background: 'rgba(0, 0, 0, 0.7)' });
//     try {
//       const res = await axios({
//         method: 'get',
//         url: url,
//         responseType: 'blob',
//         headers: globalHeaders()
//       });
//       const isBlob = blobValidate(res.data);
//       if (isBlob) {
//         const blob = new Blob([res.data], { type: 'application/zip' });
//         FileSaver.saveAs(blob, name);
//       } else {
//         this.printErrMsg(res.data);
//       }
//       downloadLoadingInstance.close();
//     } catch (r) {
//       console.error(r);
//       ElMessage.error('下载文件出现错误，请联系管理员！');
//       downloadLoadingInstance.close();
//     }
//   },
//   async printErrMsg(data: any) {
//     const resText = await data.text();
//     const rspObj = JSON.parse(resText);
//     const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
//     ElMessage.error(errMsg);
//   }
// };
