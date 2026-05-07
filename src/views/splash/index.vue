<!--<template>-->
<!--  <ion-page>-->
<!--    <ion-content class="welcome-content" :fullscreen="true">-->
<!--      <div class="welcome-container">-->
<!--        &lt;!&ndash; 背景渐变 &ndash;&gt;-->
<!--        <div class="gradient-bg"></div>-->

<!--        &lt;!&ndash; 主要内容 &ndash;&gt;-->
<!--        <div class="main-content">-->
<!--          &lt;!&ndash; Logo 或图标区域 &ndash;&gt;-->
<!--          <div class="logo-wrapper">-->
<!--            <div class="logo-circle">-->
<!--              <ion-img :src="logo" class="logo-icon"></ion-img>-->
<!--            </div>-->
<!--          </div>-->

<!--          &lt;!&ndash; 标题动画 &ndash;&gt;-->
<!--          <div class="title-wrapper">-->
<!--            <h1 class="main-title">-->
<!--          <span class="title-char"-->
<!--                v-for="(char, index) in titleChars"-->
<!--                :key="index"-->
<!--                :style="{ animationDelay: `${index * 0.05}s` }"> &lt;!&ndash; 原0.1 -> 0.05 &ndash;&gt;-->
<!--            {{ char }}-->
<!--          </span>-->
<!--            </h1>-->
<!--          </div>-->

<!--          &lt;!&ndash; 副标题动画 &ndash;&gt;-->
<!--          <div class="subtitle-wrapper">-->
<!--            <p class="subtitle-line"-->
<!--               v-for="(line, index) in subtitleLines"-->
<!--               :key="index"-->
<!--               :style="{ animationDelay: `${0.8 + index * 0.15}s` }"> &lt;!&ndash; 原1.5+index*0.3 -> 0.8+index*0.15 &ndash;&gt;-->
<!--              {{ line }}-->
<!--            </p>-->
<!--          </div>-->

<!--        </div>-->
<!--      </div>-->
<!--    </ion-content>-->
<!--  </ion-page>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { ref, onMounted, onBeforeUnmount } from 'vue';-->
<!--import { IonPage, IonContent, IonImg } from '@ionic/vue';-->
<!--import { useRouter, useRoute } from 'vue-router';-->
<!--import logo from '@/assets/logo/wlogo.png';-->
<!--const router = useRouter();-->
<!--import { useUserStore } from '@/store/modules/user';-->
<!--const userStore = useUserStore();-->
<!--import { to } from 'await-to-js';-->
<!--// 标题字符数组-->
<!--const titleChars = ['归', '语'];-->
<!--// 副标题行-->
<!--const subtitleLines = ['归有所托，语为你说'];-->
<!--// 倒计时相关-->
<!--const countdown = ref(2); // 3秒倒计时（可以调整为1.5秒）-->
<!--const timer = ref<any>(null);-->
<!--const isLeaving = ref(false);-->

<!--// 导航到首页-->
<!--const navigateToHome = async () => {-->
<!--  if (isLeaving.value) return;-->

<!--  isLeaving.value = true;-->
<!--  // 清除定时器-->
<!--  if (timer.value) {-->
<!--    clearInterval(timer.value);-->
<!--    timer.value = null;-->
<!--  }-->

<!--  // 检查用户是否已登录（是否有token）-->
<!--  if (userStore.token) {-->
<!--    console.log('用户有token，尝试获取用户信息验证token有效性');-->

<!--    // 调用用户信息接口验证token是否有效-->
<!--    const [err] = await to(userStore.getInfo());-->

<!--    if (err ) {-->
<!--      console.error('token已过期或无效，跳转到登录页', err);-->
<!--      // token无效，清除本地token并跳转到登录页-->

<!--      setTimeout(() => {-->
<!--        router.push('/login');-->
<!--        // await userStore.logout(); // 这个会调用logoutApi并清除本地token-->
<!--      }, 300);-->
<!--      return;-->
<!--    }-->

<!--    // token有效，用户信息获取成功，跳转到首页-->
<!--    console.log('token有效，用户信息获取成功，跳转到首页');-->
<!--    setTimeout(() => {-->
<!--      router.push('/');-->
<!--    }, 300);-->
<!--  } else {-->
<!--    console.log('用户未登录，跳转到登录页');-->
<!--    setTimeout(() => {-->
<!--       router.push('/login');-->
<!--    }, 300);-->
<!--  }-->
<!--};-->
<!--// 启动倒计时-->
<!--const startCountdown = () => {-->
<!--  // 设置1.5秒后自动跳转-->
<!--  setTimeout(() => {-->
<!--    navigateToHome();-->
<!--  }, 2000); // 1500毫秒 = 1.5秒-->

<!--  // 如果需要显示倒计时数字，可以用setInterval更新-->
<!--  // 如果不显示倒计时数字，可以移除这部分-->
<!--  timer.value = setInterval(() => {-->
<!--    if (countdown.value > 1) {-->
<!--      countdown.value&#45;&#45;;-->
<!--    }-->
<!--  }, 500); // 每500ms更新一次，从3开始，1.5秒后刚好到1.5-->
<!--};-->

<!--// 页面挂载时启动倒计时-->
<!--onMounted(() => {-->
<!--  startCountdown();-->
<!--});-->

<!--// 页面卸载时清除定时器-->
<!--onBeforeUnmount(() => {-->
<!--  if (timer.value) {-->
<!--    clearInterval(timer.value);-->
<!--    timer.value = null;-->
<!--  }-->
<!--});-->
<!--</script>-->

<!--<style scoped>-->
<!--.welcome-content {-->
<!--  &#45;&#45;background: transparent;-->
<!--  position: relative;-->
<!--}-->
<!--/**-->
<!--  background: linear-gradient(145deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);-->
<!-- */-->
<!--.welcome-container {-->
<!--  position: relative;-->
<!--  min-height: 100%;-->
<!--  background: linear-gradient(145deg, #7698BE, #6F58C6);-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--}-->

<!--.gradient-bg {-->
<!--  position: absolute;-->
<!--  top: 0;-->
<!--  left: 0;-->
<!--  right: 0;-->
<!--  bottom: 0;-->
<!--  background: radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%);-->
<!--  animation: pulse 8s ease-in-out infinite;-->
<!--}-->

<!--.main-content {-->
<!--  position: relative;-->
<!--  z-index: 2;-->
<!--  flex: 1;-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--  padding: 20px;-->
<!--  min-height: 100%;-->
<!--}-->

<!--/* Logo 样式 */-->
<!--.logo-wrapper {-->
<!--  flex: 2;-->
<!--  display: flex;-->
<!--  align-items: flex-end;-->
<!--  justify-content: center;-->
<!--  margin-bottom: 40px;-->
<!--}-->

<!--.logo-circle {-->
<!--  width: 100px;-->
<!--  height: 100px;-->
<!--  background: rgba(255, 255, 255, 0.2);-->
<!--  backdrop-filter: blur(10px);-->
<!--  border-radius: 30px;-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  animation: float 3s ease-in-out infinite;-->
<!--  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);-->
<!--}-->

<!--.logo-icon {-->
<!--  width: 60px;-->
<!--  height: 60px;-->
<!--  object-fit: contain;-->
<!--  animation: rotate 20s linear infinite;-->
<!--}-->

<!--/* 标题样式 */-->
<!--.title-wrapper {-->
<!--  flex: 1;-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  margin: 20px 0;-->
<!--}-->

<!--.main-title {-->
<!--  font-size: 64px;-->
<!--  font-weight: 700;-->
<!--  color: white;-->
<!--  margin: 0;-->
<!--  display: flex;-->
<!--  gap: 8px;-->
<!--  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);-->
<!--}-->

<!--.title-char {-->
<!--  display: inline-block;-->
<!--  opacity: 0;-->
<!--  transform: translateY(30px) scale(0.8);-->
<!--  animation: titleAppear 0.6s ease forwards;-->
<!--}-->

<!--/* 副标题样式 */-->
<!--.subtitle-wrapper {-->
<!--  flex: 1;-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--  align-items: center;-->
<!--  justify-content: center;-->
<!--  gap: 8px;-->
<!--}-->

<!--.subtitle-line {-->
<!--  font-size: 18px;-->
<!--  color: rgba(255, 255, 255, 0.9);-->
<!--  margin: 0;-->
<!--  text-align: center;-->
<!--  letter-spacing: 2px;-->
<!--  opacity: 0;-->
<!--  transform: translateX(-20px);-->
<!--  animation: subtitleAppear 0.8s ease forwards;-->
<!--  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);-->
<!--}-->

<!--/* 底部区域 */-->
<!--.bottom-section {-->
<!--  flex: 1;-->
<!--  display: flex;-->
<!--  flex-direction: column;-->
<!--  justify-content: flex-end;-->
<!--  position: relative;-->
<!--  margin-top: 40px;-->
<!--}-->

<!--/* 波浪装饰 */-->
<!--.wave-wrapper {-->
<!--  position: absolute;-->
<!--  bottom: 60px;-->
<!--  left: 0;-->
<!--  right: 0;-->
<!--  z-index: 1;-->
<!--}-->

<!--.waves {-->
<!--  width: 100%;-->
<!--  height: 60px;-->
<!--  animation: wave 8s linear infinite;-->
<!--  opacity: 0.5;-->
<!--}-->

<!--/* 倒计时提示 */-->
<!--.countdown-tip {-->
<!--  position: relative;-->
<!--  z-index: 3;-->
<!--  text-align: center;-->
<!--  margin-bottom: 30px;-->
<!--  color: white;-->
<!--  opacity: 0;-->
<!--  animation: fadeIn 0.6s ease 2.2s forwards;-->
<!--  transition: opacity 0.3s ease;-->
<!--}-->

<!--.countdown-tip.fade-out {-->
<!--  opacity: 0;-->
<!--}-->

<!--.countdown-number {-->
<!--  font-size: 24px;-->
<!--  font-weight: 600;-->
<!--  margin-right: 4px;-->
<!--  display: inline-block;-->
<!--  min-width: 30px;-->
<!--  text-align: right;-->
<!--}-->

<!--.countdown-text {-->
<!--  font-size: 16px;-->
<!--  opacity: 0.9;-->
<!--}-->

<!--/* 页码指示器 */-->
<!--.page-indicator {-->
<!--  display: flex;-->
<!--  justify-content: center;-->
<!--  gap: 8px;-->
<!--  margin-bottom: 20px;-->
<!--  opacity: 0;-->
<!--  animation: fadeIn 0.6s ease 2.5s forwards;-->
<!--}-->

<!--.dot {-->
<!--  width: 8px;-->
<!--  height: 8px;-->
<!--  border-radius: 4px;-->
<!--  background: rgba(255, 255, 255, 0.4);-->
<!--  transition: all 0.3s ease;-->
<!--}-->

<!--.dot.active {-->
<!--  width: 24px;-->
<!--  background: white;-->
<!--}-->

<!--/* 动画定义 */-->
<!--@keyframes titleAppear {-->
<!--  0% {-->
<!--    opacity: 0;-->
<!--    transform: translateY(30px) scale(0.8);-->
<!--  }-->
<!--  100% {-->
<!--    opacity: 1;-->
<!--    transform: translateY(0) scale(1);-->
<!--  }-->
<!--}-->

<!--@keyframes subtitleAppear {-->
<!--  0% {-->
<!--    opacity: 0;-->
<!--    transform: translateX(-20px);-->
<!--  }-->
<!--  100% {-->
<!--    opacity: 1;-->
<!--    transform: translateX(0);-->
<!--  }-->
<!--}-->

<!--@keyframes fadeIn {-->
<!--  0% {-->
<!--    opacity: 0;-->
<!--  }-->
<!--  100% {-->
<!--    opacity: 1;-->
<!--  }-->
<!--}-->

<!--@keyframes float {-->
<!--  0%, 100% {-->
<!--    transform: translateY(0);-->
<!--  }-->
<!--  50% {-->
<!--    transform: translateY(-10px);-->
<!--  }-->
<!--}-->

<!--@keyframes rotate {-->
<!--  from {-->
<!--    transform: rotate(0deg);-->
<!--  }-->
<!--  to {-->
<!--    transform: rotate(360deg);-->
<!--  }-->
<!--}-->

<!--@keyframes wave {-->
<!--  0% {-->
<!--    transform: translateX(0) translateZ(0) scaleY(1);-->
<!--  }-->
<!--  50% {-->
<!--    transform: translateX(-25%) translateZ(0) scaleY(0.8);-->
<!--  }-->
<!--  100% {-->
<!--    transform: translateX(-50%) translateZ(0) scaleY(1);-->
<!--  }-->
<!--}-->

<!--@keyframes pulse {-->
<!--  0%, 100% {-->
<!--    opacity: 0.5;-->
<!--  }-->
<!--  50% {-->
<!--    opacity: 1;-->
<!--  }-->
<!--}-->

<!--/* 深色模式适配 - 保持亮色设计不变 */-->
<!--@media (prefers-color-scheme: dark) {-->
<!--  .welcome-container {-->
<!--    background: linear-gradient(145deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);-->
<!--  }-->
<!--}-->

<!--/* 响应式调整 */-->
<!--@media (max-width: 768px) {-->
<!--  .main-title {-->
<!--    font-size: 52px;-->
<!--  }-->

<!--  .subtitle-line {-->
<!--    font-size: 16px;-->
<!--  }-->

<!--  .logo-circle {-->
<!--    width: 80px;-->
<!--    height: 80px;-->
<!--  }-->

<!--  .logo-icon {-->
<!--    width: 48px;-->
<!--    height: 48px;-->
<!--  }-->

<!--  .countdown-number {-->
<!--    font-size: 20px;-->
<!--  }-->

<!--  .countdown-text {-->
<!--    font-size: 14px;-->
<!--  }-->
<!--}-->
<!--</style>-->
<template>
  <ion-page>
    <ion-content class="welcome-content" :fullscreen="true">
      <div class="welcome-container">
        <!-- 背景渐变 -->
        <div class="gradient-bg"></div>

        <!-- 主要内容 -->
        <div class="main-content">
          <!-- Logo 图标（上） -->
          <div class="logo-wrapper">
            <ion-img :src="logo" class="logo-icon"></ion-img>
          </div>

          <!-- 副标题（中上部） -->
          <div class="subtitle-wrapper">
            <p class="subtitle-line">归有所托，语为你说</p>
          </div>

          <!-- 标题（底部） -->
          <div class="title-wrapper">
            <h1 class="main-title">
              <span
                class="title-char"
                v-for="(char, index) in titleChars"
                :key="index"
                :style="{ animationDelay: `${index * 0.05}s` }"
              >
                {{ char }}
              </span>
            </h1>
            <p class="footer-text">归语提供服务</p>
            <p class="footer-domain">
              @guiyu.com <span class="ipv6-tag">IPv6</span>
            </p>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, onUnmounted } from "vue";
import { IonPage, IonContent, IonImg } from "@ionic/vue";
import { useRouter } from "vue-router";
import logo from "@/assets/logo/logo2.png";
import { useUserStore } from "@/store/modules/user";
import { to } from "await-to-js";

const router = useRouter();
const userStore = useUserStore();

// 标题字符数组
const titleChars = ["归", "语"];

// 控制状态
const isLeaving = ref(false);
const navigationTimer = ref<any>(null);
const componentMounted = ref(true);

// 导航到首页
const navigateToHome = async () => {
  if (isLeaving.value || !componentMounted.value) return;

  isLeaving.value = true;
  if (navigationTimer.value) {
    clearTimeout(navigationTimer.value);
    navigationTimer.value = null;
  }

  try {
    if (userStore.token) {
      console.log("用户有token，尝试获取用户信息验证token有效性");
      const [err] = await to(userStore.getInfo());

      if (err) {
        console.error("token已过期或无效，跳转到登录页", err);
        componentMounted.value = false;
        await router.replace({ path: "/login", replace: true });
        return;
      }

      console.log("token有效，用户信息获取成功，跳转到首页");
      componentMounted.value = false;
      await router.replace({ path: "/", replace: true });
    } else {
      console.log("用户未登录，跳转到登录页");
      componentMounted.value = false;
      await router.replace({ path: "/login", replace: true });
    }
  } catch (error) {
    console.error("导航错误:", error);
    if (componentMounted.value) {
      componentMounted.value = false;
      await router.replace("/login");
    }
  }
};

// 启动导航
const startNavigation = () => {
  navigationTimer.value = setTimeout(() => {
    navigateToHome();
  }, 2000);
};

onMounted(() => {
  componentMounted.value = true;
  startNavigation();
});

onBeforeUnmount(() => {
  componentMounted.value = false;
  isLeaving.value = true;
  if (navigationTimer.value) {
    clearTimeout(navigationTimer.value);
    navigationTimer.value = null;
  }
});

onUnmounted(() => {
  componentMounted.value = false;
  isLeaving.value = true;
  if (navigationTimer.value) {
    clearTimeout(navigationTimer.value);
    navigationTimer.value = null;
  }
});
</script>

<style scoped>
.welcome-content {
  --background: transparent;
  position: relative;
}

.welcome-container {
  position: relative;
  min-height: 100%;
  background: linear-gradient(145deg, #7698be, #6f58c6);
  display: flex;
  flex-direction: column;
}

.gradient-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    circle at 30% 50%,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 50%
  );
  animation: pulse 8s ease-in-out infinite;
}

.main-content {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  min-height: 100%;
}

/* Logo 样式 */
.logo-wrapper {
  margin-bottom: 60px;
}

.logo-icon {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

/* 副标题样式 */
.subtitle-wrapper {
  margin-bottom: 120px;
}

.subtitle-line {
  font-size: 28px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  text-align: center;
  letter-spacing: 2px;
  opacity: 0;
  transform: translateY(20px);
  animation: subtitleAppear 0.8s ease forwards;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

/* 标题样式（底部） */
.title-wrapper {
  position: absolute;
  bottom: 60px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.main-title {
  font-size: 64px;
  font-weight: 700; /* 加粗 */
  font-style: italic; /* 斜体 */
  color: white;
  margin: 0 0 20px 0;
  display: flex;
  gap: 8px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* 底部两行小字统一样式 */
.footer-text,
.footer-domain {
  font-size: 14px; /* 缩小字号 */
  color: #7f76b3; /* 指定颜色 */
  margin: 0 0 6px 0;
  text-align: center;
}
.footer-domain {
  margin-bottom: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* IPv6 标签样式 */
.ipv6-tag {
  display: inline-block;
  padding: 1px 4px;
  border: 1px solid #7f76b3;
  border-radius: 2px;
  font-size: 12px;
  color: #7f76b3;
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
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

/* 深色模式适配 */
@media (prefers-color-scheme: dark) {
  .welcome-container {
    background: linear-gradient(145deg, #4158d0 0%, #c850c0 46%, #ffcc70 100%);
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .main-title {
    font-size: 52px;
  }
  .subtitle-line {
    font-size: 22px;
  }
  .logo-icon {
    width: 130px;
    height: 130px;
  }
  .title-wrapper {
    bottom: 40px;
  }
  .footer-text,
  .footer-domain {
    font-size: 13px;
  }
}
</style>
