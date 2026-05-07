<template>
  <div class="dict-tag-container">
    <template v-for="(item, index) in options">
      <template v-if="values.includes(String(item.value))">
        <!-- 普通文本样式 -->
        <span
          v-if="!item.elTagType || item.elTagType === 'default'"
          :key="item.value"
          :index="index"
          :class="['dict-text', item.elTagClass]"
        >
          <ion-icon v-if="item.icon" :icon="item.icon" class="dict-icon" />
          {{ item.label }}
        </span>

        <!-- 带背景的标签样式 -->
        <ion-chip
          v-else
          :key="item.value"
          :class="[
            'dict-chip',
            `chip-${getChipType(item.elTagType)}`,
            item.elTagClass
          ]"
          :outline="item.outline"
        >
          <ion-icon v-if="item.icon" :icon="item.icon" :class="['chip-icon', `icon-${getChipType(item.elTagType)}`]" />
          <ion-label>{{ item.label }}</ion-label>
        </ion-chip>
      </template>
    </template>

    <!-- 未匹配的值 -->
    <template v-if="unmatch && showValue">
      <span class="unmatch-value">
        <ion-icon :icon="alertCircleOutline" class="unmatch-icon" />
        {{ unmatchArray }}
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonChip, IonLabel, IonIcon } from '@ionic/vue';
import { alertCircleOutline } from 'ionicons/icons';

interface DictDataOption {
  value: string | number;
  label: string;
  elTagType?: 'default' | 'primary' | 'success' | 'info' | 'warning' | 'danger';
  elTagClass?: string;
  icon?: string;
  outline?: boolean;
}

interface Props {
  options: DictDataOption[];
  value: number | string | Array<number | string>;
  showValue?: boolean;
  separator?: string;
}

const props = withDefaults(defineProps<Props>(), {
  showValue: true,
  separator: ','
});

// 获取标签类型对应的 CSS 类
const getChipType = (type: string) => {
  switch (type) {
    case 'primary':
      return 'primary';
    case 'success':
      return 'success';
    case 'info':
      return 'info';
    case 'warning':
      return 'warning';
    case 'danger':
      return 'danger';
    default:
      return 'default';
  }
};

// 处理传入的值
const values = computed(() => {
  if (props.value === '' || props.value === null || props.value === undefined) {
    return [];
  }
  return Array.isArray(props.value)
    ? props.value.map((item) => String(item))
    : String(props.value).split(props.separator);
});

// 是否有未匹配的值
const unmatch = computed(() => {
  if (!props.options?.length || props.value === '' || props.value === null || props.value === undefined) {
    return false;
  }
  return values.value.some((item) => !props.options.some((v) => String(v.value) === item));
});

// 未匹配的值数组
const unmatchArray = computed(() => {
  const itemUnmatchArray: Array<string | number> = [];
  if (props.value !== '' && props.value !== null && props.value !== undefined) {
    values.value.forEach((item) => {
      if (!props.options.some((v) => String(v.value) === item)) {
        itemUnmatchArray.push(item);
      }
    });
  }
  return handleArray(itemUnmatchArray);
});

// 处理数组为字符串
const handleArray = (array: Array<string | number>) => {
  if (array.length === 0) return '';
  return array.reduce((pre, cur) => pre + ' ' + cur, '');
};
</script>

<style scoped>
.dict-tag-container {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

/* 普通文本样式 */
.dict-text {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--ion-color-dark, #333);
  background: var(--ion-color-light, #f5f5f5);
  padding: 4px 10px;
  border-radius: 16px;
}

.dict-icon {
  font-size: 14px;
  color: var(--ion-color-medium, #666);
}

/* Ionic Chip 样式 */
.dict-chip {
  margin: 0;
  min-height: 30px;
  --background: var(--ion-color-light, #f5f5f5);
  --color: var(--ion-color-dark, #333);
}

.dict-chip ion-label {
  font-size: 12px;
  font-weight: 500;
  margin: 0 8px;
}

.chip-icon {
  font-size: 14px;
  margin-left: 8px;
}

/* 主要类型 */
.chip-primary {
  --background: var(--ion-color-primary-tint, #e6f2ff);
  --color: var(--ion-color-primary, #1890ff);
}

.chip-primary .chip-icon {
  color: var(--ion-color-primary, #1890ff);
}

/* 成功类型 */
.chip-success {
  --background: var(--ion-color-success-tint, #e6f7e6);
  --color: var(--ion-color-success, #52c41a);
}

.chip-success .chip-icon {
  color: var(--ion-color-success, #52c41a);
}

/* 信息类型 */
.chip-info {
  --background: var(--ion-color-tertiary-tint, #e6f7ff);
  --color: var(--ion-color-tertiary, #13c2c2);
}

.chip-info .chip-icon {
  color: var(--ion-color-tertiary, #13c2c2);
}

/* 警告类型 */
.chip-warning {
  --background: var(--ion-color-warning-tint, #fff7e6);
  --color: var(--ion-color-warning, #fa8c16);
}

.chip-warning .chip-icon {
  color: var(--ion-color-warning, #fa8c16);
}

/* 危险类型 */
.chip-danger {
  --background: var(--ion-color-danger-tint, #fff1f0);
  --color: var(--ion-color-danger, #f5222d);
}

.chip-danger .chip-icon {
  color: var(--ion-color-danger, #f5222d);
}

/* 默认类型 */
.chip-default {
  --background: var(--ion-color-light, #f5f5f5);
  --color: var(--ion-color-medium, #666);
}

.chip-default .chip-icon {
  color: var(--ion-color-medium, #999);
}

/* 边框样式 */
.dict-chip[outline="true"].chip-primary {
  --background: transparent;
  --border-style: solid;
  --border-width: 1px;
  --border-color: var(--ion-color-primary, #1890ff);
  --color: var(--ion-color-primary, #1890ff);
}

.dict-chip[outline="true"].chip-success {
  --background: transparent;
  --border-style: solid;
  --border-width: 1px;
  --border-color: var(--ion-color-success, #52c41a);
  --color: var(--ion-color-success, #52c41a);
}

.dict-chip[outline="true"].chip-info {
  --background: transparent;
  --border-style: solid;
  --border-width: 1px;
  --border-color: var(--ion-color-tertiary, #13c2c2);
  --color: var(--ion-color-tertiary, #13c2c2);
}

.dict-chip[outline="true"].chip-warning {
  --background: transparent;
  --border-style: solid;
  --border-width: 1px;
  --border-color: var(--ion-color-warning, #fa8c16);
  --color: var(--ion-color-warning, #fa8c16);
}

.dict-chip[outline="true"].chip-danger {
  --background: transparent;
  --border-style: solid;
  --border-width: 1px;
  --border-color: var(--ion-color-danger, #f5222d);
  --color: var(--ion-color-danger, #f5222d);
}

/* 未匹配的值 */
.unmatch-value {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--ion-color-danger, #ff4d4f);
  background: var(--ion-color-danger-tint, #fff2f0);
  padding: 4px 10px;
  border-radius: 16px;
}

.unmatch-icon {
  font-size: 14px;
  color: var(--ion-color-danger, #ff4d4f);
}
</style>
