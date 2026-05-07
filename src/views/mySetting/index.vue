<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/" color="dark" />
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="settings-content" fullscreen>
      <!-- 1. 会员状态 (白色卡片) -->
      <div class="top-section">
        <ion-item lines="none" class="membership-item">
          <div slot="start" class="membership-left">
            <ion-icon :icon="diamond" class="membership-icon"></ion-icon>
            <div class="membership-text">
              会员：
              <span class="member-status-text">
                <dictTag :options="member_status" :value="2" />
              </span>
              <!--              <span v-if="isValidMember && remainingDays > 0 && subscriptionType !== 4" class="remaining-days">-->
              <!--                (剩余{{ remainingDays }}天)-->
              <!--              </span>-->
              <!--              <span v-if="subscriptionType === 4" class="remaining-days">-->
              <!--                (永久有效)-->
              <!--              </span>-->
            </div>
          </div>
          <ion-button
            fill="solid"
            slot="end"
            class="subscribe-btn"
            @click="goToPricing"
          >
            {{ isValidMember ? "续费" : "去订阅" }}
          </ion-button>
        </ion-item>

        <!-- 会员权益展示（可选） -->
        <!--        <div v-if="isValidMember" class="member-benefits">-->
        <!--          <div class="benefit-item">-->
        <!--            <ion-icon :icon="giftOutline" />-->
        <!--            <span>专属标识</span>-->
        <!--          </div>-->
        <!--          <div class="benefit-item">-->
        <!--            <ion-icon :icon="starOutline" />-->
        <!--            <span>优先体验</span>-->
        <!--          </div>-->
        <!--          <div class="benefit-item">-->
        <!--            <ion-icon :icon="heartOutline" />-->
        <!--            <span>专属客服</span>-->
        <!--          </div>-->
        <!--        </div>-->
      </div>

      <!-- 2. 常规设置列表 -->
      <ion-list class="settings-list">
        <!-- 账号与安全 -->
        <ion-item
          button
          detail
          lines="none"
          class="list-item"
          @click="goToAccountSecurity"
        >
          <ion-icon
            :icon="shieldCheckmarkOutline"
            slot="start"
            class="item-icon"
          ></ion-icon>
          <ion-label>账号与安全</ion-label>
        </ion-item>

        <!-- 推送通知设置 -->
        <ion-item
          button
          detail
          lines="none"
          class="list-item"
          @click="goToNotificationSettings"
        >
          <ion-icon
            :icon="notificationsOutline"
            slot="start"
            class="item-icon"
          ></ion-icon>
          <ion-label>推送通知设置</ion-label>
          <ion-note slot="end" class="status-note">{{
            notificationStatus
          }}</ion-note>
        </ion-item>
      </ion-list>

      <!-- 3. 我的推广区域 (独立大卡片) -->
      <div class="promo-card">
        <div class="promo-header">我的推广</div>

        <!-- 推广码行 (浅灰背景) -->
        <div class="promo-code-box">
          <div class="code-info">
            <div class="code-label">我的推广码</div>
            <div class="code-value">{{ promoCode || "暂无推广码" }}</div>
          </div>
          <ion-button
            fill="clear"
            size="small"
            class="generate-btn"
            @click="goToPromoCode"
          >
            {{ promoCode ? "复制推广码" : "去生成" }}
          </ion-button>
        </div>

        <!-- 推广奖励行 -->
        <div class="reward-row">
          <div class="reward-label">
            推广奖励
            <ion-icon
              :icon="helpCircleOutline"
              class="info-icon"
              @click="showPromoRule"
            />
          </div>
          <div class="reward-desc">
            <ion-icon :icon="giftOutline" class="gift-icon" />
            邀好友订年卡，两人各送3个月
          </div>
        </div>
      </div>

      <!-- 4. 推广记录 -->
      <ion-list class="settings-list promo-record-list">
        <ion-item lines="none" class="list-item record-header">
          <ion-label>推广记录</ion-label>

          <ion-button
            fill="clear"
            size="small"
            slot="end"
            class="view-all-btn"
            @click="goToPromoRecord"
          >
            查看全部
          </ion-button>
        </ion-item>
        <ion-item
          lines="none"
          class="list-item empty-state"
          v-if="promoRecords.length === 0"
        >
          <ion-label class="empty-text">暂无推广记录</ion-label>
        </ion-item>
        <ion-item
          v-for="record in promoRecords.slice(0, 3)"
          :key="record.id"
          lines="none"
          class="list-item promo-record-item"
        >
          <ion-label class="record-info">
            <div class="record-name">{{ record.inviteeName }}</div>
            <div class="record-time">{{ record.createTime }}</div>
          </ion-label>
          <ion-note slot="end" class="record-reward"
            >+{{ record.reward }}天</ion-note
          >
        </ion-item>
      </ion-list>

      <!-- 5. 关于我们 -->
      <ion-list class="settings-list">
        <ion-item button detail lines="none" class="list-item" @click="goAbout">
          <ion-icon
            :icon="informationCircleOutline"
            slot="start"
            class="item-icon info-circle"
          ></ion-icon>
          <ion-label>关于我们</ion-label>
        </ion-item>
      </ion-list>

      <!-- 6. 底部退出按钮 -->
      <div class="footer-action">
        <ion-button expand="block" class="logout-btn" @click="myExit">
          退出我的账号
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  ref,
  computed,
  onMounted,
  reactive,
  toRefs,
  getCurrentInstance,
} from "vue";

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonContent,
  IonItem,
  IonLabel,
  IonIcon,
  IonButton,
  IonNote,
  IonList,
  alertController,
} from "@ionic/vue";
import {
  diamondOutline,
  shieldCheckmarkOutline,
  notificationsOutline,
  helpCircleOutline,
  giftOutline,
  informationCircleOutline,
  starOutline,
  heartOutline,
  diamond,
} from "ionicons/icons";
import { useRouter } from "vue-router";
import { removeToken } from "@/utils/auth";
import { getInfo } from "@/api/login.ts";
import { useDict } from "@/utils/dict.ts";
const { proxy } = getCurrentInstance();
import dictTag from "@/components/DictTag/index.vue";

// 获取字典数据（reactive 版本）
const dictData = useDict("member_status", "subscription_type");
console.log("dictData", dictData);
// 直接使用，dictData 已经是响应式的
const member_status = computed(() => dictData.member_status || []);
const subscription_type = computed(() => dictData.subscription_type || []);

const router = useRouter();
const memberStatus = 2;
// 会员相关状态
const userInfo = ref(null);
const promoCode = ref("");
const promoRecords = ref([]);
const notificationEnabled = ref(true);

// 会员状态计算属性
// const memberStatus = computed(() => userInfo.value?.memberStatus ?? 0);
// const subscriptionType = computed(() => userInfo.value?.subscriptionType ?? 0);
// const memberExpireTime = computed(() => userInfo.value?.memberExpireTime);
// const totalSubscriptionMonths = computed(() => userInfo.value?.totalSubscriptionMonths ?? 0);
//

// 会员状态颜色

// // 会员图标
// const memberIcon = computed(() => {
//   if (isValidMember.value) {
//     return subscriptionType.value === 4 ? crown : diamond;
//   }
//   return diamondOutline;
// });

// 会员图标颜色
// const memberIconColor = computed(() => {
//   if (isValidMember.value) {
//     return '#ff9500';
//   }
//   return '#999';
// });
//
// // 剩余天数
// const remainingDays = computed(() => {
//   if (!isValidMember.value || !memberExpireTime.value) return 0;
//   if (subscriptionType.value === 4) return -1;
//
//   const now = new Date();
//   const expire = new Date(memberExpireTime.value);
//   const diff = expire.getTime() - now.getTime();
//   const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
//   return days > 0 ? days : 0;
// });

// 通知状态
const notificationStatus = computed(() => {
  return notificationEnabled.value ? "已开启" : "已关闭";
});

// 跳转方法

// const goToPricing = () => router.push('/unsubscribe');
const goToPricing = () => {
  const pages = document.querySelectorAll('ion-page')
  for (let i = 1; i < pages.length; i++) {
    const el = pages[i]
    if (el) el.style && (el.style.display = 'none')
  }
  router.push('/pricing')
}
const goAbout = () => router.push("/about");
const goToPromoCode = () => {
  if (promoCode.value) {
    // 复制推广码
    copyPromoCode();
  } else {
    router.push("/promoCode");
  }
};
const goToAccountSecurity = () => router.push("/accountSecurity");
const goToNotificationSettings = () => router.push("/notificationSettings");
const viewAllPromoRecords = () => router.push("/promoRecords");

// 复制推广码
const copyPromoCode = async () => {
  try {
    await navigator.clipboard.writeText(promoCode.value);
    // 使用 Toast 提示
    const toast = document.createElement("ion-toast");
    toast.message = "推广码已复制";
    toast.duration = 1500;
    document.body.appendChild(toast);
    toast.present();
  } catch (error) {
    console.error("复制失败:", error);
  }
};

const goToPromoRecord = () => {
  router.push("/promoRecord");
};

const myExit = async () => {
  removeToken();
  localStorage.clear();
  sessionStorage.clear();
  await router.replace("/login");
};

/**
 *
 * /**
 *  * 会员状态
 *  * @type {number}
 *  * @description 标识用户当前的会员身份状态
 *  * @values
 *  * - 0: 非会员 - 未开通任何会员服务
 *  * - 1: 试用会员 - 处于试用期的新用户
 *  * - 2: 正式会员 - 已付费开通会员服务
 *  * - 3: 已过期 - 会员服务已到期
 *  memberStatus: 0,

 *  * 订阅类型
 *  * @type {number}
 *  * @description 标识用户选择的会员套餐类型
 *  * @values
 *  * - 0: 无订阅 - 未订阅任何套餐
 *  * - 1: 月度会员 - 按月订阅，有效期30天
 *  * - 2: 季度会员 - 按季度订阅，有效期90天
 *  * - 3: 年度会员 - 按年订阅，有效期365天
 *  * - 4: 永久会员 - 永久有效，无过期时间
 *  subscriptionType: 0,

 *  * 会员开始时间
 *  * @type {Date|null}
 *  * @description 用户首次成为会员的时间，用于计算会员时长
 *  memberStartTime: null,

 *  * 会员到期时间
 *  * @type {Date|null}
 *  * @description 会员服务截止时间，用于判断会员是否过期
 *  * @note 永久会员此字段为 null
 *  memberExpireTime: null,

 *  * 最近订阅时间
 *  * @type {Date|null}
 *  * @description 用户最后一次订阅/续费的时间，用于记录订阅历史
 *  lastSubscriptionTime: null,

 *  * 累计订阅月数
 *  * @type {number}
 *  * @description 用户累计订阅的总月数，用于统计和权益计算
 *  * @default 0totalSubscriptionMonths: 0,
 *
 * */

// / 获取用户信息
const fetchUserInfo = async () => {
  try {
    const res = await getInfo();

    const { code, data, msg } = res;
    console.log(data);
    if (code === 200 && data) {
      userInfo.value = data.user;
      // promoCode.value = data.user.subscriptionType || '';
      //
      // // 获取推广记录
      // if (data.promoRecords) {
      //   promoRecords.value = data.user.promoRecords;
      // }
    }
  } catch (error) {
    console.error("获取用户信息失败:", error);
  }
};

// 显示推广规则弹窗
const showPromoRule = async () => {
  const alert = await alertController.create({
    header: "推广规则",
    message:
      "新用户输入推广码后需在3个月内完成首次年费订阅，即可各得3个月奖励；老用户无论订阅状态如何均可分享——若订阅有效则直接延长3个月，若已过期则获一张1年有效期的抵用券，该券仅在账户有效订阅时可用，每使用一张可延长订阅3个月，支持多次使用。",
    buttons: ["知道了"],
  });
  await alert.present();
};

onMounted(() => {
  fetchUserInfo();
});
</script>

<style scoped>
/* 全局背景：随系统浅/暗色与 Ionic palette 切换 */
.settings-content {
  --background: var(--ion-background-color);
  --padding-top: 10px;
}

/* 通用列表重置 */
ion-list {
  margin: 0;
  padding: 0;
  background: transparent;
}

/* --- 列表项样式 --- */
.list-item {
  --padding-start: 16px;
  --padding-end: 16px;
  --padding-top: 5px;
  --padding-bottom: 1px;
  --background: var(--ion-card-background, var(--ion-item-background));
  --border-color: color-mix(in srgb, var(--ion-text-color) 8%, transparent);
  --inner-padding-end: 12px;
  font-size: 16px;
  color: var(--ion-text-color);
  min-height: 52px;
}

ion-item::part(detail-icon) {
  color: #c7c7cc;
  font-size: 16px;
  opacity: 1;
}

ion-item {
  --ion-item-background: transparent;
}

.item-icon {
  font-size: 20px;
  color: var(--ion-color-medium);
  margin-right: 12px;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}

.info-circle {
  color: var(--ion-color-medium);
}

/* --- 1. 会员区域 --- */
.top-section {
  margin: 0 12px 12px 12px;
  background: var(--ion-card-background);
  border-radius: 12px;
  overflow: hidden;
}

.membership-item {
  --background: transparent;
  --min-height: 50px;
  --inner-padding-end: 0;
}

.membership-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.membership-icon {
  font-size: 20px;
  margin-right: 8px;
  flex-shrink: 0;
}

.membership-text {
  font-size: 16px;
  color: white !important;
  font-weight: 500;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.member-status-text,
.member-status-text * {
  color: white !important;
}
.remaining-days {
  font-size: 12px;
  font-weight: normal;
  color: var(--ion-color-medium);
  margin-left: 4px;
}

.subscribe-btn {
  --color: white !important;
  color: white !important;
  --background: #6e95c4;
  --border-radius: 14px;
  height: 32px;
  font-size: 14px;
  padding: 0 16px;
  margin: 0;
  min-width: 100px;
  flex-shrink: 0;
}
.subscribe-btn::part(native) {
  color: white !important;
}

.renew-btn {
  --background: #ff9500;
}

/* 会员权益 */
.member-benefits {
  display: flex;
  padding: 12px 16px;
  border-top: 1px solid
    color-mix(in srgb, var(--ion-text-color) 10%, transparent);
  gap: 20px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ion-color-medium);
}

.benefit-item ion-icon {
  font-size: 14px;
  color: #ff9500;
}

/* --- 2. 常规列表 --- */
.settings-list {
  margin: 0 12px 12px 12px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--ion-card-background);
  box-shadow: 0 1px 2px
    color-mix(in srgb, var(--ion-text-color) 6%, transparent);
}

.status-note {
  color: var(--ion-color-medium);
  font-size: 14px;
  margin-right: 8px;
}

/* --- 推广大卡片 --- */
.promo-card {
  margin: 0 12px 12px 12px;
  background: var(--ion-card-background);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 2px
    color-mix(in srgb, var(--ion-text-color) 6%, transparent);
  padding-bottom: 4px;
}

.promo-header {
  font-size: 16px;
  color: var(--ion-text-color);
  padding: 14px 16px;
  font-weight: 500;
}

.promo-code-box {
  background: color-mix(
    in srgb,
    var(--ion-text-color) 6%,
    var(--ion-background-color)
  );
  margin: 0 12px;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.code-info {
  display: flex;
  flex-direction: column;
}

.code-label {
  font-size: 13px;
  color: var(--ion-color-medium);
  margin-bottom: 4px;
}

.code-value {
  font-size: 15px;
  color: var(--ion-text-color);
  font-weight: 500;
}

.generate-btn {
  --color: #6ea0d9;
  font-size: 14px;
  height: auto;
  min-height: auto;
  padding: 0 8px;
}

.reward-row {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.reward-label {
  font-size: 13px;
  color: var(--ion-color-medium);
  display: flex;
  align-items: center;
}

.info-icon {
  font-size: 12px;
  margin-left: 4px;
  opacity: 0.6;
}

.reward-desc {
  font-size: 14px;
  color: var(--ion-color-medium);
  display: flex;
  align-items: center;
  line-height: 1.4;
}

.gift-icon {
  font-size: 16px;
  margin-right: 6px;
  color: #ff9500;
}

/* --- 4. 推广记录 --- */
.promo-record-list {
  margin: 0 12px 12px 12px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--ion-card-background);
  box-shadow: 0 1px 2px
    color-mix(in srgb, var(--ion-text-color) 6%, transparent);
}

.record-header {
  --padding-top: 1px;
  --padding-bottom: 14px;
  --inner-padding-end: 12px;
}

.view-all-btn {
  --color: #6ea0d9;
  font-size: 14px;
  height: auto;
  min-height: auto;
  padding: 0;
  margin-right: -15px;
}

.empty-state {
  --padding-top: 10px;
  --padding-bottom: 16px;
}

.empty-text {
  text-align: center;
  color: var(--ion-color-medium);
  font-size: 14px;
  width: 100%;
}

.promo-record-item {
  --padding-top: 8px;
  --padding-bottom: 8px;
}

.record-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.record-name {
  font-size: 14px;
  color: var(--ion-text-color);
}

.record-time {
  font-size: 12px;
  color: var(--ion-color-medium);
}

.record-reward {
  color: #ff9500;
  font-size: 14px;
  font-weight: 500;
}

/* --- 5. 底部按钮 --- */
.footer-action {
  padding: 20px 16px calc(24px + env(safe-area-inset-bottom, 0px)) 16px;
}

.logout-btn {
  --background: #6e95c4;
  --background-activated: #5f86b5;
  --border-radius: 14px;
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
}
</style>
