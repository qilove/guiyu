<template>
  <ion-page>
    <ion-content :fullscreen="true" class="register-page register-ion-content">
      <!-- 装饰性背景元素 -->
      <div class="bg-blur-circle circle-1"></div>
      <div class="bg-blur-circle circle-2"></div>

      <!-- Logo 区域 -->
      <div class="logo-section">
        <div class="logo-wrapper">
          <img :src="logo" class="logo" />
          <div class="logo-glow"></div>
        </div>
        <h1 class="app-name">归语</h1>
        <p class="app-slogan">归有所托，语为你说</p>
      </div>

      <!-- 卡片 - 毛玻璃效果 -->
      <div class="register-card">
        <div class="card-header">
          <div class="mode-switch">
            <button
              :class="['mode-btn', { active: isPhoneMode }]"
              @click="isPhoneMode = true"
            >
              手机注册
            </button>
            <button
              :class="['mode-btn', { active: !isPhoneMode }]"
              @click="isPhoneMode = false"
            >
              账号注册
            </button>
          </div>
        </div>

        <IonForm
          ref="formRef"
          :model="form"
          :rules="currentRules"
          class="register-form"
          label-width="100px"
        >
          <!-- 手机注册模式 -->
          <template v-if="isPhoneMode">
            <IonFormItem label="手机号" prop="phone" layout="vertical">
              <div class="input-wrapper">
                <div class="input-icon-slot" aria-hidden="true">
                  <PhoneIcon class="input-icon" />
                </div>
                <div class="input-main">
                  <span class="country-code">+86</span>
                  <ion-input
                    v-model="form.phone"
                    inputmode="tel"
                    placeholder="请输入手机号"
                    class="custom-input"
                  />
                </div>
              </div>
            </IonFormItem>

            <IonFormItem label="验证码" prop="code" layout="vertical">
              <div class="input-wrapper input-wrapper-code">
                <div class="input-icon-slot" aria-hidden="true">
                  <MessageSquareIcon class="input-icon" />
                </div>
                <div class="input-main input-main-code">
                  <ion-input
                    v-model="form.code"
                    inputmode="numeric"
                    placeholder="请输入验证码"
                    class="custom-input custom-input-code"
                  />
                  <ion-button
                    size="small"
                    class="code-btn"
                    @click="sendCode"
                    :disabled="codeCountdown > 0"
                  >
                    {{ codeText }}
                  </ion-button>
                </div>
              </div>
            </IonFormItem>
          </template>

          <!-- 密码注册模式 -->
          <template v-else>
            <IonFormItem label="用户名" prop="username" layout="vertical">
              <div class="input-wrapper">
                <div class="input-icon-slot" aria-hidden="true">
                  <UserIcon class="input-icon" />
                </div>
                <div class="input-main">
                  <ion-input
                    v-model="form.username"
                    placeholder="请输入用户名"
                    class="custom-input"
                  />
                </div>
              </div>
            </IonFormItem>

            <IonFormItem label="密码" prop="password" layout="vertical">
              <div class="input-wrapper">
                <div class="input-icon-slot" aria-hidden="true">
                  <LockIcon class="input-icon" />
                </div>
                <div class="input-main">
                  <ion-input
                    type="password"
                    v-model="form.password"
                    placeholder="请输入密码"
                    class="custom-input"
                  />
                </div>
              </div>
            </IonFormItem>

            <IonFormItem
              label="确认密码"
              prop="confirmPassword"
              layout="vertical"
            >
              <div class="input-wrapper">
                <div class="input-icon-slot" aria-hidden="true">
                  <LockIcon class="input-icon" />
                </div>
                <div class="input-main">
                  <ion-input
                    type="password"
                    v-model="form.confirmPassword"
                    placeholder="请再次输入密码"
                    class="custom-input"
                  />
                </div>
              </div>
            </IonFormItem>
          </template>

          <!-- 邮箱 -->
          <IonFormItem label="邮箱" prop="email" layout="vertical">
            <div class="input-wrapper">
              <div class="input-icon-slot" aria-hidden="true">
                <MailIcon class="input-icon" />
              </div>
              <div class="input-main">
                <ion-input
                  v-model="form.email"
                  inputmode="email"
                  placeholder="邮箱（选填，用于找回密码）"
                  class="custom-input"
                />
              </div>
            </div>
          </IonFormItem>
        </IonForm>

        <!-- 协议条款 -->
        <div class="agreement">
          <ion-checkbox
            v-model="agreeTerms"
            class="agree-checkbox"
          ></ion-checkbox>
          <span class="agree-text">
            同意 <span class="link">《用户协议》</span> 和
            <span class="link">《隐私政策》</span>
          </span>
        </div>
      </div>

      <!-- 底部按钮区域 -->
      <div class="bottom-section">
        <ion-button
          expand="block"
          class="register-btn"
          @click="handleRegister"
          :disabled="isSubmitting || !agreeTerms"
        >
          <span v-if="!isSubmitting">立即注册</span>
          <span v-else class="loading-text">
            <ion-spinner name="dots" class="btn-spinner"></ion-spinner>
            注册中...
          </span>
        </ion-button>

        <div class="login-link">
          已有账号？<span @click="goLogin">去登录</span>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonSpinner,
  IonCheckbox,
  toastController,
} from "@ionic/vue";
import { User, Mail, Phone, MessageSquare, Lock } from "lucide-vue-next";

import IonForm from "@/components/IonForm/index.vue";
import IonFormItem from "@/components/IonFormItem/index.vue";

import logo from "@/assets/logo/logo2.png";
import { register } from "@/api/login";

const UserIcon = User;
const MailIcon = Mail;
const PhoneIcon = Phone;
const MessageSquareIcon = MessageSquare;
const LockIcon = Lock;

const router = useRouter();
const formRef = ref<any>(null);

const isPhoneMode = ref(true);
const isSubmitting = ref(false);
const codeCountdown = ref(0);
const agreeTerms = ref(false);

const form = reactive({
  phone: "",
  code: "",
  username: "",
  password: "",
  confirmPassword: "",
  email: "",
  userType: "sys_user",
});

/* ================= 校验规则 ================= */
const phoneRules = {
  phone: [
    { required: true, message: "请输入手机号" },
    { pattern: /^1[3-9]\d{9}$/, message: "手机号格式错误" },
  ],
  code: [
    { required: true, message: "请输入验证码" },
    { pattern: /^\d{6}$/, message: "验证码为6位数字" },
  ],
};

const passwordRules = {
  username: [
    { required: true, message: "请输入用户名" },
    { min: 3, max: 20, message: "用户名长度为3-20个字符" },
  ],
  password: [
    { required: true, message: "请输入密码" },
    { min: 6, message: "密码至少需要6位" },
  ],
  confirmPassword: [
    {
      validator: (val: string) =>
        val === form.password || "两次输入的密码不一致",
    },
  ],
};

const commonRules = {
  email: [
    {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "邮箱格式不正确",
    },
  ],
};

const currentRules = computed(() => {
  return isPhoneMode.value
    ? { ...phoneRules, ...commonRules }
    : { ...passwordRules, ...commonRules };
});

/* ================= 验证码 ================= */
const codeText = computed(() => {
  return codeCountdown.value > 0 ? `${codeCountdown.value}s` : "获取验证码";
});

const sendCode = () => {
  if (codeCountdown.value > 0) return;

  if (!/^1[3-9]\d{9}$/.test(form.phone)) {
    const toast = document.createElement("ion-toast");
    toast.message = "请输入正确的手机号";
    toast.duration = 2000;
    toast.color = "danger";
    document.body.appendChild(toast);
    toast.present();
    return;
  }

  console.log("发送验证码:", form.phone);
  codeCountdown.value = 60;
  const timer = setInterval(() => {
    codeCountdown.value--;
    if (codeCountdown.value <= 0) clearInterval(timer);
  }, 1000);

  const toast = document.createElement("ion-toast");
  toast.message = "验证码已发送";
  toast.duration = 1500;
  toast.color = "success";
  document.body.appendChild(toast);
  toast.present();
};

/* ================= 注册 ================= */
const handleRegister = async () => {
  if (isSubmitting.value || !agreeTerms.value) return;

  const valid = await formRef.value?.validate();
  if (!valid) return;

  try {
    isSubmitting.value = true;
    register(form).then((res) => {
      console.log("222:", res);
      if (res.code === 200) {
        showToast(res.msg, "success");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      } else {
        showToast(res.msg || "注册失败", "danger");
      }
    });
  } catch (e: any) {
    await showToast("注册失败", "danger");
  } finally {
    isSubmitting.value = false;
  }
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

/* ================= 其他 ================= */
const goLogin = () => {
  router.push("/login");
};
</script>

<style scoped>
.register-ion-content {
  --padding-top: env(safe-area-inset-top, 0px);
}

.register-page {
  --background: linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%);
  position: relative;
  /* 关键：给底部按钮留出足够空间，不重叠 */
  padding-bottom: calc(200px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

/* 表单间距收紧 */
.register-form :deep(.ion-form-item.vertical) {
  margin-bottom: 12px; /* 从 18px 缩小 */
}

.register-form :deep(.ion-form-item.vertical .form-label) {
  color: rgba(255, 255, 255, 0.88);
  font-size: 13px;
  margin-bottom: 4px;
}

.register-form :deep(.error-msg) {
  margin-top: 4px;
  font-size: 12px;
}

/* 输入框原生样式清空 */
.register-form .input-wrapper :deep(input) {
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  background: transparent !important;
}

/* 装饰背景 */
.bg-blur-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  z-index: 0;
}
.circle-1 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #a855f7, #3b82f6);
  top: -100px;
  right: -50px;
}
.circle-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #ec489a, #8b5cf6);
  bottom: -150px;
  left: -100px;
}

/* Logo */
.logo-section {
  text-align: center;
  margin-top: max(24px, env(safe-area-inset-top, 0px));
  margin-bottom: 20px;
  position: relative;
  z-index: 2;
}
.logo-wrapper {
  position: relative;
  display: inline-block;
}
.logo {
  width: 65px;
  height: 65px;
  border-radius: 20px;
  position: relative;
  z-index: 2;
}
.logo-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.6), transparent);
  border-radius: 50%;
  filter: blur(15px);
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.1);
  }
}
.app-name {
  font-size: 26px;
  font-weight: 700;
  margin: 8px 0 4px;
  background: linear-gradient(135deg, #fff, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: 2px;
}
.app-slogan {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

/* 卡片 统一胶囊圆角 */
.register-card {
  width: 88%;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: 28px; /* 统一大圆角 */
  padding: 20px 18px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 25px 45px -12px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

/* 切换栏 */
.card-header {
  margin-bottom: 20px;
}
.mode-switch {
  display: flex;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 999px; /* 全胶囊 */
  padding: 3px;
  gap: 3px;
}
.mode-btn {
  flex: 1;
  padding: 9px 0;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 500;
  border-radius: 999px; /* 全胶囊 */
  transition: all 0.3s ease;
  cursor: pointer;
}
.mode-btn.active {
  background: rgba(255, 255, 255, 0.95);
  color: #1e1b4b;
}

/* 输入框容器 统一胶囊型 + 高度缩小 */
.input-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 999px; /* 统一胶囊 */
  padding: 0 14px;
  min-height: 44px; /* 从 52px 缩小 */
  transition: all 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.input-wrapper:focus-within {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}

.input-icon-slot {
  width: 40px;
  min-width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.input-icon {
  width: 18px;
  height: 18px;
  color: rgba(255, 255, 255, 0.65);
}
.input-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
}
.input-main-code {
  gap: 8px;
}
.country-code {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 500;
  font-size: 15px;
  padding: 0 10px 0 0;
  margin-right: 10px;
  border-right: 1px solid rgba(255, 255, 255, 0.22);
}

/* 输入框样式 */
.custom-input {
  --color: #fff;
  --placeholder-color: rgba(255, 255, 255, 0.5);
  --padding-top: 0;
  --padding-bottom: 0;
  flex: 1;
  min-width: 0;
  font-size: 15px;
  height: 44px;
  line-height: 44px;
}

/* 验证码按钮 统一胶囊 */
.code-btn {
  --background: linear-gradient(135deg, #8b5cf6, #a855f7);
  --background-activated: linear-gradient(135deg, #7c3aed, #9333ea);
  --border-radius: 999px;
  --padding-start: 12px;
  --padding-end: 12px;
  height: 34px;
  font-size: 12px;
  font-weight: 500;
  text-transform: none;
  --box-shadow: none;
  margin: 0;
  flex-shrink: 0;
}

/* 协议 */
.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.agree-checkbox {
  --size: 18px;
  --background: rgba(255, 255, 255, 0.1);
  --background-checked: linear-gradient(135deg, #8b5cf6, #a855f7);
  --border-color: rgba(255, 255, 255, 0.3);
  --checkmark-color: #fff;
}
.agree-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}
.agree-text .link {
  color: #c084fc;
  font-weight: 500;
}

/* 底部区域 固定定位但不遮挡表单 */
.bottom-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 24px calc(20px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(
    to top,
    rgba(15, 23, 42, 0.98) 0%,
    rgba(15, 23, 42, 0.6) 60%,
    transparent 100%
  );
  z-index: 10;
  box-sizing: border-box;
}

/* 注册按钮 统一胶囊 */
.register-btn {
  --background: linear-gradient(135deg, #8b5cf6, #a855f7);
  --background-activated: linear-gradient(135deg, #7c3aed, #9333ea);
  --border-radius: 999px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin: 0;
  --box-shadow: 0 8px 20px -6px rgba(139, 92, 246, 0.4);
}
.register-btn:disabled {
  --background: rgba(255, 255, 255, 0.2);
  --box-shadow: none;
  opacity: 0.6;
}

.loading-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.btn-spinner {
  width: 18px;
  height: 18px;
  --color: #fff;
}

.login-link {
  text-align: center;
  margin-top: 12px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}
.login-link span {
  color: #c084fc;
  font-weight: 600;
  cursor: pointer;
}

/* 滚动条隐藏 */
.register-card::-webkit-scrollbar {
  display: none;
}

/* 小屏适配 */
@media (max-width: 380px) {
  .register-card {
    width: 92%;
    padding: 18px 16px;
  }
  .app-name {
    font-size: 24px;
  }
}
</style>
