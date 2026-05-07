<template>
  <div class="pre-subscription">
    <!-- 主卡片：开启归语托管服务 -->
    <div class="main-card">
      <h1 class="main-title">开启归语托管服务</h1>
      <p class="main-description">
        仅需每月1元，即可安全托管您的重要嘱托，确保在需要时准确传达给指定联系人
      </p>

      <ion-button expand="block" class="subscribe-now-btn" @click="handleSubscribe">
        立即订阅，每月仅一元
      </ion-button>
    </div>

    <!-- 功能特点列表 -->
    <div class="features-list">
      <!-- 安全存储 -->
      <div class="feature-item">
        <div class="feature-icon-container">
          <ion-icon :icon="shieldCheckmarkOutline" class="feature-icon"></ion-icon>
        </div>
        <div class="feature-content">
          <h3 class="feature-title">安全存储</h3>
          <p class="feature-desc">您的归信内容将被加密存储，确保隐私安全</p>
        </div>
      </div>

      <!-- 定时传达 -->
      <div class="feature-item">
        <div class="feature-icon-container">
          <ion-icon :icon="timeOutline" class="feature-icon"></ion-icon>
        </div>
        <div class="feature-content">
          <h3 class="feature-title">定时传达</h3>
          <p class="feature-desc">设置自动传达条件，确保在指定时间或情况下自动传达</p>
        </div>
      </div>

      <!-- 多联系人 -->
      <div class="feature-item">
        <div class="feature-icon-container">
          <ion-icon :icon="peopleOutline" class="feature-icon"></ion-icon>
        </div>
        <div class="feature-content">
          <h3 class="feature-title">多联系人</h3>
          <p class="feature-desc">最多可指定多位接收人，确保您的遗嘱准确传达</p>
        </div>
      </div>
    </div>

    <!-- 订阅选项卡片 -->
    <div class="subscription-options-card">
      <!-- 月度订阅 -->
      <div
        class="subscription-option"
        :class="{ 'selected': selectedPlan === 'monthly' }"
        @click="selectPlan('monthly')"
      >
        <div class="option-left">
          <span class="option-name">月度订阅</span>
        </div>
        <div class="option-right">
          <span class="option-price">1元/月</span>
          <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
        </div>
      </div>

      <!-- 年度订阅 -->
      <div
        class="subscription-option"
        :class="{ 'selected': selectedPlan === 'yearly' }"
        @click="selectPlan('yearly')"
      >
        <div class="option-left">
          <span class="option-name">年度订阅</span>
        </div>
        <div class="option-right">
          <span class="option-price">10元/年</span>
          <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonButton, IonIcon } from '@ionic/vue';
import {
  shieldCheckmarkOutline,
  timeOutline,
  peopleOutline,
  chevronForwardOutline
} from 'ionicons/icons';

// 定义事件
const emit = defineEmits<{
  (e: 'subscribe', plan: string): void
}>();

// 当前选中的套餐
const selectedPlan = ref('monthly');

// 选择套餐
const selectPlan = (plan: string) => {
  selectedPlan.value = plan;
};

// 处理订阅点击
const handleSubscribe = () => {
  emit('subscribe', selectedPlan.value);
};
</script>

<style scoped>
.pre-subscription {
  padding: 0 16px;
}

/* 主卡片样式 */
.main-card {
  background: white;
  border-radius: 20px;
  padding: 28px 20px;
  margin: 8px 0 20px 0;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  text-align: center;
}

.main-title {
  font-size: 22px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 12px 0;
}

.main-description {
  font-size: 15px;
  color: #666;
  line-height: 1.55;
  margin: 0 0 24px 0;
  word-break: break-word;
}

.subscribe-now-btn {
  --background: #007aff;
  --border-radius: 30px;
  --padding-top: 16px;
  --padding-bottom: 16px;
  font-size: 16px;
  font-weight: 500;
  margin: 0;
}

/* 功能列表 */
.features-list {
  background: white;
  border-radius: 20px;
  padding: 16px 0;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.feature-item {
  display: flex;
  align-items: flex-start;
  padding: 16px 20px;
  border-bottom: 1px solid #f5f5f5;
}

.feature-item:last-child {
  border-bottom: none;
}

.feature-icon-container {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: #e8f2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.feature-icon {
  font-size: 22px;
  color: #007aff;
}

.feature-content {
  flex: 1;
}

.feature-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 4px 0;
}

.feature-desc {
  font-size: 14px;
  color: #999;
  line-height: 1.4;
  margin: 0;
}

/* 订阅选项卡片 */
.subscription-options-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.subscription-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
}

.subscription-option:last-child {
  border-bottom: none;
}

.subscription-option.selected {
  background-color: #e8f2ff;
  position: relative;
}

.subscription-option.selected::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: #007aff;
}

.option-name {
  font-size: 16px;
  font-weight: 500;
  color: #1a1a1a;
}

.option-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.option-price {
  font-size: 16px;
  font-weight: 600;
  color: #007aff;
}

.arrow-icon {
  font-size: 18px;
  color: #c4c4c6;
}

/* 底部安全提示 */
.security-note {
  text-align: center;
  font-size: 12px;
  color: #c4c4c6;
  margin: 20px 0 30px 0;
}

/* 深色模式适配 */
@media (prefers-color-scheme: dark) {
  .main-card,
  .features-list,
  .subscription-options-card {
    background: #1c1c1e;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
  }

  .main-title {
    color: #ffffff;
  }

  .main-description {
    color: #98989d;
  }

  .feature-item {
    border-bottom-color: #2c2c2e;
  }

  .feature-icon-container {
    background-color: #2c2c2e;
  }

  .feature-icon {
    color: #0a84ff;
  }

  .feature-title {
    color: #ffffff;
  }

  .feature-desc {
    color: #98989d;
  }

  .subscription-option {
    border-bottom-color: #2c2c2e;
  }

  .subscription-option.selected {
    background-color: #1e2a3a;
  }

  .option-name {
    color: #ffffff;
  }

  .option-price {
    color: #0a84ff;
  }

  .arrow-icon {
    color: #666;
  }
}
</style>
