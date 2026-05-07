<template>
  <ion-page>
    <!-- 顶部导航栏 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <!-- 主要内容区域 -->
    <ion-content :fullscreen="true" class="ion-padding custom-bg">
      <!-- 页面主标题和副标题 -->
      <div class="page-header">
        <h1 class="main-title">设置你的专属推广码</h1>
        <p class="sub-title">
          自定义推广码便于记忆和分享，成功邀请好友订阅年度会员可得奖励
        </p>
      </div>

      <!-- 自定义推广码输入区 -->
      <div class="input-section card-style">
        <ion-label class="section-label">自定义推广码</ion-label>

        <ion-item
          lines="none"
          class="custom-input-item"
          :class="{ 'input-error-state': isOccupied }"
        >
          <ion-input
            type="text"
            placeholder="请输入"
            v-model="promoCode"
            @ionInput="handleInput"
            @ionBlur="clearOccupiedStatus"
          ></ion-input>
        </ion-item>

        <!-- 普通格式错误提示 -->
        <ion-text
          color="danger"
          class="error-message"
          v-if="errorMessage && !isOccupied"
        >
          {{ errorMessage }}
        </ion-text>

        <!-- 被占用提示 -->
        <div class="occupied-warning" v-if="isOccupied">
          <svg
            class="warning-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" fill="#FCD34D" />
            <path
              d="M12 7V13"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle cx="12" cy="16" r="1" fill="white" />
          </svg>
          <span class="warning-text">该推广码已被占用，请更换其他推广码</span>
        </div>
      </div>

      <!-- 规则信息框 -->
      <div class="rules-section card-style">
        <ion-label class="section-label">推广码规则</ion-label>
        <div class="rules-box">
          <ol class="rules-list">
            <li>由字母、数字组成的9位数推广码</li>
            <li>推广码必须由字母开头，至少两个、至多七个字母</li>
            <li>生成后不可修改，请谨慎设置</li>
          </ol>
        </div>
      </div>
    </ion-content>

    <!-- 底部按钮 -->
    <ion-footer>
      <ion-toolbar>
        <ion-button
          expand="block"
          class="generate-button"
          :class="{ 'button-disabled': !isFormValid || isOccupied }"
          @click="handleGenerateClick"
        >
          生成推广码
        </ion-button>
      </ion-toolbar>
    </ion-footer>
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
  IonLabel,
  IonItem,
  IonInput,
  IonText,
  IonButton,
  IonFooter,
  alertController,
  toastController,
} from "@ionic/vue";
import { ref, computed } from "vue";

// --- 状态管理 ---
const promoCode = ref<string>("");
const errorMessage = ref<string>("");
const isOccupied = ref<boolean>(false);

// --- 计算属性：表单验证 ---
const isFormValid = computed(() => {
  if (isOccupied.value) return false;
  if (!promoCode.value || promoCode.value.length !== 9) return false;

  const firstChar = promoCode.value.charAt(0);
  if (!/[a-zA-Z]/.test(firstChar)) return false;

  const letterCount = (promoCode.value.match(/[a-zA-Z]/g) || []).length;
  if (letterCount < 2 || letterCount > 7) return false;

  if (!/^[a-zA-Z0-9]+$/.test(promoCode.value)) return false;

  return true;
});

// --- 事件处理 ---
const handleInput = () => {
  if (isOccupied.value) {
    isOccupied.value = false;
    errorMessage.value = "";
  }
  validateInput();
};

const clearOccupiedStatus = () => {};

const validateInput = () => {
  const value = promoCode.value;
  errorMessage.value = "";

  if (value.length > 0 && !/[a-zA-Z]/.test(value.charAt(0))) {
    errorMessage.value = "推广码必须以字母开头";
  }
};

// 按钮点击统一处理（任何时候点击都提示）
const handleGenerateClick = async () => {
  const canSubmit = isFormValid.value && !isOccupied.value;

  if (!canSubmit) {
    let tip = "";
    if (isOccupied.value) {
      tip = "该推广码已被占用，请更换后重试";
    } else if (!promoCode.value) {
      tip = "请输入推广码";
    } else if (promoCode.value.length !== 9) {
      tip = "推广码必须是9位";
    } else if (!/[a-zA-Z]/.test(promoCode.value.charAt(0))) {
      tip = "推广码必须以字母开头";
    } else {
      const letterCount = (promoCode.value.match(/[a-zA-Z]/g) || []).length;
      if (letterCount < 2 || letterCount > 7) {
        tip = "字母数量必须在2-7个之间";
      } else if (!/^[a-zA-Z0-9]+$/.test(promoCode.value)) {
        tip = "只能包含字母和数字";
      }
    }

    const toast = await toastController.create({
      message: tip,
      duration: 2000,
      position: "top",
      color: "warning",
    });
    await toast.present();
    return;
  }

  await generateCode();
};

const generateCode = async () => {
  const isDuplicate = await mockApiCheckDuplicate(promoCode.value);

  if (isDuplicate) {
    isOccupied.value = true;
    errorMessage.value = "";
    if (navigator.vibrate) navigator.vibrate(50);
  } else {
    showConfirmModal();
  }
};

const showConfirmModal = async () => {
  const alert = await alertController.create({
    header: "确认生成推广码",
    message: `${promoCode.value}`,
    cssClass: "custom-confirm-alert",
    buttons: [
      { text: "取消", role: "cancel", cssClass: "cancel-button" },
      {
        text: "确认",
        cssClass: "confirm-button",
        handler: () => {
          handleSuccess();
        },
      },
    ],
  });
  await alert.present();
};

const handleSuccess = async () => {
  const toast = await toastController.create({
    message: `推广码 "${promoCode.value}" 生成成功！`,
    duration: 2000,
    position: "top",
    color: "success",
  });
  await toast.present();
  console.log("Generated promo code:", promoCode.value);
};

const mockApiCheckDuplicate = async (code: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      resolve(code === "AB1234567");
    }, 500);
  });
};
</script>

<style scoped>
/* 背景与布局 */
.custom-bg {
  --background: #f9fafb;
  background-color: #f9fafb;
}
.page-header {
  margin-bottom: 12px;
  padding-top: 10px;
  margin-right: 10px;
}
.main-title {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px 0;
}
.sub-title {
  font-size: 11.5px;
  color: #6b7280;
  line-height: 1.5;
  margin: 0;
}

/* 卡片样式 */
.card-style {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.05),
    0 1px 2px rgba(0, 0, 0, 0.03);
  border: 1px solid #f3f4f6;
}
.section-label {
  font-size: 15px;
  font-weight: 600;
  color: #374151;
  display: block;
  margin-bottom: 12px;
}

/* 输入框样式 */
.custom-input-item {
  --background: #f9fafb;
  --border-radius: 8px;
  --padding-start: 16px;
  --inner-padding-end: 16px;
  border: 1px solid #e5e7eb;
  margin-bottom: 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
}
.custom-input-item ion-input {
  --placeholder-color: #9ca3af;
  --color: #111827;
  font-size: 16px;
  font-weight: 500;
}
.custom-input-item:focus-within {
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}
.custom-input-item.input-error-state {
  --background: #fef2f2;
  border-color: #fca5a5;
}
.custom-input-item.input-error-state ion-input {
  --color: #dc2626;
}

/* 警告信息 */
.occupied-warning {
  display: flex;
  align-items: center;
  margin-top: 8px;
  padding: 4px 0;
}
.warning-icon {
  width: 16px;
  height: 16px;
  margin-right: 6px;
  flex-shrink: 0;
}
.warning-text {
  font-size: 12px;
  color: #d97706;
  font-weight: 500;
  line-height: 1.4;
}
.error-message {
  font-size: 13px;
  margin-top: 8px;
  display: block;
  font-weight: 500;
}

/* 规则列表 */
.rules-box {
  background-color: #eff6ff;
  border-radius: 8px;
  padding: 16px;
}
.rules-list {
  margin: 0;
  padding-left: 15px;
  color: #4b5563;
  font-size: 12px;
  line-height: 1.5;
}
.rules-list li {
  margin-bottom: 6px;
}

/* 底部按钮 */
.generate-button {
  --border-radius: 12px;
  --padding-top: 16px;
  --padding-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
  margin: 16px;
  --box-shadow:
    0 4px 6px -1 rgba(0, 0, 0, 0.1), 0 2px 4px -1 rgba(0, 0, 0, 0.06);
}
.button-disabled {
  opacity: 0.5;
  pointer-events: auto !important;
  --box-shadow: none;
}

/* 弹窗自定义样式 */
:deep(.custom-confirm-alert .alert-message) {
  text-align: center;
  padding: 20px 0;
  font-size: 24px;
  font-weight: 600;
  color: #333;
}
:deep(.custom-confirm-alert .alert-button-group) {
  padding: 10px 20px 20px 20px;
  gap: 10px;
}
:deep(.custom-confirm-alert .alert-button) {
  border-radius: 8px;
  font-weight: 600;
  height: 44px;
}
:deep(.custom-confirm-alert .cancel-button) {
  background-color: #e5e7eb;
  color: #6b7280;
  flex: 1;
}
:deep(.custom-confirm-alert .cancel-button .button-native) {
  background-color: transparent;
}
:deep(.custom-confirm-alert .confirm-button) {
  background-color: #60a5fa;
  color: white;
  flex: 1;
}
:deep(.custom-confirm-alert .confirm-button .button-native) {
  background-color: transparent;
}
:deep(.custom-confirm-alert .alert-title) {
  text-align: center;
  font-size: 18px;
  color: #374151;
  margin-bottom: 10px;
}
</style>
