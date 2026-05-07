<template>
  <div :class="['ion-form-item', layoutClass]">
    <!-- 标签区域（横向布局需固定 label 宽度，否则各列输入框无法对齐） -->
    <div class="form-label-wrapper" v-if="label" :style="labelStyle">
      <label class="form-label">
        {{ label }}
        <span v-if="required" class="required-star">*</span>
      </label>

      <!-- 提示信息（垂直布局时显示在标签下方） -->
      <div v-if="layout === 'vertical' && tip" class="tip-msg">{{ tip }}</div>

      <!-- 错误信息（垂直布局时显示在标签下方） -->
      <div v-if="layout === 'vertical' && error" class="error-msg">{{ error }}</div>
    </div>

    <!-- 内容区域 -->
    <div class="form-content">
      <slot />

      <!-- 提示信息（水平布局时显示在内容下方） -->
      <div v-if="layout !== 'vertical' && tip" class="tip-msg">{{ tip }}</div>

      <!-- 错误信息（水平布局时显示在内容下方） -->
      <div v-if="layout !== 'vertical' && error" class="error-msg">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue';

const props = defineProps({
  label: String,
  prop: String,
  required: Boolean,
  tip: String,
  layout: {
    type: String,
    default: 'horizontal' // horizontal / vertical
  }
});

const errors = inject('formErrors', {});
const labelWidth = inject('formLabelWidth', '100px');

const error = computed(() => (props.prop ? errors[props.prop] : ''));

const layoutClass = computed(() => props.layout);

const labelStyle = computed(() => {
  if (props.layout === 'horizontal') {
    return {
      width: labelWidth,
      flexShrink: 0,
      boxSizing: 'border-box',
    };
  }
  return {};
});
</script>

<style scoped>
.ion-form-item {
  margin-bottom: 20px;
  width: 100%;

}

/* 水平布局 */
.ion-form-item.horizontal {
  display: flex;
  gap: 12px;
}

.ion-form-item.horizontal .form-label-wrapper {
  flex-shrink: 0;
  text-align: right;
  padding-top: 8px;
  align-self: flex-start;
}

.ion-form-item.horizontal .form-label {
  font-weight: 500;
  font-size: 14px;
  color: var(--ion-text-color);
}

.ion-form-item.horizontal .form-content {
  flex: 1;
  min-width: 0;
}

/* 垂直布局 */
.ion-form-item.vertical {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ion-form-item.vertical .form-label-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ion-form-item.vertical .form-label {
  font-weight: 500;
  font-size: 14px;
  color: var(--ion-text-color);
}

.ion-form-item.vertical .form-content {
  width: 100%;
}

/* 通用样式 */
.required-star {
  color: #ff4d4f;
  margin-left: 4px;
}

.tip-msg {
  color: var(--ion-color-medium);
  font-size: 12px;
  line-height: 1.4;
}

.error-msg {
  color: #ff4d4f;
  font-size: 12px;
  line-height: 1.4;
}

/* 原生 input（非 ion-input）占位样式：随浅色/暗色自动对比 */
.form-content :deep(input),
.form-content :deep(textarea),
.form-content :deep(select) {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--ion-text-color, #000) 18%, transparent);
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: var(--ion-item-background, var(--ion-background-color));
  color: var(--ion-text-color);
}

.form-content :deep(input:focus),
.form-content :deep(textarea:focus) {
  border-color: var(--ion-color-primary);
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ion-color-primary) 24%, transparent);
}
</style>
