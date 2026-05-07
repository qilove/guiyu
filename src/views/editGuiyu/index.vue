<template>
  <ion-page>
    <!-- 顶部导航 - 毛玻璃效果 -->
    <ion-header class="ion-no-border">
      <ion-toolbar class="glass-toolbar">
        <ion-buttons slot="start">
          <ion-back-button
            class="back-button"
            @click="handleBack"
          ></ion-back-button>
        </ion-buttons>
        <ion-title class="page-title">{{
          isEditMode ? "编辑归语" : "新建归语"
        }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- 内容区域 -->
    <ion-content class="edit-content" :fullscreen="true">
      <div class="edit-wrapper">
        <IonForm
          ref="formRef"
          :model="form"
          :rules="rules"
          @submit="onSubmit"
          @validate="onValidate"
          class="edit-form"
          label-width="100px"
        >
          <!-- 留言标题 -->
          <IonFormItem label="留言标题" prop="title" required layout="vertical">
            <ion-input
              v-model="form.title"
              placeholder="请输入归语的标题"
              class="custom-input"
            />
          </IonFormItem>

          <!-- 留言内容 -->
          <IonFormItem
            label="留言内容"
            prop="description"
            required
            layout="vertical"
          >
            <ion-textarea
              v-model="form.description"
              :rows="6"
              auto-grow
              :maxlength="1000"
              placeholder="请输入归语的内容..."
              class="custom-textarea"
            />
            <div class="content-hint">
              对家人的嘱托、未完成的心愿、想对亲友说的话。
            </div>
          </IonFormItem>

          <!-- 发送方式  countdown/sign/date/ 触发方式 -->
          <IonFormItem
            label="发送方式"
            prop="typeCode"
            required
            layout="vertical"
          >
            <ion-segment
              v-model="form.typeCode"
              class="trigger-segment premium-segment"
            >
              <ion-segment-button value="sign">连续未登录</ion-segment-button>
              <ion-segment-button value="date">指定日期</ion-segment-button>
              <ion-segment-button value="countdown">倒计时</ion-segment-button>
            </ion-segment>

            <!-- 连续未登录 -->
            <div
              v-if="form.typeCode == 'sign'"
              class="trigger-options premium-trigger"
            >
              <div class="trigger-item">
                <div class="trigger-header">
                  <div class="trigger-left">
                    <div class="premium-radio selected"></div>
                    <span class="trigger-title">连续未登录触发</span>
                  </div>
                  <span class="trigger-value">{{ form.triggerDays }}天</span>
                </div>
                <div class="trigger-desc">当您连续多少天未登录App时触发</div>
                <ion-range
                  v-model="form.triggerDays"
                  :min="1"
                  :max="90"
                  :step="1"
                  :pin="true"
                  class="premium-range"
                />
                <div class="selected-value premium-value">
                  {{ form.triggerDays }}天
                </div>
              </div>
            </div>

            <!-- 指定日期 -->
            <div
              v-if="form.typeCode === 'date'"
              class="trigger-options premium-trigger"
            >
              <div class="trigger-item">
                <div class="trigger-header">
                  <div class="trigger-left">
                    <div class="premium-radio selected"></div>
                    <span class="trigger-title">指定日期</span>
                  </div>
                  <span class="trigger-value">{{
                    formattedTriggerTime || "选择日期"
                  }}</span>
                </div>
                <div class="trigger-desc">在指定的日期自动触发</div>
                <ion-datetime
                  v-model="form.triggerTime"
                  presentation="date"
                  :format="'YY-MM-DD'"
                  class="premium-datetime"
                />
              </div>
            </div>

            <!-- 倒计时 -->
            <div
              v-if="form.typeCode === 'countdown'"
              class="trigger-options premium-trigger"
            >
              <div class="trigger-item">
                <div class="trigger-header">
                  <div class="trigger-left">
                    <div class="premium-radio selected"></div>
                    <span class="trigger-title">倒计时</span>
                  </div>
                  <span class="trigger-value">{{ form.triggerDays }}天</span>
                </div>
                <div class="trigger-desc">从现在开始多少天后触发</div>
                <ion-range
                  v-model="form.triggerDays"
                  :min="1"
                  :max="365"
                  :step="1"
                  :pin="true"
                  class="premium-range"
                />
                <div class="selected-value premium-value">
                  {{ form.triggerDays }}天后
                </div>
              </div>
            </div>
          </IonFormItem>

          <!-- 接收人 -->
          <IonFormItem label="接收人" prop="receiverList" layout="vertical">
            <div v-if="form.receiverList.length === 0" class="empty-receiver">
              <div class="empty-icon">
                <UserIcon class="empty-user-icon" />
              </div>
              <div class="empty-text">暂无接收人</div>
              <div class="empty-hint">点击下方按钮添加接收人</div>
            </div>
            <ReceiverCard
              v-else
              v-model="form.receiverList"
              :max-count="5"
              @remove="handleRemove"
              @update="handleChange"
            />
          </IonFormItem>

          <!-- 添加按钮 -->
          <div class="add-receiver-section premium-add">
            <div
              type="button"
              class="add-btn premium-add-btn"
              @click="openContactModal"
            >
              <span>+ 添加接收人</span>
            </div>
            <div>
              <span class="receiver-count">最多可添加3个联系人</span>
            </div>
          </div>

          <!-- 底部按钮 -->
          <div class="form-actions premium-actions">
            <ion-button
              type="submit"
              class="form-btn premium-submit"
              @click="handleSubmit"
            >
              <span v-if="!isEditMode">提交归语</span>
              <span v-if="isEditMode">保存修改</span>
            </ion-button>
            <ion-button
              v-if="!isEditMode"
              type="button"
              fill="outline"
              class="form-btn premium-reset"
              @click="resetForm"
            >
              重置
            </ion-button>
          </div>
        </IonForm>
      </div>
    </ion-content>

    <!-- 联系人选择弹窗 -->
    <ion-modal
      :is-open="showContactModal"
      @didDismiss="closeContactModal"
      :breakpoints="[0, 0.5, 0.9]"
      :initial-breakpoint="1"
      handle="true"
      class="contact-modal-style"
    >
      <div class="contact-modal-container">
        <div class="contact-modal-header">
          <h2>选择接收人</h2>
          <ion-button fill="clear" @click="closeContactModal">关闭</ion-button>
        </div>

        <div class="contact-modal-actions">
          <label class="select-all-checkbox">
            <input type="checkbox" v-model="selectAll" />
            <span>全选</span>
          </label>
          <ion-button
            size="small"
            class="new-contact-btn"
            @click="openAddContactForm"
          >
            <span>+ 新建联系人</span>
          </ion-button>
        </div>

        <div class="contact-modal-list">
          <div
            v-for="contact in contactList"
            :key="contact.id"
            class="contact-select-item"
            :class="{ selected: tempSelectedIds.includes(contact.id) }"
            @click="toggleContactSelect(contact.id)"
          >
            <div class="contact-checkbox">
              <div
                class="checkbox premium-checkbox"
                :class="{ checked: tempSelectedIds.includes(contact.id) }"
              >
                <CheckIcon
                  v-if="tempSelectedIds.includes(contact.id)"
                  class="check-icon"
                />
              </div>
            </div>
            <div class="contact-avatar premium-avatar">
              <UserIcon class="avatar-icon" />
            </div>
            <div class="contact-info">
              <div class="contact-name">{{ contact.name }}</div>
              <div class="contact-detail">
                {{ contact.email || contact.phone || "未设置" }}
              </div>
              <div class="contact-method">
                <span class="method-tag" :class="contact.sedMethod">
                  {{ contact.sedMethod === "email" ? "邮箱发送" : "短信发送" }}
                </span>
              </div>
            </div>
          </div>

          <div v-if="contactList.length === 0" class="contact-empty">
            <p>暂无联系人，点击"新建联系人"添加</p>
          </div>
        </div>

        <div class="contact-modal-footer">
          <ion-button
            expand="block"
            class="confirm-btn"
            @click="confirmContactSelection"
          >
            确定 (已选 {{ tempSelectedIds.length }} 人)
          </ion-button>
        </div>
      </div>
    </ion-modal>

    <!-- 新建联系人弹窗 -->
    <ion-modal
      :is-open="showAddContactForm"
      @didDismiss="closeAddContactForm"
      :breakpoints="[0, 0.6]"
      :initial-breakpoint="0.6"
      handle="true"
    >
      <div class="add-contact-container">
        <div class="add-contact-header">
          <h3>新建联系人</h3>
          <ion-button fill="clear" @click="closeAddContactForm"
            >取消</ion-button
          >
        </div>

        <div class="add-contact-form">
          <div class="form-field">
            <label>姓名 <span class="required">*</span></label>
            <input v-model="newContact.name" placeholder="请输入姓名" />
          </div>

          <div class="form-field">
            <label>发送方式</label>
            <div class="segment-wrapper premium-segment-switch">
              <div
                class="segment-slider"
                :style="{
                  transform:
                    newContact.sedMethod === 'email'
                      ? 'translateX(0%)'
                      : 'translateX(100%)',
                }"
              ></div>
              <div
                class="segment-option"
                :class="{ active: newContact.sedMethod === 'email' }"
                @click="newContact.sedMethod = 'email'"
              >
                邮箱
              </div>
              <div
                class="segment-option"
                :class="{ active: newContact.sedMethod === 'sms' }"
                @click="newContact.sedMethod = 'sms'"
              >
                手机号
              </div>
            </div>
          </div>

          <div class="form-field" v-if="newContact.sedMethod === 'email'">
            <label>邮箱 <span class="required">*</span></label>
            <input v-model="newContact.email" placeholder="请输入邮箱" />
          </div>

          <div class="form-field" v-if="newContact.sedMethod === 'sms'">
            <label>手机号 <span class="required">*</span></label>
            <input v-model="newContact.phone" placeholder="请输入手机号" />
          </div>

          <ion-button
            expand="block"
            class="save-contact-btn"
            @click="saveNewContact"
            >保存联系人</ion-button
          >
        </div>
      </div>
    </ion-modal>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonInput,
  IonTextarea,
  IonButton,
  IonRange,
  IonDatetime,
  IonSegment,
  IonSegmentButton,
  IonModal,
} from "@ionic/vue";
import { User, Check, Plus } from "lucide-vue-next";

import IonForm from "@/components/IonForm/index.vue";
import IonFormItem from "@/components/IonFormItem/index.vue";
import ReceiverCard from "@/components/ReceiverCard/index.vue";
import { getYzEvent, addYzEvent, updateYzEvent } from "@/api/yzEvent";
import {
  addReceiverContact,
  getReceiverContact,
  listReceiverContact,
} from "@/api/receiverContact";
import { code } from "ionicons/icons";
// 添加计算属性
const formattedTriggerTime = computed(() => {
  if (!form.value.triggerTime) return "";
  const date = new Date(form.value.triggerTime);
  const year = date.getFullYear().toString();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
});
// Icons
const UserIcon = User;
const CheckIcon = Check;
const PlusIcon = Plus;

const route = useRoute();
const router = useRouter();

const isEditMode = ref(false);
const editId = ref<string | null>(null);
const formRef = ref(null);
const isNavigating = ref(false);
const today = new Date().toISOString();

// 使用 ref 替代 reactive
const form = ref({
  id: "",
  title: "",
  description: "",
  typeCode: "sign", // 触发方式
  triggerDays: 30,
  triggerTime: "",
  selectedDate: "",
  receiverList: [] as any[],
  receiverIds: "",
});
const rules = {
  title: [
    { required: true, message: "请输入标题", trigger: "blur" },
    { min: 1, max: 50, message: "标题长度在 1 到 50 个字符", trigger: "blur" },
  ],
  description: [
    { required: true, message: "请输入内容", trigger: "blur" },
    { max: 1000, message: "最多1000字", trigger: "blur" },
  ],
  receiverList: [
    { required: true, message: "至少选择一个联系人", trigger: "blur" },
  ],

  typeCode: [{ required: true, message: "请选择触发方式" }],
};

// 联系人管理
const showContactModal = ref(false);
const showAddContactForm = ref(false);
const contactList = ref<any[]>([]);
const tempSelectedIds = ref<number[]>([]);

const newContact = ref({
  name: "",
  email: "",
  phone: "",
  sedMethod: "",
  extra: "",
  status: "",
});

// selectAll computed
const selectAll = computed({
  get: () =>
    contactList.value.length > 0 &&
    tempSelectedIds.value.length === contactList.value.length,
  set: (val: boolean) => {
    tempSelectedIds.value = val ? contactList.value.map((c) => c.id) : [];
    form.value.receiverList = val ? [...contactList.value] : [];
  },
});

const openContactModal = () => {
  tempSelectedIds.value = form.value.receiverList.map((r) => r.id);
  showContactModal.value = true;
};

const closeContactModal = () => {
  showContactModal.value = false;
};
// toggleContactSelect 函数
const toggleContactSelect = (id: number) => {
  const isSelected = tempSelectedIds.value.includes(id);

  if (isSelected) {
    tempSelectedIds.value = tempSelectedIds.value.filter((i) => i !== id);
    form.value.receiverList = form.value.receiverList.filter(
      (r) => r.id !== id,
    );
  } else {
    tempSelectedIds.value.push(id);
    const selectedContact = contactList.value.find((c) => c.id === id);
    if (selectedContact) {
      form.value.receiverList.push(selectedContact);
    }
  }
};
const confirmContactSelection = () => {
  form.value.receiverList = contactList.value.filter((c) =>
    tempSelectedIds.value.includes(c.id),
  );
  showContactModal.value = false;
};

const openAddContactForm = () => {
  showAddContactForm.value = true;
};

const closeAddContactForm = () => {
  showAddContactForm.value = false;
  // @ts-ignore
  newContact.value = { name: "", email: "", phone: "", sedMethod: "email" };
};

const saveNewContact = () => {
  if (!newContact.value.name) {
    alert("请填写姓名");
    return;
  }
  if (newContact.value.sedMethod === "email" && !newContact.value.email) {
    alert("请填写邮箱");
    return;
  }
  if (newContact.value.sedMethod === "sms" && !newContact.value.phone) {
    alert("请填写手机号");
    return;
  }
  // @ts-ignore
  addReceiverContact(newContact.value).then((res) => {
    listReceiverContact().then((res) => {
      console.log(res);
      const { code, msg, rows, total } = res;
      if (code == 200) {
        contactList.value = rows;
      }
    });
    console.log(res);
  });
  closeAddContactForm();
};

const getRouteData = async () => {
  const id = route.query.id as string;
  if (id) {
    isEditMode.value = true;
    editId.value = id;
    getYzEvent(id).then((res) => {
      console.log("wwww:", res);
      if (res.code == 200) {
        // @ts-ignore
        form.value = res.data;
      }
    });
  }
};

const handleSubmit = () => {
  if (formRef.value) {
    // @ts-ignore
    formRef.value.submit();
  }
};

const onSubmit = (data: any) => {
  // 提取接收人的 ID 并用逗号拼接成字符串
  const receiverIds = form.value.receiverList
    .map((item: any) => item.id)
    .join(",");

  if (form.value.id) {
    // 修改

    updateYzEvent(form.value)
      .then((res) => {
        console.log("修改成功:", res);
        // 成功后返回上一页
        router.back();
      })
      .catch((err) => {
        console.error("修改失败:", err);
      });
  } else {
    // 新增
    form.value.receiverIds = receiverIds;
    addYzEvent(form.value)
      .then((res) => {
        console.log("新增成功:", res);
        // 成功后返回上一页
        router.back();
      })
      .catch((err) => {
        console.error("新增失败:", err);
      });
  }
};

const onValidate = (valid: boolean, errors: any) => {
  if (isNavigating.value) return;
  console.log("表单验证结果:", valid, errors);
};

const resetForm = () => {
  form.value.id = "";
  form.value.title = "";
  form.value.description = "";
  form.value.typeCode = "sign";
  form.value.triggerDays = 30;
  form.value.triggerTime = "";
  form.value.selectedDate = "";
  form.value.receiverList = [];
  form.value.receiverIds = "";
};

const handleBack = () => {
  router.back();
};

const handleRemove = (e: any) => {
  console.log("删除联系人:", e);
  // 根据 id 移除对应的联系人
  const index = form.value.receiverList.findIndex(
    (item: any) => item.id === e.id,
  );
  if (index > -1) {
    form.value.receiverList.splice(index, 1);
  }
};
const handleChange = (e: any) => {
  console.log("联系人变更:", e);
};

onMounted(() => {
  getRouteData();
  listReceiverContact().then((res) => {
    console.log(res);
    const { code, msg, rows, total } = res;
    if (code == 200) {
      contactList.value = rows;
    }
  });
});
</script>

<style scoped>
/* ========== 页面基础样式 ========== */
.edit-content {
  --background: linear-gradient(180deg, #f5f7fa 0%, #eef2f6 100%);
}

.edit-wrapper {
  padding: 20px 16px 40px;
}

/* ========== 顶部导航栏 - 毛玻璃效果 ========== */
.glass-toolbar {
  --background: rgba(255, 255, 255, 0.96);
  --border-style: none;
  backdrop-filter: blur(20px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.03);
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.3px;
}

.back-button {
  --color: #666;
  --color-hover: #333;
}

.save-button {
  --color: #667eea;
  --color-hover: #5a67d8;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.2px;
}

/* ========== 表单卡片样式 ========== */
.edit-form {
  width: 100%;
}

.edit-form :deep(.ion-form-item) {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  margin-bottom: 16px;
  padding: 20px 12px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow:
    0 4px 20px rgba(0, 0, 0, 0.02),
    0 1px 2px rgba(0, 0, 0, 0.03);
  transition: all 0.3s ease;
}

.edit-form :deep(.ion-form-item:hover) {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
  border-color: rgba(102, 126, 234, 0.2);
}

.edit-form :deep(.ion-form-item-label) {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
  display: block;
  color: #1a1a2e;
  letter-spacing: -0.2px;
}

.edit-form :deep(.ion-form-item-label .required-star) {
  color: #ff6b6b;
  margin-left: 4px;
}

/* 输入框样式 */
.custom-input {
  --background: #f8f9fc;
  --border-radius: 16px;
  --padding-start: 12px;
  --padding-end: 12px;
  --padding-top: 14px;
  --padding-bottom: 14px;
  --font-size: 15px;
  --color: #1a1a2e;
  --placeholder-color: #aaa;
  --placeholder-opacity: 0.7;
  --highlight-color-focused: #667eea;
  width: 100%;
  transition: all 0.2s ease;
}

.custom-input:focus-within {
  --background: #ffffff;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.custom-textarea {
  --background: #f8f9fc;
  --border-radius: 16px;
  --padding-start: 12px;
  --padding-end: 12px;
  --padding-top: 14px;
  --padding-bottom: 14px;
  --font-size: 15px;
  --color: #1a1a2e;
  width: 100%;
  transition: all 0.2s ease;
}

.custom-textarea:focus-within {
  --background: #ffffff;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.word-count {
  text-align: right;
  font-size: 12px;
  color: #aaa;
  margin-bottom: 8px;
  letter-spacing: -0.2px;
}

.content-hint {
  font-size: 12px;
  color: #aaa;
  margin-top: 10px;
  letter-spacing: -0.2px;
}

/* ========== 触发方式 - 高级样式 ========== */
.premium-segment {
  --background: #f0f2f5;
  --indicator-background: #667eea;
  --indicator-box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  border-radius: 16px;
  padding: 4px;
  overflow: hidden;
}

.premium-segment::part(container) {
  border-radius: 16px !important;
}

.premium-segment::part(button) {
  border-radius: 12px;
  font-weight: 500;
  font-size: 13px;
  letter-spacing: -0.2px;
}

.premium-segment::part(indicator) {
  border-radius: 12px !important;
}

.premium-segment::part(button-checked) {
  color: #ffffff;
}

.premium-trigger {
  margin-top: 16px;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fc 0%, #f0f2f5 100%);
  border-radius: 20px;
  border: 1px solid rgba(102, 126, 234, 0.1);
}

.trigger-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.trigger-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.premium-radio {
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background: white;
  border: 2px solid #ddd;
  transition: all 0.2s ease;
}

.premium-radio.selected {
  border-color: #667eea;
  background: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
  position: relative;
}

.premium-radio.selected::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 4px;
}

.trigger-title {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a2e;
}

.trigger-value {
  font-size: 14px;
  font-weight: 600;
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
  padding: 4px 12px;
  border-radius: 20px;
}

.trigger-desc {
  font-size: 12px;
  color: #888;
  margin: 8px 0 16px;
  letter-spacing: -0.2px;
}

/* Range 滑块高级样式 */
.premium-range {
  --bar-background: #e0e4e8;
  --bar-background-active: #667eea;
  --knob-background: #ffffff;
  --knob-box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  --pin-background: #667eea;
  --pin-color: #ffffff;
  padding: 12px 0;
}

.premium-value {
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #667eea;
  margin-top: 8px;
}

/* 日期选择器 */
.premium-datetime {
  --background: #ffffff;
  --border-radius: 16px;
  --padding-start: 12px;
  --padding-end: 12px;
  --padding-top: 12px;
  --padding-bottom: 12px;
  margin-top: 12px;
  border-radius: 16px;
  background: white;
}

/* ========== 接收人区域 ========== */
.premium-add {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  padding: 0 20px;
}

.premium-add-btn {
  --border-radius: 100px;
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --background-hover: linear-gradient(135deg, #5a67d8 0%, #6a3f8f 100%);
  --box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  --padding-start: 20px;
  --padding-end: 20px;
  --padding-top: 10px;
  --padding-bottom: 10px;
  margin: 0;
  font-weight: 500;
  letter-spacing: -0.2px;
}

.receiver-count {
  font-size: 12px;
  color: #aaa;
  letter-spacing: -0.2px;
}

/* ========== 底部按钮 ========== */
.premium-actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 20px;
}

.premium-submit {
  width: 90%;
  --border-radius: 100px;
  --background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  --background-hover: linear-gradient(135deg, #2a2a3e 0%, #26314e 100%);
  --box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  min-width: 220px;
  height: 48px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.premium-reset {
  --border-radius: 100px;
  --border-color: #ddd;
  --color: #888;
  min-width: 140px;
  height: 48px;
  font-weight: 500;
  letter-spacing: 0.3px;
}

/* ========== 联系人弹窗样式 - 紧凑优化版 ========== */
.contact-modal-style {
  --border-radius: 28px 28px 0 0;
}

.contact-modal-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f8f9fc;
  padding: 0;
}

/* 头部紧凑 */
.contact-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px 8px;
  background: transparent;
}
.contact-modal-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* 按钮栏紧凑 */
.contact-modal-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.select-all-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.new-contact-btn {
  --border-radius: 100px;
  --background: #f0f2f5;
  --color: #667eea;
  font-weight: 500;
}

/* 列表区域紧凑 */
.contact-modal-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 12px;
}

/* 列表项更紧凑 */
.contact-select-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: white;
  border-radius: 16px;
  margin-bottom: 6px;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 1px solid transparent;
}

.contact-select-item.selected {
  background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%);
  border-color: #667eea;
  transform: scale(0.98);
}

.premium-checkbox {
  width: 22px;
  height: 22px;
  border-radius: 8px;
  border: 2px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.premium-checkbox.checked {
  background: #667eea;
  border-color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.check-icon {
  width: 12px;
  height: 12px;
  color: white;
}

.premium-avatar {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.avatar-icon {
  width: 26px;
  height: 26px;
  color: white;
}

.contact-info {
  flex: 1;
}

.contact-name {
  font-weight: 700;
  font-size: 16px;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.contact-detail {
  font-size: 12px;
  color: #888;
  margin-bottom: 6px;
}

.method-tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: -0.2px;
}

.method-tag.email {
  background: #e0e7ff;
  color: #4338ca;
}

.method-tag.sms {
  background: #d1fae5;
  color: #065f46;
}

.contact-empty {
  text-align: center;
  padding: 40px 20px;
  color: #aaa;
}

/* 底部按钮紧凑 */
.contact-modal-footer {
  padding: 10px 16px 20px;
  background: white;
  border-top: 1px solid #f0f0f0;
}
.confirm-btn {
  --border-radius: 100px;
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --box-shadow: 0 4px 14px rgba(102, 126, 234, 0.4);
  height: 44px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* ========== 新建联系人弹窗 ========== */
.add-contact-container {
  padding: 24px;
  background: white;
  border-radius: 28px 28px 0 0;
}

.add-contact-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.add-contact-header h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #1a1a2e;
}

.add-contact-form .form-field {
  margin-bottom: 20px;
}

.add-contact-form .form-field label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.add-contact-form .form-field input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #e8ecf0;
  border-radius: 16px;
  font-size: 15px;
  transition: all 0.2s ease;
  background: #f8f9fc;
}

.add-contact-form .form-field input:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.required {
  color: #ff6b6b;
}

.premium-segment-switch {
  position: relative;
  display: flex;
  border: 1.5px solid #e8ecf0;
  border-radius: 100px;
  height: 48px;
  cursor: pointer;
  overflow: hidden;
  background: #f8f9fc;
}

.segment-option {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  color: #888;
  transition: color 0.3s;
  font-size: 14px;
  font-weight: 500;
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 100px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
}

.save-contact-btn {
  --border-radius: 100px;
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  margin-top: 12px;
  height: 48px;
  font-weight: 600;
}

/* 空状态样式 */
.empty-receiver {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f8f9fc 0%, #f0f2f5 100%);
  border-radius: 20px;
  border: 1px dashed rgba(102, 126, 234, 0.3);
}

.empty-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.empty-user-icon {
  width: 28px;
  height: 28px;
  color: #667eea;
}

.empty-text {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 6px;
}

.empty-hint {
  font-size: 12px;
  color: #aaa;
  letter-spacing: -0.2px;
}
</style>
