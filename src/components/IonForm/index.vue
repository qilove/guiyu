<template>
  <form @submit.prevent="handleSubmit" :class="formClass">
    <slot />
  </form>
</template>

<script setup>
import { reactive, provide, nextTick } from 'vue';

const props = defineProps({
  model: { type: Object, required: true },
  rules: { type: Object, default: () => ({}) },
  labelWidth: { type: String, default: '100px' },
  formClass: { type: String, default: '' },
});

const emit = defineEmits(['submit', 'validate']);

// 存储错误信息
const errors = reactive({});
provide('formErrors', errors);
provide('formLabelWidth', props.labelWidth);

// 校验单个字段，支持异步 validator
function validateField(field, triggerType) {
  const fieldRules = props.rules[field];
  if (!fieldRules) return Promise.resolve(true);

  const value = props.model[field];

  let chain = Promise.resolve(true);

  for (const rule of fieldRules) {
    // 触发类型不匹配则跳过
    if (rule.trigger && triggerType && rule.trigger !== triggerType) continue;

    chain = chain.then(valid => {
      if (!valid) return false;

      // 必填验证
      if (rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
        errors[field] = rule.message || '此项为必填项';
        return false;
      }

      // 最小长度验证
      if (rule.min && value && value.length < rule.min) {
        errors[field] = rule.message || `最少 ${rule.min} 个字符`;
        return false;
      }

      // 最大长度验证
      if (rule.max && value && value.length > rule.max) {
        errors[field] = rule.message || `最多 ${rule.max} 个字符`;
        return false;
      }

      // 正则验证
      if (rule.pattern && value && !rule.pattern.test(value)) {
        errors[field] = rule.message || '格式不正确';
        return false;
      }

      // 自定义 validator 支持 Promise
      if (rule.validator && typeof rule.validator === 'function') {
        const result = rule.validator(value, props.model);
        if (result instanceof Promise) {
          return result.then(res => {
            if (res !== true) errors[field] = res || '验证失败';
            else delete errors[field];
            return res === true;
          });
        } else {
          if (result !== true) {
            errors[field] = result || '验证失败';
            return false;
          }
        }
      }

      // 验证通过，清除错误
      delete errors[field];
      return true;
    });
  }

  return chain;
}

// 校验整个表单
function validate(callback) {
  const promises = Object.keys(props.rules).map(field => validateField(field));
  return Promise.all(promises).then(results => {
    const isValid = results.every(r => r === true);
    emit('validate', isValid, { ...errors });
    if (callback) callback(isValid, { ...errors });
    return isValid;
  });
}

// 重置表单
function resetFields(fields) {
  const keys = fields || Object.keys(props.model);
  keys.forEach(key => {
    const value = props.model[key];
    if (typeof value === 'string') props.model[key] = '';
    else if (typeof value === 'number') props.model[key] = 0;
    else if (Array.isArray(value)) props.model[key] = [];
    else if (typeof value === 'boolean') props.model[key] = false;
    else if (value && typeof value === 'object') props.model[key] = null;
  });

  keys.forEach(key => delete errors[key]);
  emit('validate', true, {});
}

// 手动设置错误
function setError(field, message) {
  errors[field] = message;
}

// 清除错误
function clearError(field) {
  delete errors[field];
}

// 提交
function handleSubmit() {
  validate().then(isValid => {
    if (isValid) emit('submit', { ...props.model });
  });
}

// 暴露方法
defineExpose({
  validate,
  validateField,
  resetFields,
  setError,
  clearError,
  errors,
});
</script>

<style scoped>
form {
  width: 100%;
}
</style>
