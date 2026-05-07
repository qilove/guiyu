<template>
  <ion-page>
    <ion-content class="welcome-content" :fullscreen="true">
      <div class="welcome-container">
        <!-- 背景渐变 -->
        <div class="gradient-bg"></div>

        <!-- 主要内容 -->
        <div class="main-content">
          <!-- Logo 或图标区域 -->
          <div class="logo-wrapper">
            <div class="logo-circle">
              <ion-img :src="logo" class="logo-icon"></ion-img>
            </div>
          </div>

          <!-- 标题动画 -->
          <div class="title-wrapper">
            <h1 class="main-title">
              <span class="title-char"
                    v-for="(char, index) in titleChars"
                    :key="index"
                    :style="{ animationDelay: `${index * 0.1}s` }">
                {{ char }}
              </span>
            </h1>
          </div>

          <!-- 副标题动画 -->
          <div class="subtitle-wrapper">
            <p class="subtitle-line"
               v-for="(line, index) in subtitleLines"
               :key="index"
               :style="{ animationDelay: `${1.5 + index * 0.3}s` }">
              {{ line }}
            </p>
          </div>

          <!-- 底部波浪和按钮 -->
          <div class="bottom-section">
            <!-- 波浪装饰 -->
            <div class="wave-wrapper">
              <svg class="waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                <path fill="rgba(255,255,255,0.3)" fill-opacity="0.3"
                      d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
                </path>
              </svg>
            </div>

            <!-- 按钮 -->
            <ion-button class="start-button" @click="startApp" expand="block">
              开始体验
              <ion-icon :icon="arrowForwardOutline" slot="end"></ion-icon>
            </ion-button>

            <!-- 页码指示器 -->
            <div class="page-indicator">
              <span class="dot active"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton, IonIcon } from '@ionic/vue';
import { chatbubbleEllipsesOutline, arrowForwardOutline } from 'ionicons/icons';
import { useRouter } from 'vue-router';

import logo from '@/assets/logo/wlogo.png';

const router = useRouter();

// 标题字符数组
const titleChars = ['归', '语'];

// 副标题行
const subtitleLines = ['归有所托，语为你说'];

// 开始按钮点击
const startApp = () => {
  console.log('欢迎页：开始体验按钮点击');

  // 标记已经显示过欢迎页
  localStorage.setItem('hasShownWelcome', 'true');

  // 跳转到首页
  router.replace('/home');
};
</script>

<style scoped>
.welcome-content {
  --background: transparent;
  position: relative;
}

.welcome-container {
  position: relative;
  min-height: 100%;
  background: linear-gradient(145deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  display: flex;
  flex-direction: column;
}

.gradient-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%);
  animation: pulse 8s ease-in-out infinite;
}

.main-content {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  min-height: 100%;
}

/* Logo 样式 */
.logo-wrapper {
  flex: 2;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-bottom: 40px;
}

.logo-circle {
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: float 3s ease-in-out infinite;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.logo-icon {
  font-size: 48px;
  color: white;
  animation: rotate 20s linear infinite;
}

/* 标题样式 */
.title-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
}

.main-title {
  font-size: 64px;
  font-weight: 700;
  color: white;
  margin: 0;
  display: flex;
  gap: 8px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.title-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(30px) scale(0.8);
  animation: titleAppear 0.6s ease forwards;
}

/* 副标题样式 */
.subtitle-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.subtitle-line {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  text-align: center;
  letter-spacing: 2px;
  opacity: 0;
  transform: translateX(-20px);
  animation: subtitleAppear 0.8s ease forwards;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.subtitle-line:last-child {
  font-size: 20px;
  font-weight: 500;
  color: white;
  letter-spacing: 4px;
}

/* 底部区域 */
.bottom-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  position: relative;
  margin-top: 40px;
}

/* 波浪装饰 */
.wave-wrapper {
  position: absolute;
  bottom: 80px;
  left: 0;
  right: 0;
  z-index: 1;
}

.waves {
  width: 100%;
  height: 60px;
  animation: wave 8s linear infinite;
  opacity: 0.5;
}

/* 按钮样式 */
.start-button {
  --background: white;
  --color: #4158D0;
  --border-radius: 30px;
  --padding-top: 20px;
  --padding-bottom: 20px;
  --box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  margin: 0 20px 30px 20px;
  position: relative;
  z-index: 3;
  font-weight: 600;
  font-size: 18px;
  letter-spacing: 1px;
  opacity: 0;
  transform: translateY(30px);
  animation: buttonAppear 0.8s ease 2.2s forwards;
}

.start-button:hover {
  --background: rgba(255, 255, 255, 0.95);
  transform: scale(1.02);
}

/* 页码指示器 */
.page-indicator {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
  opacity: 0;
  animation: fadeIn 0.6s ease 2.5s forwards;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;
}

.dot.active {
  width: 24px;
  background: white;
}

/* 动画定义 */
@keyframes titleAppear {
  0% {
    opacity: 0;
    transform: translateY(30px) scale(0.8);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes subtitleAppear {
  0% {
    opacity: 0;
    transform: translateX(-20px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes buttonAppear {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes wave {
  0% {
    transform: translateX(0) translateZ(0) scaleY(1);
  }
  50% {
    transform: translateX(-25%) translateZ(0) scaleY(0.8);
  }
  100% {
    transform: translateX(-50%) translateZ(0) scaleY(1);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

/* 深色模式适配 - 保持亮色设计不变 */
@media (prefers-color-scheme: dark) {
  .welcome-container {
    background: linear-gradient(145deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  }

  .start-button {
    --background: white;
    --color: #4158D0;
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .main-title {
    font-size: 52px;
  }

  .subtitle-line {
    font-size: 16px;
  }

  .subtitle-line:last-child {
    font-size: 18px;
  }

  .logo-circle {
    width: 80px;
    height: 80px;
  }

  .logo-icon {
    font-size: 40px;
  }
}
</style>
