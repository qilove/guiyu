<template>
  <ion-page>

    <!-- 顶部 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/settings" />
        </ion-buttons>
        <ion-title>关于我们</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="about-content">

      <!-- Logo区域 -->
      <div class="logo-box">
        <img :src="logo" class="logo" />
        <h2 class="app-name">归语</h2>
        <p class="version">版本号 v0.0.1</p>
      </div>

      <!-- 功能列表 -->
      <ion-list class="menu-list" inset>

        <ion-item button detail @click="goPrivacy">
          <ion-label>隐私政策</ion-label>
        </ion-item>

        <ion-item button detail @click="goSales">
          <ion-label>销售政策</ion-label>
        </ion-item>

        <ion-item button detail @click="goAgreement">
          <ion-label>使用条款</ion-label>
        </ion-item>

        <ion-item button detail @click="goCopyright">
          <ion-label>版权声明</ion-label>
        </ion-item>

      </ion-list>

      <!-- 底部联系方式 -->
      <div class="footer">
        <p>如有问题或建议，请登录 qiye.aliyun.com/</p>
        <p>联系我们：feedback@willtell.cc</p>
      </div>

    </ion-content>

  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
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
  IonLabel
} from '@ionic/vue'
import logo from '@/assets/logo/logo4.png';
const router = useRouter()

const goPrivacy = () => {
  router.push('/privacy-policy')
}

const goSales = () => {
  router.push('/sales-policy')
}

const goAgreement = () => {
  router.push('/user-agreement')
}

const goCopyright = () => {
  router.push('/copyright')
}
</script>

<style scoped>

.about-content {
  --background: #f4f5f7;
}

/* Logo区域 */
.logo-box {
  text-align: center;
  padding: 40px 0 30px;
}

.logo {
  width: 90px;
  height: 90px;
}

.app-name {
  font-size: 22px;
  margin-top: 10px;
  font-weight: 600;
}

.version {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}

/* 菜单列表 */
.menu-list {
  margin-top: 10px;
  border-radius: 14px;
  overflow: hidden;
}

/* 底部 */
.footer {
  text-align: center;
  margin-top: 60px;
  font-size: 13px;
  color: #999;
  line-height: 1.6;
}

</style>
