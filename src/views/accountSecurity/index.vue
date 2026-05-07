<template>
  <ion-page>
    <!-- 顶部导航栏 -->
    <ion-header>
      <ion-toolbar class="custom-toolbar">
        <ion-buttons slot="start">
          <ion-back-button default-href="/" color="dark"></ion-back-button>
        </ion-buttons>
        <!-- 标题可根据需要开启 -->
        <!-- <ion-title size="small" class="header-title">账号设置 - 账号与安全</ion-title> -->
      </ion-toolbar>
    </ion-header>

    <!-- 主要内容区域 -->
    <ion-content :fullscreen="true" class="custom-bg">

      <!-- 用户信息卡片容器 -->
      <div class="info-card">

        <!-- 手机号行 -->
        <div class="info-row" >
          <div class="left-content">
            <span class="label-text">手机号：</span>
            <span class="value-text">{{ maskedPhone }}</span>
          </div>
          <div class="right-action" @click="goToEditPhoneNumber">
            <span class="action-text">去修改</span>
            <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
          </div>
        </div>

        <!-- 邮箱行 -->
        <div class="info-row" @click="goToEditEmail">
          <div class="left-content">
            <span class="label-text">邮箱：</span>
            <span class="value-text" :class="{ 'placeholder': !email }">
              {{ email || '暂未填写' }}
            </span>
          </div>
          <div class="right-action">
            <!-- 动态显示文字：如果没填显示"去填写"，否则显示"去修改" -->
            <span class="action-text">{{ email ? '去修改' : '去填写' }}</span>
            <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
          </div>
        </div>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonContent,
  IonIcon
} from '@ionic/vue';
import { chevronForwardOutline } from 'ionicons/icons';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router'; // 1. 引入路由

// --- 路由初始化 ---
const router = useRouter();

// --- 状态管理 ---
const phone = ref<string>('15212341235');
const email = ref<string>('');

// --- 计算属性：手机号脱敏 ---
const maskedPhone = computed(() => {
  if (!phone.value || phone.value.length < 7) return phone.value;
  const firstThree = phone.value.substring(0, 3);
  const lastFour = phone.value.substring(phone.value.length - 4);
  return `${firstThree}****${lastFour}`;
});

// --- 页面跳转处理 ---

/**
 * 跳转到修改手机号页面
 * 可以通过 query 传递当前手机号，方便新页面回显或验证
 */

const goToEditPhoneNumber = () => {
  router.push('/editPhoneNumber');
};

/**
 * 跳转到设置邮箱页面
 */
const goToEditEmail = () => {
  router.push('/email');
};

</script>

<style scoped>
/* 全局背景 */
.custom-bg {
  --background: #F5F6F8;
}

/* 顶部导航栏微调 */
.custom-toolbar {
  --background: #ffffff;
  --border-width: 0 0 1px 0;
  --border-color: #eeeeee;
}
.header-title {
  font-size: 14px;
  color: #999;
  font-weight: normal;
}

/* 白色卡片容器 */
.info-card {
  background-color: #ffffff;
  margin: 12px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0,0,0,0.03);
}

/* 每一行的布局 */
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.info-row:active {
  background-color: #f9f9f9;
}

/* 左侧内容：标签 + 值 */
.left-content {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.label-text {
  font-size: 18px;
  color: #333333;
  margin-right: 4px;
  flex-shrink: 0;
}

.value-text {
  font-size: 17px;
  color: #333333;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 占位符样式 */
.placeholder {
  color: #999999;
}

/* 右侧操作 */
.right-action {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.action-text {
  font-size: 14px;
  color: #999999;
  margin-right: 4px;
}

.arrow-icon {
  font-size: 16px;
  color: #cccccc;
}
</style>
