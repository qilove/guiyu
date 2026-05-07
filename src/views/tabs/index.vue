<template>
  <ion-page>

    <ion-tabs>

      <ion-router-outlet />

      <ion-tab-bar slot="bottom">

        <ion-tab-button tab="home" href="/home">
          <ion-icon :icon="homeOutline" />
          <ion-label>首页</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="message" href="/message">
          <ion-icon :icon="chatbubbleOutline" />
          <ion-label>消息</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile" href="/profile">
          <ion-icon :icon="personOutline" />
          <ion-label>个人中心</ion-label>
        </ion-tab-button>

      </ion-tab-bar>

    </ion-tabs>

  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet
} from '@ionic/vue'

import {
  homeOutline,
  chatbubbleOutline,
  personOutline
} from 'ionicons/icons'
</script>
