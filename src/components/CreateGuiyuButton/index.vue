<template>
  <div v-if="isSubscribed" class="create-card">
    <!-- 按钮 -->
    <button type="button" class="create-btn" @click="handleCreate" :disabled="count >= 3">
      <ion-icon :icon="documentTextOutline" class="icon" aria-hidden="true" />
      创建新归语
    </button>

    <!-- 提示 -->
    <div class="limit-tip">
      <ion-icon :icon="warningOutline" class="icon-tip" aria-hidden="true" />
      最多可创建3份归语
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { IonIcon } from '@ionic/vue'
import { documentTextOutline, warningOutline } from 'ionicons/icons'

const props = defineProps({
  isSubscribed: {
    type: Boolean,
    default: false
  },
  count: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits<{
  (e: 'create'): void
}>();

const handleCreate = () => {
  emit('create') // 通知父组件执行创建逻辑
}
</script>
<style scoped>
/* 整体卡片 */
.create-card {
  display: flex;
  flex-direction: column;
  gap: 16px;

  padding: 20px;

  background: var(--ion-card-background, #ffffff);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--ion-text-color) 8%, transparent);
  margin-bottom: 1px;
}

/* 标题 */
.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.create-btn {
  width: 100%;
  /* 👇 这是精准匹配 ion-button 高度的核心数值 */
  padding: 10px 0;
  min-height: 44px;

  background: linear-gradient(135deg, #4A90E2 0%, #6BB9F0 100%);
  border-radius: 14px;
  border: none;
  margin: 0;

  font-size: 17px;
  font-weight: 600;
  color: #fff;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  box-shadow: 0 4px 12px rgba(74,144,226,0.3);
  transition: all 0.2s ease;
}

.create-btn:active {
  background: linear-gradient(135deg, #3A80D2 0%, #5BA9E0 100%);
  transform: scale(0.98);
  opacity: 0.9;
}

.create-btn:disabled {
  background: linear-gradient(135deg, #34C759 0%, #30B0C0 100%);
  box-shadow: 0 6px 16px rgba(52, 199, 89, 0.25);
  opacity: 1;
  cursor: not-allowed;
  transform: none;
}

/* 提示 */
.limit-tip {
  font-size: 14px;
  color: var(--ion-color-medium);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

/* icon */
.icon {
  font-size: 22px;
}

.icon-tip {
  font-size: 20px;
  color: #f56c6c;
}
</style>
