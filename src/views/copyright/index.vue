<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>版权声明</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- 加载状态（模拟：默认不显示） -->
      <div v-if="loading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>加载中...</p>
      </div>

      <!-- 错误状态（模拟：默认不显示） -->
      <div v-else-if="error" class="error-container">
        <ion-icon :icon="alertCircleOutline" size="large"></ion-icon>
        <p>{{ error }}</p>
        <ion-button @click="fetchData">重试</ion-button>
      </div>

      <!-- 内容 -->
      <div v-else class="copyright-container">
        <h2>© {{ data.year }} {{ data.companyName }}</h2>
        <p>保留所有权利。</p>

        <ion-list class="legal-list" :inset="true">
          <ion-item v-for="(item, index) in data.items" :key="index">
            <ion-label>
              <h3>{{ item.title }}</h3>
              <p>{{ item.content }}</p>
            </ion-label>
          </ion-item>
        </ion-list>

        <p class="footer-note">
          如果您有任何疑问，请联系我们：<br />
          <a :href="'mailto:' + data.contactEmail">{{ data.contactEmail }}</a>
        </p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonSpinner,
  IonIcon,
  IonButton
} from '@ionic/vue';
import { alertCircleOutline } from 'ionicons/icons';

// 静态数据（模拟后端返回）
const data = ref({
  year: '2025',
  companyName: 'Your Company Name',
  items: [
    { title: '使用条款', content: '本应用程序及其内容受版权法保护。未经授权禁止复制、分发或修改。' },
    { title: '隐私政策', content: '我们尊重您的隐私。请阅读我们的完整隐私政策以了解我们如何收集和使用您的信息。' },
  ],
  contactEmail: 'support@yourcompany.com'
});

// 模拟加载和错误状态（默认关闭）
const loading = ref(false);
const error = ref('');

// 模拟获取数据的方法（可直接替换为真实 API 调用）
const fetchData = async () => {
  loading.value = true;
  error.value = '';
  try {
    // 模拟异步请求
    await new Promise(resolve => setTimeout(resolve, 1000));
    // 如果请求成功，data.value 已被静态数据填充，这里保留原样
    // 若需真实接口，请替换为：
    // const response = await fetch('your-api-endpoint');
    // data.value = await response.json();
  } catch (err) {
    error.value = '加载失败，请重试';
  } finally {
    loading.value = false;
  }
};

// 如果不需要模拟加载，可注释掉下一行
// fetchData();
</script>

<style scoped>
.copyright-container {
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 20px 0 8px;
  color: var(--ion-text-color);
}

p {
  font-size: 1rem;
  line-height: 1.5;
  color: var(--ion-color-medium);
  margin: 0 0 24px;
}

.legal-list {
  margin: 24px 0;
}

ion-item {
  --padding-start: 0;
  --inner-padding-end: 0;
}

ion-item h3 {
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 6px;
  color: var(--ion-text-color);
}

ion-item p {
  font-size: 0.95rem;
  margin: 0;
  white-space: normal;
}

.footer-note {
  margin-top: 32px;
  text-align: center;
  font-size: 0.9rem;
}

a {
  color: var(--ion-color-primary);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  gap: 16px;
  color: var(--ion-color-medium);
}
</style>
