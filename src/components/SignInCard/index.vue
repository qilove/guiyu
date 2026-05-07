<template>
  <ion-card
    class="signin-card"
    :class="{ 'signed': isSigned }"
  >
    <ion-card-content>
      <div class="signin-container">

        <!-- 顶部文案 -->
        <div class="header">
          <div class="title">每日签到</div>
        </div>

        <!-- 签到按钮 -->
        <ion-button
          class="signin-button"
          expand="block"
          @click="handleSignIn"
          :disabled="isSigning"
        >
          <div class="signin-title">
            {{ isSigning ? '签到中...' : (isSigned ? '今日已签到 ✓' : '今日签到') }}
          </div>
        </ion-button>

        <!-- 连续签到天数 -->
        <div class="days-text">
          已连续签到
          <span class="days">{{ continuousDays }}</span>
          天
        </div>

        <!-- 未签到天数 -->
        <div v-if="missedDays > 0" class="missed-text">
          <span class="days">{{ missedDays }}</span>
          天未签到
        </div>

      </div>
    </ion-card-content>
  </ion-card>

  <!-- 自定义 Toast，不使用 ion-toast -->
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { IonCard, IonCardContent, IonButton } from '@ionic/vue';

// 定义 props 类型
const props = withDefaults(defineProps<{
  isSigned?: boolean
  continuousDays?: number
  lastSignDate?: string
}>(), {
  isSigned: false,
  continuousDays: 0,
  lastSignDate: ''
});

const emit = defineEmits<{
  (e: 'sign-in'): void
}>();

const isSigning = ref(false);

// 自定义 Toast 函数
const showCustomToast = (message: string, type: 'success' | 'warning' | 'danger' = 'success') => {
  // 配色方案
  const colorMap = {
    success: '#67c23a',
    warning: '#e6a23c',
    danger: '#f56c6c'
  };

  const bgColorMap = {
    success: '#f0f9eb',
    warning: '#fdf6ec',
    danger: '#fef0f0'
  };

  // 移除已存在的 Toast
  const existingToasts = document.querySelectorAll('.custom-toast');
  existingToasts.forEach(toast => toast.remove());

  // 创建 Toast 元素
  const toastElement = document.createElement('div');
  toastElement.className = 'custom-toast';
  toastElement.textContent = message;
  document.body.appendChild(toastElement);

  // 添加动画样式
  const style = document.createElement('style');
  style.textContent = `
    @keyframes toastFadeInOut {
      0% {
        opacity: 0;
        transform: translateX(-50%) translateY(-20px);
      }
      10% {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      90% {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      100% {
        opacity: 0;
        transform: translateX(-50%) translateY(-20px);
        visibility: hidden;
      }
    }
  `;
  document.head.appendChild(style);

  // 应用样式
  toastElement.style.cssText = `
    position: fixed;
    top: max(56px, calc(env(safe-area-inset-top, 0px) + 52px));
    left: 50%;
    transform: translateX(-50%);
    background: ${bgColorMap[type]};
    color: ${colorMap[type]};
    border-radius: 8px;
    padding: 10px 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    font-size: 14px;
    line-height: 1.5;
    font-weight: 500;
    z-index: 100000;
    white-space: nowrap;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    pointer-events: none;
    animation: toastFadeInOut 2s ease-in-out forwards;
    max-width: 80vw;
    text-align: center;
  `;

  // 长文本换行处理
  if (message.length > 30) {
    toastElement.style.whiteSpace = 'normal';
    toastElement.style.maxWidth = '300px';
    toastElement.style.wordBreak = 'break-word';
  }

  // 2秒后移除
  setTimeout(() => {
    if (toastElement && toastElement.parentNode) {
      toastElement.parentNode.removeChild(toastElement);
    }
    if (style.parentNode) {
      style.parentNode.removeChild(style);
    }
  }, 2000);
};

const handleSignIn = async () => {
  // 防止重复点击
  if (props.isSigned || isSigning.value) {
    if (props.isSigned) {
      showCustomToast('今日已签到，明天再来吧！', 'warning');
    }
    return;
  }

  isSigning.value = true;

  try {
    // 触发签到事件
    emit('sign-in');

    // 注意：这里不直接显示成功，因为签到结果应该由父组件返回
    // 父组件签到成功后，会更新 props 并触发成功提示
  } catch (error) {
    console.error('签到失败:', error);
    showCustomToast('签到失败，请稍后重试', 'danger');
  } finally {
    // 延迟重置按钮状态
    setTimeout(() => {
      isSigning.value = false;
    }, 1000);
  }
};

// 暴露给父组件调用的成功提示方法
const showSignSuccess = () => {
  showCustomToast(`签到成功！连续${props.continuousDays}天`, 'success');
};

// 暴露给父组件调用的错误提示方法
const showSignError = (message: string = '签到失败，请稍后重试') => {
  showCustomToast(message, 'danger');
};

// 计算未签到天数
const missedDays = computed(() => {
  if (!props.lastSignDate) return 0;
  const lastDate = new Date(props.lastSignDate);
  const today = new Date();
  const diff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
  const missed = diff - props.continuousDays;
  return missed > 0 ? missed : 0;
});

// 暴露方法给父组件
defineExpose({
  showSignSuccess,
  showSignError
});
</script>
<style scoped>
/* ================= 卡片整体 ================= */
.signin-card {
  margin: 0; /* 👈 关键：干掉 Ionic 默认外边距 */
  background-color: #ffffff; /* 首页白色主题 */

}



/* ================= 容器 ================= */
.signin-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: transparent;
}

/* ================= 顶部标题 ================= */
/* 顶部标题容器 */
.header {
  text-align: center;
  margin-bottom: 8px; /* 和按钮保持间距 */
}

/* 主标题 */
.title {
  font-size: 20px; /* 小一点，比按钮略小 */
  font-weight: 600; /* 适度加粗 */
  color: #4A90E2; /* 使用按钮蓝色呼应整体风格 */
  letter-spacing: 0.5px; /* 字间距微调，更轻盈 */
}

.signin-button {
  /* 保留原始渐变 */
  --background: linear-gradient(135deg, #4A90E2 0%, #6BB9F0 100%);
  --background-hover: linear-gradient(135deg, #4A90E2 0%, #6BB9F0 100%);
  --background-activated: linear-gradient(135deg, #3A80D2 0%, #5BA9E0 100%);

  --border-radius: 14px;
  margin: 0;
  height: auto;


  /* 阴影浮起感 */
  box-shadow: 0 4px 12px rgba(74,144,226,0.3);

  /* 去掉默认白色边框 */
  border: none;
  border-radius: 14px;
}
/* 已签到按钮（绿色） */
.signin-button[disabled] {
  --background: linear-gradient(135deg, #34C759 0%, #30B0C0 100%);
  box-shadow: 0 6px 16px rgba(52, 199, 89, 0.25);
  opacity: 1;
}

/* 按钮文字 */
.signin-title {
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  text-align: center;
}

/* ================= 天数 ================= */
.days-text {
  text-align: center;
  font-size: 14px;
  color: #666;
}

.days {
  font-size: 20px;
  font-weight: 700;
  color: #4A90E2;
  margin: 0 4px;
}

/* 已签到天数变绿 */
.signin-card.signed .days {
  color: #34C759;
}

/* ================= 深色模式 ================= */
@media (prefers-color-scheme: dark) {
  .signin-card {
    background: #1c1c1e;
  }

  .title {
    color: #fff;
  }

  .subtitle,
  .days-text {
    color: #aaa;
  }
}
</style>
