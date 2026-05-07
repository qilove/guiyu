<template>
  <ion-page>

    <!-- 顶部 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/login" />
        </ion-buttons>
        <ion-title>用户服务协议</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 内容 -->
    <ion-content class="agreement-content">

      <!-- 富文本 -->
      <div
        class="agreement-wrapper"
        v-html="agreementHtml"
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
 * 协议HTML
 */
const agreementHtml = ref('')

/**
 * 模拟接口数据
 */
const mockAgreement = `
<h2>用户服务协议</h2>

<p>
欢迎使用“归语”应用。本协议是您与归语平台之间关于使用本应用服务所订立的协议。
</p>

<h3>一、服务说明</h3>
<p>
归语是一款用于记录与传递信息的应用，用户可以通过本应用保存重要信息并在指定条件触发后发送给指定联系人。
</p>

<h3>二、用户责任</h3>
<p>
用户在使用本应用时应遵守国家法律法规，不得利用本平台从事任何违法行为。
</p>

<h3>三、账号安全</h3>
<p>
用户需妥善保管账号及密码信息，因用户个人原因导致的账号安全问题，由用户自行承担责任。
</p>

<h3>四、服务变更</h3>
<p>
我们可能根据业务发展需要对服务进行调整或更新，并会在必要时通过应用内公告进行通知。
</p>

<h3>五、协议更新</h3>
<p>
本协议可能会不定期更新，更新后的协议将在应用内发布并立即生效。
</p>
`

/**
 * 获取协议
 */
const getAgreement = async () => {
  // 这里未来换成接口
  // const res = await getAgreementApi()

  agreementHtml.value = mockAgreement
}

onMounted(() => {
  getAgreement()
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
}
</style>
