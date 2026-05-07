<template>
  <ion-page>

    <!-- 顶部 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/login" />
        </ion-buttons>
        <ion-title>隐私政策</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 内容 -->
    <ion-content class="agreement-content">

      <!-- 富文本渲染 -->
      <div
        class="agreement-wrapper"
        v-html="privacyHtml"
      ></div>

    </ion-content>

  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent
} from '@ionic/vue'

/**
 * 隐私政策HTML
 */
const privacyHtml = ref('')

/**
 * 模拟后端数据
 */
const mockPrivacy = `
<h2>隐私政策</h2>

<p>
我们非常重视您的隐私保护。本隐私政策旨在说明我们如何收集、使用和保护您的个人信息。
</p>

<h3>一、信息收集</h3>
<p>
在您使用归语服务时，我们可能会收集您的手机号、设备信息以及必要的应用使用数据，用于提供基础服务。
</p>

<h3>二、信息使用</h3>
<p>
收集的信息仅用于提供和优化服务，不会用于未经授权的用途。
</p>

<h3>三、信息保护</h3>
<p>
我们采用合理的安全措施保护您的信息安全，防止未经授权的访问或泄露。
</p>

<h3>四、信息共享</h3>
<p>
除法律法规要求或获得用户授权外，我们不会向第三方披露您的个人信息。
</p>

<h3>五、政策更新</h3>
<p>
隐私政策可能会根据法律法规或业务发展进行更新，请您定期查看最新版本。
</p>
`

/**
 * 获取隐私政策
 */
const getPrivacy = async () => {
  // 未来换接口
  // const res = await getPrivacyApi()

  privacyHtml.value = mockPrivacy
}

onMounted(() => {
  getPrivacy()
})
</script>

<style scoped>
.agreement-content {
  --background: #ffffff;
}

/* 内容区域 */
.agreement-wrapper {
  padding: 20px 16px;
  font-size: 14px;
  line-height: 1.8;
  color: #333;
}

/* 富文本样式 */
.agreement-wrapper :deep(h1) {
  font-size: 22px;
  margin-bottom: 16px;
}

.agreement-wrapper :deep(h2) {
  font-size: 20px;
  margin-bottom: 12px;
}

.agreement-wrapper :deep(h3) {
  font-size: 16px;
  margin-top: 16px;
}

.agreement-wrapper :deep(p) {
  margin: 10px 0;
}

.agreement-wrapper :deep(ul) {
  padding-left: 18px;
}

.agreement-wrapper :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}
</style>
