<template>
  <ion-page class="login-page">
    <ion-content class="ion-padding login-ion-content" :scroll-y="true">
      <!-- 头部 -->
      <div class="login-header">
        <div class="logo-wrapper">
          <ion-img :src="logo" class="logo" />
        </div>
        <h1>归语</h1>
        <p class="slogan">归有所托，语为你说</p>
      </div>

      <!-- 表单卡片 - 固定结构，切换无抖动 -->
      <div class="form-card">
        <!-- 共用表单项容器：保证两种模式高度完全一致 -->
        <div class="form-item">
          <div class="item-label">
            <span>{{ loginType === "sms" ? "手机号码" : "账号" }}</span>
            <span class="action-link" @click="goPasswordLogin">切换</span>
          </div>

          <template v-if="loginType === 'sms'">
            <div class="phone-input-wrapper">
              <span class="country-code">+86</span>
              <ion-input
                class="phone-input"
                type="tel"
                v-model="loginForm.phone"
                placeholder="请输入手机号"
              />
            </div>
          </template>
          <template v-else>
            <ion-input
              class="custom-input fixed-height-input"
              v-model="loginForm.username"
              placeholder="请输入账号"
            />
          </template>
        </div>

        <div class="form-item">
          <div class="item-label">
            <span>{{ loginType === "sms" ? "验证码" : "密码" }}</span>
          </div>

          <template v-if="loginType === 'sms'">
            <div class="code-row">
              <ion-input
                class="code-input fixed-height-input"
                type="text"
                v-model="loginForm.code"
                placeholder="请输入验证码"
              />
              <ion-button
                class="code-button fixed-height-btn"
                :disabled="countdown > 0 || !isValidPhone"
                @click="getCode"
              >
                {{ countdown > 0 ? `${countdown}s` : "获取验证码" }}
              </ion-button>
            </div>
          </template>
          <template v-else>
            <ion-input
              class="custom-input fixed-height-input"
              type="password"
              v-model="loginForm.password"
              placeholder="请输入密码"
            />
          </template>
        </div>

        <!-- 协议 -->
        <div class="agreement-wrapper">
          <ion-checkbox v-model="agree" class="custom-checkbox" />
          <span class="agreement-text">
            我已阅读并同意
            <span class="link" @click="openUserAgreement"
              >《用户服务协议》</span
            >
            和
            <span class="link" @click="openPrivacy">《隐私政策》</span>
          </span>
        </div>
      </div>

      <!-- 登录按钮 -->
      <div class="form-butt">
        <ion-button
          expand="block"
          class="login-btn"
          :disabled="isLogging"
          @click="login"
        >
          登录账号
        </ion-button>
      </div>

      <!-- 注册链接 -->
      <div class="login-actions">
        <div class="register-wrapper">
          <span class="action-link" @click="goForgotPassword">忘记密码</span>
          <span class="register-text">没有账号？</span>
          <span @click="goRegister" class="register-link">去注册</span>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="footer-copyright">
        <span>杭州小有作为技术服务有限责任公司提供服务</span>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonCheckbox,
} from "@ionic/vue";

import { toastController } from "@ionic/vue";
import { useUserStore } from "@/store/modules/user";
import logo from "@/assets/logo/logo2.png";
import { LoginData } from "@/api/types";
const router = useRouter();
const userStore = useUserStore();
import { to } from "await-to-js";

const loginType = ref<"sms" | "password">("sms");
const agree = ref(false);
const countdown = ref(0);
let timer: number | null = null;

const loginForm = ref<LoginData>({
  tenantId: "000000",
  username: "",
  password: "",
  rememberMe: false,
  phone: "",
  socialCode: "",
  socialState: "",
  source: "",
  code: "",
  uuid: "",
  clientId: "",
  grantType: "",
});

const isValidPhone = computed(() => {
  return /^1[3-9]\d{9}$/.test(loginForm.value.phone || "");
});

const openUserAgreement = () => {
  router.push("/user-agreement");
};

const openPrivacy = () => {
  router.push("/privacy-policy");
};

const showToast = async (message: string, color: string = "danger") => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    position: "top",
    color,
  });
  await toast.present();
};

const getCode = async () => {
  if (!isValidPhone.value) {
    await showToast("请输入正确的手机号");
    return;
  }

  countdown.value = 60;
  timer = window.setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  }, 1000);

  await showToast("验证码已发送", "success");
};

const isLogging = ref(false);

const login = async () => {
  if (!agree.value) {
    await showToast("请同意用户协议和隐私政策");
    return;
  }
  if (isLogging.value) return;
  isLogging.value = true;

  try {
    loginForm.value.grantType = loginType.value;

    const submitData = {
      ...loginForm.value,
      phonenumber: loginForm.value.phone,
      smsCode: loginForm.value.code,
    };

    const [err] = await to(userStore.login(submitData));
    if (!err) {
      await showToast("登录成功", "success");

      // 等待状态更新 + 强制跳转
      await nextTick();
      router.replace({ path: "/" });
    } else {
      await showToast("登录失败，请重试");
    }
  } catch (error) {
    console.error("登录异常", error);
    await showToast("登录异常，请重试");
  } finally {
    isLogging.value = false;
  }
};

const goRegister = () => {
  router.push("/register");
};

const goPasswordLogin = () => {
  loginType.value = loginType.value === "sms" ? "password" : "sms";
};

const goForgotPassword = () => {};

onUnmounted(() => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
});
</script>

<style scoped>
.login-page {
  --ion-background-color: transparent;
  background: linear-gradient(145deg, #7698be, #6f58c6);
  min-height: 100%;
}

.login-ion-content {
  --background: transparent;
  --padding-top: env(safe-area-inset-top, 0px);
  --padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-inline: 20px;
}

.logo-wrapper {
  width: 80px;
  height: 80px;
}
.logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 30px;
  margin-top: max(24px, env(safe-area-inset-top, 0px));
  color: white;
}
.login-header h1 {
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  color: white;
  letter-spacing: 2px;
  line-height: 1.2;
}
.login-header p {
  margin: 10px 0 0;
  font-size: 15px;
  color: #fff;
  font-style: italic;
  letter-spacing: 0.5px;
  line-height: 1.4;
}

/* 核心：固定表单结构，切换无抖动 */
.form-card {
  background: white;
  border-radius: 20px;
  padding: 24px 20px;
  margin-bottom: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}
.form-item {
  margin-bottom: 24px;
}
.item-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 固定高度：所有输入框高度完全一致 */
.fixed-height-input {
  height: 48px !important;
  min-height: 48px !important;
}

.phone-input-wrapper {
  display: flex;
  align-items: center;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  background: #f5f7fa;
  height: 48px; /* 固定高度 */
}
.country-code {
  padding: 0 12px;
  font-size: 15px;
  color: #333;
  background: #edf0f5;
  line-height: 48px;
  border-right: 1px solid #e8e8e8;
  font-weight: 500;
}
.phone-input {
  --padding-start: 12px;
  --padding-end: 12px;
  --background: transparent;
  flex: 1;
}

.code-row {
  display: flex;
  gap: 10px;
  align-items: center;
  height: 48px; /* 固定高度 */
}
.code-input {
  --padding-start: 12px;
  --padding-end: 12px;
  --background: #f5f7fa;
  --border-radius: 12px;
  --border-color: #e8e8e8;
  --border-width: 1px;
  --border-style: solid;
  flex: 1;
}
.code-button {
  --background: #667eea;
  --border-radius: 12px;
  --color: white;
  --padding-start: 16px;
  --padding-end: 16px;
  height: 48px; /* 固定高度 */
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}
.code-button[disabled] {
  --background: #838181;
  opacity: 0.8;
}

.custom-input {
  --background: #f5f5f5;
  --padding-start: 16px;
  --padding-end: 16px;
  --border-radius: 12px;
  font-size: 15px;
  border: 1px solid #e8e8e8;
}

/* 协议 */
.agreement-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
}
.custom-checkbox {
  --size: 18px;
  --border-radius: 4px;
  --border-color: #cccccc;
  --border-color-checked: #667eea;
  --background-checked: #667eea;
  margin: 2px 0 0;
}
.agreement-text {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}
.link {
  color: #007aff;
  cursor: pointer;
}

/* 按钮区域 */
.form-butt {
  margin-top: clamp(32px, 10vh, 100px);
}
.login-btn {
  --background: linear-gradient(90deg, #667eea, #764ba2);
  --border-radius: 30px;
  --box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
  --color: white;
  margin: 0 0 20px;
  height: 52px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
}
.login-btn[disabled] {
  --background: #e1dddd;
  --box-shadow: none;
  opacity: 0.7;
}

/* 底部链接 */
.register-wrapper {
  text-align: center;
  margin-bottom: 20px;
}
.register-text {
  font-size: 14px;
  color: white;
  margin-right: 4px;
  opacity: 0.9;
}
.register-link {
  color: white;
  font-weight: 600;
  font-size: 14px;
}
.action-link {
  font-size: 14px;
  color: #6d94f3;
  cursor: pointer;
  padding-right: 5px;
}

/* 版权 */
.footer-copyright {
  text-align: center;
  margin-top: 10px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.footer-copyright span {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* 深色模式 */
@media (prefers-color-scheme: dark) {
  .login-page {
    background: linear-gradient(145deg, #1a1f35, #2a1f3a);
  }
  .form-card {
    background: #1e1e1e;
  }
  .item-label {
    color: #e0e0e0;
  }
  .phone-input-wrapper,
  .code-input,
  .custom-input {
    border-color: #333;
    background: #2c2c2e;
  }
  .country-code {
    color: #e0e0e0;
    background: #3c3c3e;
    border-right-color: #333;
  }
  .phone-input,
  .code-input,
  .custom-input {
    --color: white;
  }
  .agreement-text {
    color: #aaaaaa;
  }
}
</style>
