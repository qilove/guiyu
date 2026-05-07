<template>
  <div class="contacts-page">
    <!-- 顶部导航栏 -->
    <div class="page-header">
      <button class="back-btn" @click="goBack">
        <ArrowLeftIcon class="back-icon" />
      </button>
      <h1 class="page-title">联系人管理</h1>
      <button class="save-btn" @click="saveAndReturn">保存</button>
    </div>

    <!-- 操作栏 -->
    <div class="action-bar">
      <div class="selection-info">
        <label class="select-all">
          <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
          <span>全选</span>
        </label>
        <span class="selected-count">已选 {{ selectedIds.length }} 人</span>
      </div>
      <button class="add-contact-btn" @click="openAddDialog">
        <PlusIcon class="btn-icon" />
        <span>新建联系人</span>
      </button>
    </div>

    <!-- 联系人列表 -->
    <div class="contact-list">
      <div
        v-for="contact in contactList"
        :key="contact.id"
        class="contact-card"
        :class="{ selected: selectedIds.includes(contact.id) }"
      >
        <!-- 复选框 -->
        <div class="card-checkbox" @click.stop="toggleSelect(contact.id)">
          <div class="checkbox" :class="{ checked: selectedIds.includes(contact.id) }">
            <CheckIcon v-if="selectedIds.includes(contact.id)" class="check-icon" />
          </div>
        </div>

        <!-- 头像 -->
        <div class="card-avatar">
          <UserIcon class="avatar-icon" />
        </div>

        <!-- 联系人信息 -->
        <div class="card-info">
          <div class="info-name">{{ contact.name }}</div>
          <div class="info-detail">
            <MailIcon class="detail-icon" />
            <span>{{ contact.email || '未设置' }}</span>
          </div>
          <div class="info-detail">
            <PhoneIcon class="detail-icon" />
            <span>{{ contact.phone || '未设置' }}</span>
          </div>
          <div class="info-method">
            <span class="method-badge" :class="contact.sedMethod">
              {{ contact.sedMethod === 'email' ? '邮箱发送' : '短信发送' }}
            </span>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="card-actions">
          <button class="action-btn edit" @click.stop="openEditDialog(contact)">
            <EditIcon class="action-icon" />
          </button>
          <button class="action-btn delete" @click.stop="deleteContact(contact.id)">
            <Trash2Icon class="action-icon" />
          </button>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="contactList.length === 0" class="empty-state">
        <UsersIcon class="empty-icon" />
        <p>暂无联系人，点击"新建联系人"添加</p>
      </div>
    </div>

    <!-- 底部半屏弹窗（添加/编辑联系人） -->
    <ion-modal
      :is-open="showDialog"
      @didDismiss="closeDialog"
      :breakpoints="[0, 0.5, 0.9]"
      :initial-breakpoint="0.6"
      handle="true"
      handle-behavior="cycle"
      class="custom-modal"
    >
      <div class="modal-content">
        <!-- 表单标题 -->
        <div class="modal-header">
          <UserIcon class="header-icon" />
          <span>{{ isEditMode ? '编辑联系人' : '添加接收人' }}</span>
        </div>

        <!-- 表单 -->
        <IonForm
          ref="formRef"
          :model="formModel"
          :rules="formRules"
          @validate="onValidate"
          formClass="my-form"
        >
          <!-- 姓名 -->
          <IonFormItem label="姓名" prop="name" required>
            <div class="input-wrapper">
              <UserIcon class="input-icon" />
              <input v-model="formModel.name" placeholder="请输入姓名" />
            </div>
          </IonFormItem>

          <!-- 发送方式滑块 -->
          <IonFormItem label="发送方式" prop="sedMethod" required>
            <div class="segment-wrapper">
              <div class="segment-slider" :style="{ transform: formModel.sedMethod === 'email' ? 'translateX(0%)' : 'translateX(100%)' }"></div>

              <div
                class="segment-option"
                :class="{ active: formModel.sedMethod === 'email' }"
                @click="formModel.sedMethod = 'email'"
              >
                邮箱
              </div>

              <div
                class="segment-option"
                :class="{ active: formModel.sedMethod === 'sms' }"
                @click="formModel.sedMethod = 'sms'"
              >
                手机号
              </div>
            </div>
          </IonFormItem>

          <!-- 邮箱 -->
          <IonFormItem label="邮箱" prop="email" :required="formModel.sedMethod === 'email'">
            <div class="input-wrapper">
              <MailIcon class="input-icon" />
              <input v-model="formModel.email" placeholder="请输入邮箱" />
            </div>
          </IonFormItem>

          <!-- 手机号 -->
          <IonFormItem label="手机号" prop="phone" :required="formModel.sedMethod === 'sms'">
            <div class="input-wrapper">
              <PhoneIcon class="input-icon" />
              <input v-model="formModel.phone" placeholder="请输入手机号" />
            </div>
          </IonFormItem>

          <!-- 底部按钮 -->
          <div class="modal-footer">
            <ion-button fill="outline" style="width: 40vw;" @click="closeDialog">取消</ion-button>
            <ion-button type="button" style="width: 40vw;" @click="onSubmit">确定</ion-button>
          </div>
        </IonForm>
      </div>
    </ion-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { IonModal, IonButton } from '@ionic/vue'
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Plus,
  Users,
  Trash2,
  Check,
  UserPlus,
  ArrowLeft,
  Edit
} from 'lucide-vue-next'

// Icons
const UserIcon = User
const MailIcon = Mail
const PhoneIcon = Phone
const MessageSquareIcon = MessageSquare
const PlusIcon = Plus
const UsersIcon = Users
const Trash2Icon = Trash2
const CheckIcon = Check
const UserPlusIcon = UserPlus
const ArrowLeftIcon = ArrowLeft
const EditIcon = Edit

const router = useRouter()
const route = useRoute()

// 联系人列表数据
const contactList = ref([])

// 选中的联系人ID数组
const selectedIds = ref([])

// 弹窗相关
const showDialog = ref(false)
const isEditMode = ref(false)
const editingId = ref(null)
const formRef = ref(null)

// 表单 model
const formModel = ref({
  sedMethod: 'email',
  name: '',
  email: '',
  phone: ''
})

// 表单规则
const formRules = ref({
  name: [
    { required: true, message: '请输入姓名' },
    { min: 1, max: 20, message: '姓名长度 1-20 个字符' }
  ],
  email: [
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱地址' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号' }
  ]
})

// 全选状态
const selectAll = computed({
  get: () => contactList.value.length > 0 && selectedIds.value.length === contactList.value.length,
  set: (val) => {
    if (val) {
      selectedIds.value = contactList.value.map(c => c.id)
    } else {
      selectedIds.value = []
    }
  }
})

// 切换全选
const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = contactList.value.map(c => c.id)
  }
}

// 切换单个选中
const toggleSelect = (id) => {
  const index = selectedIds.value.indexOf(id)
  if (index > -1) {
    selectedIds.value.splice(index, 1)
  } else {
    selectedIds.value.push(id)
  }
}

// 打开添加弹窗
const openAddDialog = () => {
  isEditMode.value = false
  editingId.value = null
  resetForm()
  showDialog.value = true
}

// 打开编辑弹窗
const openEditDialog = (contact) => {
  isEditMode.value = true
  editingId.value = contact.id
  formModel.value = {
    name: contact.name,
    sedMethod: contact.sedMethod,
    email: contact.email || '',
    phone: contact.phone || ''
  }
  showDialog.value = true
}

// 关闭弹窗
const closeDialog = () => {
  showDialog.value = false
  resetForm()
}

// 重置表单
const resetForm = () => {
  formRef.value?.resetFields?.()
  formModel.value = {
    sedMethod: 'email',
    name: '',
    email: '',
    phone: ''
  }
}

// 表单验证回调
const onValidate = (isValid, errors) => {
  console.log('表单校验状态:', isValid, errors)
}

// 提交表单
const onSubmit = async () => {
  // 动态验证规则
  const rules = { ...formRules.value }

  if (formModel.value.sedMethod === 'email') {
    rules.email = [
      { required: true, message: '请输入邮箱' },
      { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱地址' }
    ]
    rules.phone = []
  } else {
    rules.phone = [
      { required: true, message: '请输入手机号' },
      { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号' }
    ]
    rules.email = []
  }

  formRules.value = rules

  const isValid = await formRef.value.validate()
  if (!isValid) return

  const { name, email, phone, sedMethod } = formModel.value

  if (isEditMode.value) {
    // 编辑联系人
    const index = contactList.value.findIndex(c => c.id === editingId.value)
    if (index !== -1) {
      contactList.value[index] = {
        ...contactList.value[index],
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        sedMethod
      }
    }
  } else {
    // 添加联系人
    const newContact = {
      id: Date.now(), // 使用时间戳作为临时ID
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      sedMethod
    }
    contactList.value.push(newContact)
  }

  closeDialog()
}

// 删除联系人
const deleteContact = (id) => {
  const index = contactList.value.findIndex(c => c.id === id)
  if (index !== -1) {
    contactList.value.splice(index, 1)
    // 从选中列表中移除
    const selectedIndex = selectedIds.value.indexOf(id)
    if (selectedIndex > -1) {
      selectedIds.value.splice(selectedIndex, 1)
    }
  }
}

// 返回上一页并传递选中的联系人ID数组
const saveAndReturn = () => {
  // 返回选中的联系人ID数组给上一页
  router.back()
}

// 返回上一页（不保存选择）
const goBack = () => {
  router.back()
}

// 初始化数据（从上一页传入的已选联系人ID）
onMounted(() => {
  // 从路由参数获取已有的联系人列表和已选中的ID
  if (route.query.existingContacts) {
    try {
      const existing = JSON.parse(route.query.existingContacts)
      contactList.value = existing
    } catch (e) {
      console.error('解析联系人数据失败', e)
    }
  }

  if (route.query.selectedIds) {
    try {
      const ids = JSON.parse(route.query.selectedIds)
      selectedIds.value = ids
    } catch (e) {
      console.error('解析选中ID失败', e)
    }
  }

  // 如果没有数据，添加示例数据
  if (contactList.value.length === 0) {
    contactList.value = [
      {
        id: 1,
        name: '张三',
        email: 'zhangsan@example.com',
        phone: '13800138001',
        sedMethod: 'email'
      },
      {
        id: 2,
        name: '李四',
        email: 'lisi@example.com',
        phone: '13800138002',
        sedMethod: 'sms'
      },
      {
        id: 3,
        name: '王五',
        email: 'wangwu@example.com',
        phone: '13800138003',
        sedMethod: 'email'
      }
    ]
  }
})

// 暴露方法给父组件
defineExpose({
  getSelectedIds: () => selectedIds.value,
  getSelectedContacts: () => contactList.value.filter(c => selectedIds.value.includes(c.id))
})
</script>

<style scoped>
.contacts-page {
  min-height: 100vh;
  background: #f5f7fb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

/* 顶部导航栏 */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: white;
  border-bottom: 1px solid #e9ecef;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-btn:hover {
  background: #f0f0f0;
}

.back-icon {
  width: 20px;
  height: 20px;
  color: #1f2937;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.save-btn {
  background: #4f46e5;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  cursor: pointer;
  transition: all 0.2s;
}

.save-btn:hover {
  background: #4338ca;
}

/* 操作栏 */
.action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: white;
  border-bottom: 1px solid #e9ecef;
}

.selection-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.select-all {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
}

.select-all input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.selected-count {
  font-size: 13px;
  color: #6b7280;
}

.add-contact-btn {
  background: #4f46e5;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.add-contact-btn:hover {
  background: #4338ca;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

/* 联系人列表 */
.contact-list {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-card {
  background: white;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  position: relative;
}

.contact-card.selected {
  border-color: #4f46e5;
  background: #f5f3ff;
}

/* 复选框 */
.card-checkbox {
  flex-shrink: 0;
  cursor: pointer;
}

.checkbox {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 2px solid #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.checkbox.checked {
  border-color: #4f46e5;
  background: #4f46e5;
}

.check-icon {
  width: 12px;
  height: 12px;
  color: white;
}

/* 头像 */
.card-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-icon {
  width: 24px;
  height: 24px;
  color: white;
}

/* 联系人信息 */
.card-info {
  flex: 1;
  min-width: 0;
}

.info-name {
  font-weight: 600;
  font-size: 16px;
  color: #1f2937;
  margin-bottom: 6px;
}

.info-detail {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}

.detail-icon {
  width: 12px;
  height: 12px;
}

.info-method {
  margin-top: 6px;
}

.method-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 500;
}

.method-badge.email {
  background: #e0e7ff;
  color: #4338ca;
}

.method-badge.sms {
  background: #d1fae5;
  color: #065f46;
}

/* 操作按钮 */
.card-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn.edit:hover {
  background: #e0e7ff;
}

.action-btn.delete:hover {
  background: #fee2e2;
}

.action-icon {
  width: 16px;
  height: 16px;
  color: #9ca3af;
}

.action-btn.edit:hover .action-icon {
  color: #4f46e5;
}

.action-btn.delete:hover .action-icon {
  color: #dc2626;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 48px 20px;
  background: white;
  border-radius: 16px;
}

.empty-icon {
  width: 48px;
  height: 48px;
  color: #d1d5db;
  margin-bottom: 12px;
}

.empty-state p {
  color: #9ca3af;
  font-size: 14px;
}

/* 弹窗样式 */
.custom-modal {
  --border-radius: 26px 26px 0 0;
  --height: 70%;
}

.modal-content {
  padding: 16px;
  max-height: 60vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e9ecef;
}

.header-icon {
  width: 20px;
  height: 20px;
  color: #4f46e5;
}

/* 表单样式 */
.input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 10px;
  background: white;
}

.input-wrapper input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 14px;
}

.input-icon {
  width: 16px;
  height: 16px;
  color: #9ca3af;
}

/* 滑块样式 */
.segment-wrapper {
  position: relative;
  display: flex;
  border: 1px solid #e5e7eb;
  border-radius: 15px;
  width: 100%;
  height: 40px;
  cursor: pointer;
  user-select: none;
  overflow: hidden;
  background: #f9fafb;
}

.segment-option {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  color: #6b7280;
  transition: color 0.3s;
  font-size: 14px;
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
  background-color: #4f46e5;
  border-radius: 15px;
  transition: transform 0.3s;
  z-index: 0;
}

.modal-footer {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e9ecef;
}
</style>
