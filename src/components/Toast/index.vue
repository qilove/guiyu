<template>
  <!-- 不渲染任何内容，完全通过 JS 控制 -->
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue';

interface ToastOptions {
  message: string;
  type?: 'success' | 'warning' | 'danger';
  duration?: number;
  position?: 'top' | 'center' | 'bottom';
}

let toastInstance: HTMLDivElement | null = null;
let styleInstance: HTMLStyleElement | null = null;
let timer: NodeJS.Timeout | null = null;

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

// 位置映射
const positionMap = {
  top: '20px',
  center: '50%',
  bottom: '20px'
};

// 显示 Toast
const show = (options: ToastOptions | string) => {
  // 参数处理
  let opts: ToastOptions;
  if (typeof options === 'string') {
    opts = { message: options };
  } else {
    opts = options;
  }

  const {
    message,
    type = 'success',
    duration = 2000,
    position = 'top'
  } = opts;

  // 清除已存在的 Toast
  clear();

  // 创建 Toast 元素
  toastInstance = document.createElement('div');
  toastInstance.className = 'custom-toast';
  toastInstance.textContent = message;
  document.body.appendChild(toastInstance);

  // 添加动画样式（只在第一次添加）
  if (!styleInstance) {
    styleInstance = document.createElement('style');
    styleInstance.textContent = `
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

      @keyframes toastFadeInOutCenter {
        0% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.8);
        }
        10% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        90% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.8);
          visibility: hidden;
        }
      }

      @keyframes toastFadeInOutBottom {
        0% {
          opacity: 0;
          transform: translateX(-50%) translateY(20px);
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
          transform: translateX(-50%) translateY(20px);
          visibility: hidden;
        }
      }
    `;
    document.head.appendChild(styleInstance);
  }

  // 计算垂直位置
  let verticalPosition = positionMap[position];
  if (position === 'center') {
    verticalPosition = '50%';
  }

  // 应用样式
  toastInstance.style.cssText = `
    position: fixed;
    left: 50%;
    ${position === 'center' ? 'top: 50%;' : `${position}: ${verticalPosition};`}
    transform: ${position === 'center' ? 'translate(-50%, -50%)' : 'translateX(-50%)'};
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
    max-width: 80vw;
    text-align: center;
    animation: ${position === 'center' ? 'toastFadeInOutCenter' : (position === 'bottom' ? 'toastFadeInOutBottom' : 'toastFadeInOut')} ${duration / 1000}s ease-in-out forwards;
  `;

  // 长文本换行处理
  if (message.length > 30) {
    toastInstance.style.whiteSpace = 'normal';
    toastInstance.style.maxWidth = '300px';
    toastInstance.style.wordBreak = 'break-word';
  }

  // 自动清除
  timer = setTimeout(() => {
    clear();
  }, duration);
};

// 清除 Toast
const clear = () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (toastInstance && toastInstance.parentNode) {
    toastInstance.parentNode.removeChild(toastInstance);
    toastInstance = null;
  }
};

// 便捷方法
const success = (message: string, duration?: number) => {
  show({ message, type: 'success', duration });
};

const warning = (message: string, duration?: number) => {
  show({ message, type: 'warning', duration });
};

const error = (message: string, duration?: number) => {
  show({ message, type: 'danger', duration });
};

// 导出方法
defineExpose({
  show,
  success,
  warning,
  error,
  clear
});

// 组件卸载时清理
onBeforeUnmount(() => {
  clear();
  if (styleInstance && styleInstance.parentNode) {
    styleInstance.parentNode.removeChild(styleInstance);
    styleInstance = null;
  }
});
</script>
