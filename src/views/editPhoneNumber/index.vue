<template>
  <ion-page>
    <!-- 头部导航 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>手机号修改</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 页面内容 -->
    <ion-content :fullscreen="true" class="ion-padding">
      <!-- 当前手机号展示 -->
      <div class="current-phone">
        <ion-label>当前手机号：152****1235</ion-label>
      </div>

      <!-- 新手机号输入 -->
      <ion-item class="input-item">
        <ion-input
          v-model="newPhone"
          placeholder="请输入新手机号"
          type="tel"
          :maxlength="11"
          @ionInput="validatePhone"
        ></ion-input>
        <ion-button
          slot="end"
          fill="clear"
          :disabled="!isPhoneValid || isCountingDown"
          @click="sendCode"
        >
          {{ countdown > 0 ? `${countdown}s后重发` : '发送验证码' }}
        </ion-button>
      </ion-item>

      <!-- 验证码输入 -->
      <ion-item class="input-item">
        <ion-input
          v-model="code"
          placeholder="请输入短信验证码"
          type="number"
          :maxlength="6"
        ></ion-input>
      </ion-item>

      <!-- 确认按钮 -->
      <ion-button
        expand="block"
        class="confirm-btn"
        :disabled="!isFormValid"
        @click="confirmChange"
      >
        确认
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonLabel, IonItem, IonInput, IonButton, toastController } from '@ionic/vue';

// 数据状态
const newPhone = ref(''); // 新手机号
const code = ref('');     // 验证码
const isPhoneValid = ref(false); // 手机号是否有效
const isCountingDown = ref(false); // 是否正在倒计时
const countdown = ref(0); // 倒计时秒数

// 计算属性：判断表单是否完全有效（手机号正确且验证码已填）
const isFormValid = computed(() => {
  return isPhoneValid.value && code.value.length === 6;
});

// 方法：验证手机号格式
const validatePhone = () => {
  const phoneRegex = /^1[3-9]\d{9}$/;
  isPhoneValid.value = phoneRegex.test(newPhone.value);
};

// 方法：发送验证码（模拟逻辑）
const sendCode = () => {
  // 这里应该调用你的API发送验证码
  console.log('发送验证码到:', newPhone.value);

  // 模拟发送成功，启动倒计时
  isCountingDown.value = true;
  countdown.value = 60;

  const timer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(timer);
      isCountingDown.value = false;
    }
  }, 1000);

  // 模拟Toast提示
  presentToast('验证码已发送，请查收短信');
};

// 方法：确认修改
const confirmChange = () => {
  // 这里应该调用你的API提交修改
  console.log('提交修改：新号码', newPhone.value, '验证码', code.value);
  presentToast('手机号修改成功！');
};

// 模拟 Toast 提示
// 模拟 Toast 提示
const presentToast = async (msg: string) => {
  const toast = await toastController.create({
    message: msg,
    duration: 2000,
    position: 'bottom',
  });
  return toast.present();
};
</script>

<style scoped>
/* 页面样式优化 */
.current-phone {
  text-align: center;
  padding: 20px 0;
  font-size: 16px;
  color: #666;
}

.input-item {
  --background: #f5f5f5;
  --border-radius: 8px;
  margin-bottom: 15px;
}

/* 确认按钮样式 */
.confirm-btn {
  --background: #4285f4;
  --border-radius: 8px;
  margin-top: 20px;
  font-weight: bold;
}

/* 禁用状态样式 */
.confirm-btn:disabled {
  --background: #a0a0a0;
  opacity: 0.8;
}
</style>
