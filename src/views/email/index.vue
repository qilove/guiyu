<template>
  <ion-page>
    <!-- 顶部导航栏 -->
    <ion-header>
      <ion-toolbar>
        <!-- 左侧返回按钮 -->
        <div slot="start" class="back-button" @click="goBack">
          <ArrowLeft class="back-icon" />
        </div>
        <!-- 标题 -->
        <ion-title>邮箱修改</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 页面内容区域 -->
    <ion-content :fullscreen="true" class="ion-padding">
      <!-- 表单容器 -->
      <div class="form-container">
        <!-- 邮箱标签 -->
        <div class="form-label">邮箱:</div>

        <!-- 输入框 -->
        <ion-input
          v-model="email"
          placeholder="请输入邮箱"
          class="email-input"
          type="email"
        ></ion-input>
      </div>

      <!-- 底部确认按钮 -->
      <div class="button-container">
        <ion-button expand="block" @click="confirm">确认</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton } from '@ionic/vue';
import { ref } from 'vue';
import { ArrowLeft } from 'lucide-vue-next'; // 引入 Lucide 返回箭头图标
import { useRouter } from 'vue-router'; // 用于路由跳转

const router = useRouter();
const email = ref(''); // 绑定邮箱输入值

// 返回上一页逻辑
const goBack = () => {
  router.back();
};

// 确认按钮逻辑
const confirm = () => {
  if (!email.value) {
    // 这里可以使用 Ionic 的 Toast 或 Alert 提示
    console.log('请输入邮箱');
    return;
  }
  console.log('提交的邮箱:', email.value);
  // TODO: 这里添加提交接口逻辑
  router.back(); // 模拟提交后返回
};
</script>

<style scoped>
/* --- 样式优化 --- */

/* 顶部返回图标样式 */
.back-icon {
  width: 24px;
  height: 24px;
  color: #000; /* 图标颜色 */
}

/* 表单容器间距 */
.form-container {
  margin: 20px 16px;
}

/* 标签样式 */
.form-label {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #333;
}

/* 输入框样式 */
.email-input {
  --background: #f5f5f5; /* 背景色 */
  --padding-start: 12px;
  --padding-end: 12px;
  --border-radius: 8px;
  --placeholder-color: #999;
  font-size: 14px;
  height: 44px;
}

/* 按钮容器 */
.button-container {
  padding: 0 16px;
  margin-top: 40px; /* 按钮距离上方内容的间距 */
}

/* 按钮样式 (如果需要自定义蓝色) */
ion-button {
  --background: #4880FF; /* 你可以调整这个蓝色值 */
  --border-radius: 8px;
  font-weight: 500;
}
</style>
