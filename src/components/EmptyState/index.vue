<template>
  <div class="empty-state-div" @click="handleClick">
    <div class="empty-state">
      <div class="create-icon">
        <ion-img :src="cj" style="width: 50px; height: 50px;" />
      </div>
      <div>
        <h2 class="title">您还没有创建任何归语</h2>
        <p class="subtitle">创建您的第一份归语</p>
        <p class="subtitle">为所爱之人留下重要信息和嘱托</p>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonImg } from '@ionic/vue';

import cj from '@/assets/icons/cj.png';

// 定义事件：点击空状态区域时触发
const emit = defineEmits<{
  (e: 'create'): void;
}>();

const handleClick = () => {
  emit('create');
};
</script>

<style scoped>
.empty-state-div {
  position: relative;
  height: 220px;
  display: flex;
  justify-content: center;
  padding: 10px;
  width: 100%;
  cursor: pointer; /* 提示可点击 */
}

.empty-state {
  width: 100%;
  height: 100%;
  text-align: center;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  transition: transform 0.1s ease, box-shadow 0.2s ease;
}

.empty-state-div:active .empty-state {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.create-icon {
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.footer-icon {
  margin-top: 20px;
}

@media (prefers-color-scheme: dark) {
  .empty-state {
    background: #1c1c1e;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  .title {
    color: #fff;
  }

  .subtitle {
    color: #98989d;
  }
}
</style>
