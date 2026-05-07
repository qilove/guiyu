import { alertController, loadingController, toastController } from '@ionic/vue';

let loadingInstance: HTMLIonLoadingElement | null = null;

export default {
  // 消息提示 (Ionic 使用 Toast)
  async msg(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 2000,
      position: 'top',
      color: 'primary'
    });
    await toast.present();
  },

  // 错误消息
  async msgError(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 2000,
      position: 'top',
      color: 'danger'
    });
    await toast.present();
  },

  // 成功消息
  async msgSuccess(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 2000,
      position: 'top',
      color: 'success'
    });
    await toast.present();
  },

  // 警告消息
  async msgWarning(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 2000,
      position: 'top',
      color: 'warning'
    });
    await toast.present();
  },

  // 弹出提示
  async alert(content: any) {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      buttons: ['确定']
    });
    await alert.present();
  },

  // 错误提示
  async alertError(content: any) {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      buttons: ['确定'],
      cssClass: 'error-alert'
    });
    await alert.present();
  },

  // 成功提示
  async alertSuccess(content: any) {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      buttons: ['确定'],
      cssClass: 'success-alert'
    });
    await alert.present();
  },

  // 警告提示
  async alertWarning(content: any) {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      buttons: ['确定'],
      cssClass: 'warning-alert'
    });
    await alert.present();
  },

  // 通知提示 (Ionic 没有直接对应的 Notification，使用 Toast 替代)
  async notify(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 3000,
      position: 'bottom',
      color: 'primary'
    });
    await toast.present();
  },

  // 错误通知
  async notifyError(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 3000,
      position: 'bottom',
      color: 'danger'
    });
    await toast.present();
  },

  // 成功通知
  async notifySuccess(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 3000,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  },

  // 警告通知
  async notifyWarning(content: any) {
    const toast = await toastController.create({
      message: content,
      duration: 3000,
      position: 'bottom',
      color: 'warning'
    });
    await toast.present();
  },

  // 确认窗体
  async confirm(content: any): Promise<boolean> {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      buttons: [
        {
          text: '取消',
          role: 'cancel',
          handler: () => {
            return false;
          }
        },
        {
          text: '确定',
          handler: () => {
            return true;
          }
        }
      ]
    });

    await alert.present();
    const { role } = await alert.onDidDismiss();
    return role === '确定';
  },

// 提交内容 (Ionic Alert 支持输入框)
  async prompt(content: any): Promise<{ value: string | null; role: string }> {
    const alert = await alertController.create({
      header: '系统提示',
      message: content,
      inputs: [
        {
          name: 'inputValue',
          type: 'text',
          placeholder: '请输入'
        }
      ],
      buttons: [
        {
          text: '取消',
          role: 'cancel',
          handler: () => {
            return { value: null };
          }
        },
        {
          text: '确定',
          handler: (data) => {
            return { value: data?.inputValue || '' };
          }
        }
      ]
    });

    await alert.present();
    const { data, role } = await alert.onDidDismiss();

    // 安全地处理返回值
    let value: string | null = null;
    let resultRole: string = 'cancel';

    if (role === 'confirm' && data && typeof data === 'object' && 'value' in data) {
      value = (data as any).value || null;
      resultRole = 'confirm';
    } else if (role === 'cancel') {
      resultRole = 'cancel';
    } else {
      resultRole = role || 'cancel';
    }

    return { value, role: resultRole };
  },

  // 打开遮罩层
  async loading(content: string) {
    loadingInstance = await loadingController.create({
      message: content,
      spinner: 'circles',
      translucent: true,
      backdropDismiss: false
    });
    await loadingInstance.present();
  },

  // 关闭遮罩层
  async closeLoading() {
    if (loadingInstance) {
      await loadingInstance.dismiss();
      loadingInstance = null;
    }
  }
};
