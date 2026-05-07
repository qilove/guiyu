<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <ion-card class="subscription-card">
        <div class="title-section">
          <h1>月度会员自动续费</h1>
          <p>¥1/月</p>
        </div>

        <div class="details-section">
          <h2>续费详情</h2>
          <ul>
            <li>
              <span>当前状态</span>
              <span>{{ subscriptionInfo.currentStatus }}</span>
            </li>
            <li>
              <span>订阅时间</span>
              <span>{{ subscriptionInfo.subscriptionTime }}</span>
            </li>
            <li>
              <span>下次扣费日期</span>
              <span>{{ subscriptionInfo.nextDeductDate }}</span>
            </li>
          </ul>
        </div>

        <div class="button-section">
          <!-- 绑定点击事件 -->
          <ion-button expand="block" @click="handleCancel">关闭服务</ion-button>
        </div>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { alertController, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonButton, IonCard } from '@ionic/vue';

// 你的数据接口
interface SubscriptionInfo {
  currentStatus: string;
  subscriptionTime: string;
  nextDeductDate: string;
}

// 初始化数据
const subscriptionInfo = ref<SubscriptionInfo>({
  currentStatus: '生效中',
  subscriptionTime: '2025-08-12 15:24:30',
  nextDeductDate: '2025-09-12',
});

// 定义取消服务的处理函数
const handleCancel = async () => {
  // 调用 confirm 方法弹出弹窗
  const isConfirmed = await confirm('确定要取消自动续费吗？取消后，订阅到期后将不再自动续费');

  // 如果用户点击了“确定”
  if (isConfirmed) {
    console.log('用户确认取消，正在执行取消逻辑...');
    // 这里添加你的取消订阅逻辑（例如调用 API）
    // await cancelSubscriptionApi();
  } else {
    // 用户点击了“取消”，什么也不做
    console.log('用户取消了操作');
  }
};

// ==========================================
// 以下是你的工具函数（已集成到 setup 中）
// ==========================================

/**
 * 确认窗体
 * @param content 提示内容
 * @returns Promise<boolean> - true表示确认，false表示取消
 */
const confirm = (content: string): Promise<boolean> => {
  return new Promise((resolve) => {
    alertController
      .create({
        header: '系统提示',
        message: content,
        buttons: [
          {
            text: '取消',
            role: 'cancel',
            handler: () => {
              resolve(false); // 返回 false
            },
          },
          {
            text: '确定',
            handler: () => {
              resolve(true); // 返回 true
            },
          },
        ],
      })
      .then((alert) => {
        alert.present();
      });
  });
};
</script>

<style scoped>
/* 样式保持不变 */
.subscription-card {
  border-radius: 12px;
  overflow: hidden;
  margin: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.title-section {
  background-color: #b3d1f4;
  color: #333;
  padding: 20px;
  text-align: center;
}

.title-section h1 {
  font-size: 18px;
  margin: 0 0 4px 0;
  font-weight: 600;
}

.title-section p {
  font-size: 16px;
  margin: 0;
  font-weight: bold;
}

.details-section {
  padding: 20px;
}

.details-section h2 {
  font-size: 15px;
  color: #333;
  margin: 0 0 16px 0;
  font-weight: normal;
}

.details-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.details-section li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
  color: #555;
}

.details-section li span:first-child {
  color: #666;
}

.button-section {
  padding: 16px;
}

.button-section ion-button {
  --background: #4a90e2;
  --border-radius: 8px;
  font-size: 16px;
  height: 48px;
  font-weight: 500;
}
</style>
