<template>
  <ion-page class="ion-page home-page">
    <ion-header>
      <ion-toolbar class="ion-toolbar">
        <ion-title class="title-left">我的归语</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="goSettings">
            <ion-img style="width: 24px; height: 24px" :src="settingImg"></ion-img>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="subscription-content">


      <!--签到组件-->
      <SignInCard
        v-if="isSubscribed"
        :is-signed="signedData.isSigned"
        :continuous-days="signedData.continuousDays"
        :last-sign-date="signedData.lastSignDate"
        @sign-in="handleSigne"
        :show-success="signedData.showSuccess"
        :success-message="signedData.msg"
        :success-color="signedData.successColor"
      />

      <!-- 根据订阅状态显示不同内容 -->
      <PreSubscription
        v-if="!isSubscribed"
        @subscribe="handleSubscribe"
      />
      <div  v-else class="card-container">
        <div class="card-list" v-if="cardList.length > 0">
          <OverviewCard
            v-for="item in cardList"
            :key="item.id"
            :item="item"
            :type="item.typeCode"
            :title="item.title"
            :preview-text="item.description"
            :send-condition="item.sendCondition"
            :receiver-count="item.receiverCount"
            :continuous-days="item.continuousDays"
            :trigger-days="item.triggerDays"
            :last-sign-date="item.lastSignDate"
            :create-date="item.createDate"
            :is-signed="item.signed"
            @edit="handleEdit"
            @sign="handleSign"
            @dell="handleDeleteCard"
          />
          </div>
        <!-- cardList 为空时显示空状态 -->
        <EmptyState v-else @create="createOpen" />

      </div>

      <CreateGuiyuButton :is-subscribed="isSubscribed" :count="1" @create="createOpen" />

      <!-- 底部安全提示（可选） -->
      <p class="security-note">您的信息将受到严格保护</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {onIonViewWillEnter, onIonViewWillLeave} from '@ionic/vue';

import {onUnmounted,onMounted, ref} from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle,
  IonContent, IonButton, IonIcon
} from '@ionic/vue';
import {
  shieldCheckmarkOutline,
  timeOutline,
  peopleOutline,
  chevronForwardOutline
} from 'ionicons/icons';
import { useRouter } from 'vue-router';
const router = useRouter();
const selectedPlan = ref('monthly'); // 默认选中月度
import settingImg from '@/assets/icons/setting.png';
import cj from '@/assets/icons/cj.png';
import { createOutline } from 'ionicons/icons';
import {setToken,removeToken} from "@/utils/auth";
const  isSubscribed=ref(true);
// 导入组件
import PreSubscription from '@/components/PreSubscription/index.vue';
import SignInCard from '@/components/SignInCard/index.vue';
 import OverviewCard from '@/components/OverviewCard/index.vue';
import EmptyState from '@/components/EmptyState/index.vue';
import CreateGuiyuButton from '@/components/CreateGuiyuButton/index.vue';
import {addYzEvent, listYzEvent} from "@/api/yzEvent";
import {izSign,sign} from "@/api/signRecord/signRecord.js";
import { login as loginApi, logout as logoutApi, getInfo as getUserInfo } from '@/api/login';
import {YzEventVO} from "@/api/yzEvent/types";
const goSettings = async () => {
  await router.push('/mySetting')
};
const cardList = ref<YzEventVO[]>([])

const signedData = ref({
  isSigned: false,
  continuousDays: 0,
  totalDays: 0,
  monthDays: 0,
  lastSignDate: '',
  userId: null,
  showSuccess: false,
  msg: '签到成功',
  successColor: 'success',
});

const handleSubscribe = () => {

};

/**
 * 签到
 */
const handleSigne = () => {


  sign().then(res => {
    const { code,data,msg } = res;

    if(code&&code==200&&data) {

      signedData.value = res.data
      signedData.value.showSuccess=true;
      signedData.value.msg = msg;
    }else {
      signedData.value.showSuccess=true;
      signedData.value.msg = msg;
    }
  })

};
const createNew = () => {

};

// 打开编辑
const handleEdit = async (item: any) => {
  // 方式1：通过路由参数传递 id（推荐）
  await router.push({
    path: '/editGuiyu',
    query: {
      id: item.id,
      // 如果需要传递其他参数，可以继续添加
      title: item.title,
      typeCode: item.typeCode
    }
  });

};

/**ref
 *
 */
const createOpen = async () => {
  await router.push({
    path: '/editGuiyu',
    query: {
      // 如果需要传递其他参数，可以继续添加
      title: "新增事件",

    }
  });

};

const handleSign = async (item:any) => {

};
const handleDeleteCard = (item:any) => {
  cardList.value = cardList.value.filter(i => i.id !== item.id);
};
const selectPlan = (plan: string) => {
  selectedPlan.value = plan;
  // 这里可以跳转到确认页面或直接处理订阅
  console.log('选中套餐:', plan);
};
// 在 onMounted 旁边添加
onIonViewWillEnter(() => {
  // 刷新数据
  refreshPageData();
});
const refreshPageData = async ( ) => {
  getUserInfo().then((res1) => {
    const { code,data,msg } = res1;
    if(code&&code==200&&data) {
      if(data?.user?.memberStatus==1||data?.user?.memberStatus==2){
        isSubscribed.value = true;
      }
    }

    izSign().then(res=>{
      const { code,data,msg } = res;
      if(code&&code==200&&data) {
        signedData.value = res.data
        // signedData.value.showSuccess=true;
        signedData.value.msg = msg;
      }else {
        // signedData.value.showSuccess=true;
        signedData.value.msg = msg;
      }
    })
    listYzEvent().then(list => {
      const {code, rows,total,msg} = list;
      cardList.value =rows||[];
    })
  })


}

// 组件挂载时启动定时器
onMounted(() => {
  refreshPageData()

});
onUnmounted(() => {

});

</script>

<style scoped>
.ion-page {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.home-page {
  --background: var(--ion-background-color);
  background: var(--ion-background-color);
}

/* 头部固定，不参与滚动 */
ion-header {
  flex-shrink: 0;
}

/* 由 Ionic 管理 ion-content 高度与滚动；勿用 90vh/100vh，避免 iOS 安全区与地址栏导致错位 */
.subscription-content {
  flex: 1;
  --background: var(--ion-background-color);
  --padding-start: 12px;
  --padding-end: 12px;
  --padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
}

.title-left {
  text-align: left !important;
  padding-inline-start: 16px;
  font-size: 20px;
  font-weight: 600;
  width: 100%;
  color: var(--ion-text-color);
}

ion-toolbar {
  --min-height: 52px;
  --padding-top: env(safe-area-inset-top, 0px);
  --padding-bottom: 0;
  --border-width: 0;
  --background: var(--ion-toolbar-background, var(--ion-background-color));
  --color: var(--ion-text-color);
  --border-color: color-mix(in srgb, var(--ion-text-color) 8%, transparent);
}

/* 底部安全提示 */
.security-note {
  text-align: center;
  font-size: 12px;
  color: var(--ion-color-medium);
  margin: 20px 0 calc(24px + env(safe-area-inset-bottom, 0px)) 0;
}

.card-container {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 500px;
  margin-inline: auto;
  box-sizing: border-box;
}

.card-list {
  width: 100%;
  overflow-x: hidden; /* 防止横向滚动条 */
  -webkit-overflow-scrolling: touch; /* 滑动流畅 */
}
</style>
