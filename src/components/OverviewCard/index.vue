<template>
  <ion-item-sliding ref="slidingRef" @ionSwipe="handleSwipe">
    <!-- 卡片内容 -->
    <ion-item lines="none" class="overview-item" @click="handleItemClick">
      <div class="overview-card">
        <!-- 签到信息 -->
        <div v-if="type === 'sign'" class="hint-section">
          <div class="hint-box">
            <ion-icon :icon="informationCircleOutline" class="hint-icon" />
            <div class="days-text">
              <span v-if="isSigned" class="signed-days">
                已连续签到 {{ continuousDays }} 天
              </span>
              <span v-else class="missed-days">
                未签到 {{ triggerDays - continuousDays }} 天
              </span>
            </div>
          </div>
          <div class="divider"></div>
        </div>

        <!-- 非签到类型显示发送日期 -->
        <div v-else class="hint-section">
          <div class="hint-box">
            <ion-icon :icon="informationCircleOutline" class="hint-icon" />
            <span class="hint-text">{{ sendDate }} 发送</span>
          </div>
          <div class="divider"></div>
        </div>

        <!-- 预览区域 -->
        <div class="preview-section">
          <div class="preview-header">
            <span class="preview-title">{{ title }}</span>
            <ion-button
              fill="clear"
              size="small"
              class="edit-btn"
              @click.stop="handleEdit"
            >
              <ion-icon :icon="createOutline" slot="start" class="edit-icon" />
              编辑
            </ion-button>
          </div>
          <p class="preview-text">{{ previewText }}</p>
        </div>

        <div class="divider"></div>

        <!-- 条件信息 -->
        <div class="conditions-section">
          <div class="condition-row">
            <span class="condition-label">发送条件</span>
            <span class="condition-value">{{ sendCondition }}</span>
          </div>
          <div class="condition-row">
            <span class="condition-label">接收人</span>
            <!-- ✅ 这里加了判断：没有联系人显示 无接收人 -->
            <span
              class="condition-value"
              :class="{ noReceiver: receiverCount === 0 }"
            >
              {{ receiverCount > 0 ? `${receiverCount}位联系人` : "无接收人" }}
            </span>
          </div>
        </div>
      </div>
    </ion-item>

    <!-- 删除按钮（滑动时从右侧出现） -->
    <ion-item-options side="end">
      <ion-item-option color="danger" @click="handleDelete">
        删除
      </ion-item-option>
    </ion-item-options>
  </ion-item-sliding>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import {
  IonItemSliding,
  IonItem,
  IonButton,
  IonIcon,
  IonItemOptions,
  IonItemOption,
} from "@ionic/vue";
import { createOutline, informationCircleOutline } from "ionicons/icons";
import dayjs from "dayjs";

const props = defineProps({
  type: { type: String, default: "fixed" },
  title: { type: String, default: "未命名标题" },
  previewText: { type: String, default: "这是预览内容" },
  sendCondition: { type: String, default: "" },
  receiverCount: { type: Number, default: 0 }, // 默认0
  continuousDays: { type: Number, default: 0 },
  triggerDays: { type: Number, default: 30 },
  lastSignDate: { type: String, default: null },
  createDate: { type: String, required: true },
  isSigned: { type: Boolean, default: false },
  item: { type: Object, required: true },
});

const emit = defineEmits<{
  (e: "edit", item: any): void;
  (e: "dell", item: any): void;
}>();

const slidingRef = ref<any>(null);
let clickTimer: any = null;

const sendDate = computed(() => {
  const base = props.lastSignDate
    ? dayjs(props.lastSignDate)
    : dayjs(props.createDate);
  return base.add(props.triggerDays, "day").format("YYYY-MM-DD");
});

const remainingDays = computed(() =>
  dayjs(sendDate.value).diff(dayjs().startOf("day"), "day"),
);

const handleEdit = () => emit("edit", props.item);

const handleDelete = async () => {
  try {
    if (slidingRef.value && typeof slidingRef.value.close === "function") {
      await slidingRef.value.close();
    }
  } catch (error) {
    console.warn("关闭滑动组件失败:", error);
  }
  emit("dell", props.item);
};

const handleItemClick = () => {
  if (slidingRef.value && typeof slidingRef.value.close === "function") {
    slidingRef.value.close();
  }
};

const handleSwipe = (event: any) => {
  if (event.detail.side === "start") {
    if (slidingRef.value && typeof slidingRef.value.close === "function") {
      slidingRef.value.close();
    }
  }
};

const handleDocumentClick = (e: Event) => {
  if (clickTimer) {
    clearTimeout(clickTimer);
  }

  clickTimer = setTimeout(() => {
    try {
      if (slidingRef.value && typeof slidingRef.value.close === "function") {
        const element = slidingRef.value.$el || slidingRef.value;
        if (element && !element.contains(e.target)) {
          slidingRef.value.close();
        }
      }
    } catch (error) {
      console.warn("处理文档点击失败:", error);
    }
  }, 50);
};

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  if (clickTimer) {
    clearTimeout(clickTimer);
  }
});
</script>

<style scoped>
/* 取消 ion-item 默认左右内边距，避免卡片在 iOS 上左右不齐 */
.overview-item {
  --padding-start: 12px;
  --padding-end: 12px;
  --inner-padding-end: 0;
  --background: transparent;
  --min-height: 0;
  align-items: stretch;
}

.overview-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 12px;
  width: 100%;
  transition: box-shadow 0.2s ease;
  border-top: 1px solid #eee;
}

.overview-card:active {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.hint-section {
  padding: 16px 16px 8px;
}

.hint-box {
  background: #f8f9fc;
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #e9ecef;
  margin-bottom: 12px;
}

.hint-icon {
  font-size: 20px;
  color: #007aff;
  flex-shrink: 0;
}

.days-text {
  font-size: 14px;
  color: #495057;
  line-height: 1.4;
}

.preview-section {
  padding: 16px;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.preview-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.edit-btn {
  --padding-start: 6px;
  --padding-end: 6px;
  height: 28px;
  color: #007aff;
  font-size: 14px;
  --border-radius: 20px;
}

.edit-icon {
  width: 16px;
  height: 16px;
  margin-right: 2px;
}

.preview-text {
  font-size: 14px;
  color: #6c757d;
  margin: 0;
  line-height: 1.5;
}

.divider {
  height: 1px;
  background-color: #f0f0f0;
  margin: 0 16px;
}

.conditions-section {
  padding: 12px 16px;
}

.condition-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
}

.condition-label {
  font-size: 14px;
  color: #495057;
}

.condition-value {
  font-size: 14px;
  font-weight: 500;
  color: #212529;
}

/* ✅ 无接收人样式（灰色） */
.noReceiver {
  color: #999 !important;
  font-weight: normal !important;
}

.signed-days {
  color: #34c759;
  font-weight: 600;
}

.missed-days {
  color: #ff3b30;
  font-weight: 700;
}

@media (prefers-color-scheme: dark) {
  .overview-card {
    background: #1c1c1e;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  .preview-title,
  .condition-value {
    color: #fff;
  }
  .preview-text,
  .days-text {
    color: #98989d;
  }
  .divider {
    background-color: #2c2c2e;
  }
  .condition-label {
    color: #e0e0e0;
  }
  .hint-box {
    background: #2c2c2e;
    border-color: #3a3a3c;
  }
  .hint-icon {
    color: #0a84ff;
  }
  .noReceiver {
    color: #666 !important;
  }
}
</style>

<!--<template>-->
<!--  <ion-item-sliding ref="slidingRef" @ionSwipe="handleSwipe">-->
<!--    &lt;!&ndash; 卡片内容 &ndash;&gt;-->
<!--    <ion-item lines="none" @click="handleItemClick">-->
<!--      <div class="overview-card">-->
<!--        &lt;!&ndash; 签到区域（type=sign 显示签到按钮） &ndash;&gt;-->
<!--&lt;!&ndash;        <div v-if="type === 'sign'" class="sign-section">&ndash;&gt;-->
<!--&lt;!&ndash;          <ion-button&ndash;&gt;-->
<!--&lt;!&ndash;            class="sign-button"&ndash;&gt;-->
<!--&lt;!&ndash;            expand="block"&ndash;&gt;-->
<!--&lt;!&ndash;            @click.stop="handleSign"&ndash;&gt;-->
<!--&lt;!&ndash;            :disabled="isSigned || remainingDays <= 0"&ndash;&gt;-->
<!--&lt;!&ndash;          >&ndash;&gt;-->
<!--&lt;!&ndash;            <div class="sign-title">{{ signButtonText }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;          </ion-button>&ndash;&gt;-->
<!--&lt;!&ndash;         ->-->
<!--&lt;!&ndash;          <div v-if="!isSigned && remainingDays > 0" class="countdown-row">&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="countdown-label">距离发送时间还剩</span>&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="countdown-value">{{ remainingDays }}天</span>&ndash;&gt;-->
<!--&lt;!&ndash;          </div>&ndash;&gt;-->
<!--&lt;!&ndash;          <div v-else-if="!isSigned && remainingDays <= 0" class="countdown-row">&ndash;&gt;-->
<!--&lt;!&ndash;            <span class="countdown-label">即将发送</span>&ndash;&gt;-->
<!--&lt;!&ndash;          </div>&ndash;&gt;-->
<!--&lt;!&ndash;          <div class="send-date">{{ sendDate }}发送</div>&ndash;&gt;-->
<!--&lt;!&ndash;          <div class="divider"></div>&ndash;&gt;-->
<!--&lt;!&ndash;        </div>&ndash;&gt;-->

<!--        &lt;!&ndash; 非签到类型：显示提示框（其他类型） &ndash;&gt;-->
<!--        <div class="hint-section">-->
<!--          <div class="hint-box">-->
<!--            <ion-icon :icon="informationCircleOutline" class="hint-icon" />-->

<!--            <div  v-if="type === 'sign'>-->

<!--                 <div class="days-text">已连续签到{{ continuousDays }}天</div>- -->
<!--&lt;!&ndash;            <span  class="hint-text">{{ sendDate }}发送</span>&ndash;&gt;-->
<!--            </div>-->

<!--            <span  v-else class="hint-text">{{ sendDate }}发送</span>-->
<!--          </div>-->
<!--          <div class="divider"></div>-->
<!--        </div>-->

<!--        &lt;!&ndash; 预览区域 &ndash;&gt;-->
<!--        <div class="preview-section">-->
<!--          <div class="preview-header">-->
<!--            <span class="preview-title">{{ title }}</span>-->
<!--            <ion-button fill="clear" size="small" class="edit-btn" @click.stop="handleEdit">-->
<!--              <ion-icon :icon="createOutline" slot="start" class="edit-icon" />-->
<!--              编辑-->
<!--            </ion-button>-->
<!--          </div>-->
<!--          <p class="preview-text">{{ previewText }}</p>-->
<!--        </div>-->

<!--        <div class="divider"></div>-->

<!--        &lt;!&ndash; 条件信息 &ndash;&gt;-->
<!--        <div class="conditions-section">-->
<!--          <div class="condition-row">-->
<!--            <span class="condition-label">发送条件</span>-->
<!--            <span class="condition-value">{{ sendCondition }}</span>-->
<!--          </div>-->
<!--          <div class="condition-row">-->
<!--            <span class="condition-label">接收人</span>-->
<!--            <span class="condition-value">{{ receiverCount }}位联系人</span>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </ion-item>-->

<!--    &lt;!&ndash; 删除按钮（滑动时从右侧出现） &ndash;&gt;-->
<!--    <ion-item-options side="end">-->
<!--      <ion-item-option color="danger" @click="handleDelete">-->
<!--        删除-->
<!--      </ion-item-option>-->
<!--    </ion-item-options>-->
<!--  </ion-item-sliding>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { ref, computed, onMounted, onBeforeUnmount } from 'vue';-->
<!--import {-->
<!--  IonItemSliding,-->
<!--  IonItem,-->
<!--  IonButton,-->
<!--  IonIcon,-->
<!--  IonItemOptions,-->
<!--  IonItemOption,-->
<!--} from '@ionic/vue';-->
<!--import { createOutline, informationCircleOutline } from 'ionicons/icons';-->
<!--import dayjs from 'dayjs';-->

<!--const props = defineProps({-->
<!--  type: { type: String, default: 'fixed' },-->
<!--  title: { type: String, default: '未命名标题' },-->
<!--  previewText: { type: String, default: '这是预览内容' },-->
<!--  sendCondition: { type: String, default: '' },-->
<!--  receiverCount: { type: Number, default: 2 },-->
<!--  continuousDays: { type: Number, default: 0 },-->
<!--  triggerDays: { type: Number, default: 30 },-->
<!--  lastSignDate: { type: String, default: null },-->
<!--  createDate: { type: String, required: true },-->
<!--  isSigned: { type: Boolean, default: false },-->
<!--  item: { type: Object, required: true },-->
<!--});-->

<!--const emit = defineEmits<{-->
<!--  (e: 'edit', item: any): void;-->
<!--  (e: 'sign', item: any): void;-->
<!--  (e: 'dell', item: any): void;-->
<!--}>();-->

<!--const slidingRef = ref<any>(null);-->

<!--const sendDate = computed(() => {-->
<!--  const base = props.lastSignDate ? dayjs(props.lastSignDate) : dayjs(props.createDate);-->
<!--  return base.add(props.triggerDays, 'day').format('YYYY-MM-DD');-->
<!--});-->

<!--const remainingDays = computed(() => dayjs(sendDate.value).diff(dayjs().startOf('day'), 'day'));-->

<!--const signButtonText = computed(() => {-->
<!--  if (props.isSigned) return '今日已签到';-->
<!--  if (remainingDays.value <= 0) return '即将发送';-->
<!--  return '今日签到';-->
<!--});-->

<!--const handleEdit = () => emit('edit', props.item);-->
<!--const handleSign = () => {-->
<!--  if (!props.isSigned && remainingDays.value > 0) emit('sign', props.item);-->
<!--};-->
<!--const handleDelete = () => {-->
<!--  slidingRef.value?.close();-->
<!--  emit('dell', props.item);-->
<!--};-->
<!--const handleItemClick = () => {-->
<!--  slidingRef.value?.close();-->
<!--};-->
<!--const handleSwipe = (event: any) => {-->
<!--  if (event.detail.side === 'start') {-->
<!--    slidingRef.value?.close();-->
<!--  }-->
<!--};-->

<!--const handleDocumentClick = (e: Event) => {-->
<!--  if (slidingRef.value && !slidingRef.value.$el.contains(e.target)) {-->
<!--    slidingRef.value.close();-->
<!--  }-->
<!--};-->

<!--onMounted(() => document.addEventListener('click', handleDocumentClick));-->
<!--onBeforeUnmount(() => document.removeEventListener('click', handleDocumentClick));-->
<!--</script>-->

<!--<style scoped>-->
<!--/* 卡片整体样式 */-->
<!--.overview-card {-->
<!--  background: white;-->
<!--  border-radius: 20px;-->
<!--  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);-->
<!--  margin-bottom: 12px;-->
<!--  width: 100%;-->
<!--  transition: box-shadow 0.2s ease;-->
<!--  border-top: 1px solid #eee; /* 顶部线条 */-->
<!--}-->

<!--.overview-card:active {-->
<!--  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);-->
<!--}-->

<!--/* 签到区域 */-->
<!--.sign-section {-->
<!--  padding: 16px;-->
<!--}-->

<!--.sign-button {-->
<!--  &#45;&#45;background: linear-gradient(135deg, #007aff, #0051b3);-->
<!--  &#45;&#45;background-activated: linear-gradient(135deg, #0051b3, #003d8a);-->
<!--  &#45;&#45;border-radius: 12px;-->
<!--  margin-bottom: 12px;-->
<!--  height: 48px;-->
<!--  font-weight: 600;-->
<!--  transition: transform 0.1s ease;-->
<!--}-->

<!--.sign-button:active {-->
<!--  transform: scale(0.98);-->
<!--}-->

<!--.sign-title {-->
<!--  font-size: 16px;-->
<!--  color: white;-->
<!--  letter-spacing: 0.5px;-->
<!--}-->

<!--.days-text {-->
<!--  font-size: 14px;-->
<!--  color: #666;-->
<!--  margin-bottom: 8px;-->
<!--  text-align: center;-->
<!--}-->

<!--.countdown-row {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  font-size: 14px;-->
<!--  margin-bottom: 4px;-->
<!--}-->

<!--.countdown-label {-->
<!--  color: #333;-->
<!--}-->

<!--.countdown-value {-->
<!--  color: #ff3b30;-->
<!--  font-weight: 600;-->
<!--}-->

<!--.send-date {-->
<!--  font-size: 13px;-->
<!--  color: #8e8e93;-->
<!--  text-align: right;-->
<!--}-->

<!--/* 提示框区域（非签到类型） */-->
<!--.hint-section {-->
<!--  padding: 16px 16px 8px;-->
<!--}-->

<!--.hint-box {-->
<!--  background: #f8f9fc;-->
<!--  border-radius: 12px;-->
<!--  padding: 12px 16px;-->
<!--  display: flex;-->
<!--  align-items: center;-->
<!--  gap: 12px;-->
<!--  border: 1px solid #e9ecef;-->
<!--  margin-bottom: 12px;-->
<!--}-->

<!--.hint-icon {-->
<!--  font-size: 20px;-->
<!--  color: #007aff;-->
<!--  flex-shrink: 0;-->
<!--}-->

<!--.hint-text {-->
<!--  font-size: 14px;-->
<!--  color: #495057;-->
<!--  line-height: 1.4;-->
<!--}-->

<!--/* 预览区域 */-->
<!--.preview-section {-->
<!--  padding: 16px;-->
<!--}-->

<!--.preview-header {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  align-items: center;-->
<!--  margin-bottom: 8px;-->
<!--}-->

<!--.preview-title {-->
<!--  font-size: 16px;-->
<!--  font-weight: 600;-->
<!--  color: #1a1a1a;-->
<!--}-->

<!--.edit-btn {-->
<!--  &#45;&#45;padding-start: 6px;-->
<!--  &#45;&#45;padding-end: 6px;-->
<!--  height: 28px;-->
<!--  color: #007aff;-->
<!--  font-size: 14px;-->
<!--  &#45;&#45;border-radius: 20px;-->
<!--}-->

<!--.edit-icon {-->
<!--  width: 16px;-->
<!--  height: 16px;-->
<!--  margin-right: 2px;-->
<!--}-->

<!--.preview-text {-->
<!--  font-size: 14px;-->
<!--  color: #6c757d;-->
<!--  margin: 0;-->
<!--  line-height: 1.5;-->
<!--}-->

<!--/* 分割线 */-->
<!--.divider {-->
<!--  height: 1px;-->
<!--  background-color: #f0f0f0;-->
<!--  margin: 0 16px;-->
<!--}-->

<!--/* 条件信息 */-->
<!--.conditions-section {-->
<!--  padding: 12px 16px;-->
<!--}-->

<!--.condition-row {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  padding: 6px 0;-->
<!--}-->

<!--.condition-label {-->
<!--  font-size: 14px;-->
<!--  color: #495057;-->
<!--}-->

<!--.condition-value {-->
<!--  font-size: 14px;-->
<!--  font-weight: 500;-->
<!--  color: #212529;-->
<!--}-->

<!--/* 深色模式 */-->
<!--@media (prefers-color-scheme: dark) {-->
<!--  .overview-card {-->
<!--    background: #1c1c1e;-->
<!--    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);-->
<!--  }-->
<!--  .preview-title,-->
<!--  .condition-value {-->
<!--    color: #fff;-->
<!--  }-->
<!--  .preview-text,-->
<!--  .days-text,-->
<!--  .send-date {-->
<!--    color: #98989d;-->
<!--  }-->
<!--  .divider {-->
<!--    background-color: #2c2c2e;-->
<!--  }-->
<!--  .condition-label,-->
<!--  .countdown-label {-->
<!--    color: #e0e0e0;-->
<!--  }-->
<!--  .countdown-value {-->
<!--    color: #ff453a;-->
<!--  }-->
<!--  .hint-box {-->
<!--    background: #2c2c2e;-->
<!--    border-color: #3a3a3c;-->
<!--  }-->
<!--  .hint-text {-->
<!--    color: #c6c6c8;-->
<!--  }-->
<!--  .hint-icon {-->
<!--    color: #0a84ff;-->
<!--  }-->
<!--}-->
<!--</style>-->
