<template>
  <div class="receiver-wrapper">
    <!-- 卡片列表 -->
    <div class="receiver-list">
      <div
        v-for="(item, index) in modelValue"
        :key="index"
        class="receiver-card"
      >
        <!-- 头部 -->
        <div class="receiver-header">
          <div class="receiver-avatar">
            <UserIcon class="avatar-icon" />
          </div>

          <div class="receiver-contact">
            <div class="contact-name">
              {{ item.name }}<span v-if="item.id == -1">示例数据</span>
            </div>

            <div class="contact-row">
              <MailIcon class="contact-icon" />
              <span>{{ item.email }}</span>
            </div>

            <div class="contact-row">
              <PhoneIcon class="contact-icon" />
              <span>{{ item.phone }}</span>
            </div>
            <div class="contact-row" v-if="item.id && item.id > 0">
              <UserIcon class="contact-icon" />
              <span>{{ item.id }}</span>
            </div>
          </div>
        </div>

        <!-- 发送方式 + 删除按钮 同一行 -->
        <div class="bottom-row">
          <div class="send-methods">
            <label class="method-label">发送方式:</label>
            <div class="method-options">
              <label class="method-checkbox">
                <input
                  type="checkbox"
                  :checked="item.sendMethod === 'email'"
                  @change="updateMethods(item)"
                />
                <MailIcon class="checkbox-icon" />
                <span>邮箱</span>
              </label>
              <label class="method-checkbox">
                <input
                  type="checkbox"
                  :checked="item.sendMethod === 'sms'"
                  @change="updateMethods(item)"
                />
                <MessageSquareIcon class="checkbox-icon" />
                <span>短信</span>
              </label>
            </div>
          </div>

          <!-- 删除按钮 -->
          <button
            v-if="props.modelValue.length"
            class="remove-btn"
            @click="removeReceiver(item)"
          >
            <Trash2Icon class="remove-icon" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Plus,
  Users,
  Trash2,
} from "lucide-vue-next";
const UserIcon = User;
const MailIcon = Mail;
const PhoneIcon = Phone;
const MessageSquareIcon = MessageSquare;
const Trash2Icon = Trash2;

import { useRouter } from "vue-router";
const router = useRouter();
const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  maxCount: { type: Number, default: 3 },
});
const emit = defineEmits(["update:modelValue", "add", "remove", "update"]);

// 删除接收人
const removeReceiver = (item) => {
  emit("remove", item);
};

// 修改发送方式
const updateMethods = (item) => {
  emit("update", item);
};
</script>

<style scoped>
.receiver-card {
  background-color: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 24px;
  max-width: 520px;
  font-family:
    system-ui,
    -apple-system,
    "Segoe UI",
    Roboto,
    Helvetica,
    Arial,
    sans-serif;
  border: 1px solid #e9ecef;
}

/* 头部接收人样式 */
.receiver-header {
  display: flex;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 20px;
}

.receiver-avatar {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-icon {
  width: 28px;
  height: 28px;
  color: white;
}

.receiver-contact {
  flex: 1;
}

.contact-name {
  font-weight: 600;
  font-size: 18px;
  color: #1e2a3a;
  margin-bottom: 8px;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6c757d;
  margin-bottom: 6px;
}

.contact-icon {
  width: 14px;
  height: 14px;
  color: #9ca3af;
}

/* ========== 关键：底部一行（发送方式 + 删除） ========== */
.bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between; /* 恢复两端对齐，不重叠 */
  gap: 20px;
}

/* 发送方式 */
.send-methods {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8f9fa;
  padding: 10px 12px; /* 减小内边距 */
  border-radius: 12px;
  flex-wrap: nowrap;
  max-width: 82%; /* 限制宽度，不挤按钮 */
}

.method-label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  white-space: nowrap;
}

.method-options {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: nowrap;
  /* 选项区域可以收缩，防止溢出 */
  flex: 1;
  min-width: 0;
}

.method-checkbox {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #1f2937;
  white-space: nowrap;
}

.method-checkbox input {
  width: 16px;
  height: 16px;
  margin: 0;
  flex-shrink: 0;
}

.checkbox-icon {
  width: 16px;
  height: 16px;
  color: #6c757d;
  flex-shrink: 0;
}

/* 删除按钮 */
.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 调整左边距，让按钮和发送方式之间有一点距离 */
  margin-left: 12px;
  /* 禁止按钮收缩 */
  flex-shrink: 0;
}

.remove-btn:hover {
  background-color: #fee2e2;
}

.remove-icon {
  width: 16px;
  height: 16px;
  color: #9ca3af;
  transition: color 0.2s;
}

.remove-btn:hover .remove-icon {
  color: #dc2626;
}

/* 以下是你原来的样式，不动 */
.add-receiver-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.add-btn {
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 40px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #4f46e5;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.add-btn:hover:not(:disabled) {
  background-color: #f5f3ff;
  border-color: #4f46e5;
  transform: translateY(-1px);
}

.add-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: #f3f4f6;
  color: #9ca3af;
}

.btn-icon {
  width: 18px;
  height: 18px;
}

.receiver-count {
  font-size: 12px;
  color: #6c757d;
  background: #f8f9fa;
  padding: 6px 12px;
  border-radius: 30px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.count-icon {
  width: 14px;
  height: 14px;
}

.modal-content {
  padding: 16px;
}

.drag-bar {
  width: 40px;
  height: 4px;
  background: #d1d5db;
  border-radius: 2px;
  margin: 0 auto 12px;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}

.header-icon {
  width: 18px;
  height: 18px;
  color: #4f46e5;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 10px;
}

.input-wrapper input {
  border: none;
  outline: none;
  flex: 1;
}

.modal-footer {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.custom-modal {
  --border-radius: 26px 26px 0 0;
  --height: 70%;
}

.modal-content {
  padding: 16px;
  max-height: 60vh;
  overflow-y: auto;
}

.segment-wrapper {
  position: relative;
  display: flex;
  border: 1px solid #ccc;
  border-radius: 15px;
  width: 300px;
  height: 36px;
  cursor: pointer;
  user-select: none;
  overflow: hidden;
}

.segment-option {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  color: #333;
  transition: color 0.3s;
}

.segment-option.active {
  color: #fff;
}

.segment-slider {
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background-color: #409eff;
  border-radius: 15px;
  transition: transform 0.3s;
  z-index: 0;
}
</style>
