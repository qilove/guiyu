<template>
  <ion-page>
    <!-- 顶部导航栏 -->
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>推广记录</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 页面内容区域 -->
    <ion-content :fullscreen="true">
      <ion-list>
        <!-- 使用 v-for 循环渲染 -->
        <ion-item
          v-for="item in records"
          :key="item.id"
          lines="inset"
          class="record-item"
        >
          <!-- 左侧图标：使用 Lucide 图标 -->
          <div slot="start" class="icon-wrapper">
            <User class="item-icon" />
          </div>

          <!-- 左侧主文本 -->
          <ion-label class="item-label">
            <h2>{{ item.phone }}</h2>
          </ion-label>

          <!-- 右侧状态与时间 -->
          <ion-note slot="end" class="status-cell">
            <!-- 动态绑定 class，根据 statusType 显示不同颜色 -->
            <span :class="['status-badge', item.statusType]">{{ item.duration }}</span>
            <span class="sub-text">{{ item.statusText }}</span>
          </ion-note>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, IonList, IonItem, IonLabel, IonNote } from '@ionic/vue';
// 引入 Lucide 图标
import { User } from 'lucide-vue-next';

// 1. 定义数据类型接口
interface RecordItem {
  id: number;
  phone: string;
  statusType: 'success' | 'medium' | 'dark'; // 联合类型，限制只能是这三种状态
  duration: string;
  statusText: string;
}

// 2. 模拟数据 (对接接口时，这里替换为 API 返回的数据即可)
const records: RecordItem[] = [
  { id: 1, phone: '152****6895', statusType: 'success', duration: '+3个月', statusText: '已到账' },
  { id: 2, phone: '152****6895', statusType: 'success', duration: '+3个月', statusText: '已到账' },
  { id: 3, phone: '152****6895', statusType: 'medium', duration: '待订阅', statusText: '有效期剩余28天' },
  { id: 4, phone: '152****6895', statusType: 'success', duration: '+3个月', statusText: '已到账' },
  { id: 5, phone: '152****6895', statusType: 'medium', duration: '待订阅', statusText: '有效期剩余28天' },
  { id: 6, phone: '152****6895', statusType: 'medium', duration: '抵用券', statusText: '有效期剩余365天' },
];
</script>

<style scoped>
/* 1. 列表项整体布局 */
.record-item {
  --padding-top: 8px;
  --padding-bottom: 8px;
  align-items: center;
}

/* 2. 左侧图标包装器 - 用于定位 Lucide 图标 */
.icon-wrapper {
  display: flex;
  align-items: center;
  margin-right: 12px;
  flex-shrink: 0;
}

/* 3. Lucide 图标样式 */
.item-icon {
  width: 20px;
  height: 20px;
  color: #666;
}

/* 4. 左侧文字样式 */
.item-label h2 {
  font-size: 16px;
  font-weight: 500;
  margin: 0;
  color: var(--ion-text-color);
}

/* 5. 右侧状态区域容器 */
.status-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  text-align: right;
}

/* 6. 状态标签 */
.status-badge {
  font-size: 14px;
  font-weight: 500;
}

/* +3个月 颜色改为 #27800A */
.status-badge.success {
  color: #27800A;
}

/* 待订阅 颜色改为 #D3B020 */
.status-badge.medium {
  color: #D3B020;
}

/*.status-badge.dark {*/
/*  color: var(--ion-color-dark);*/
/*}*/

/* 7. 底部小字 */
.sub-text {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}
</style>
