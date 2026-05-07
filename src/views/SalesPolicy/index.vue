<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/about" />
        </ion-buttons>
        <ion-title>销售政策</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="policy-content ion-padding">
      <div class="policy-box">
        <h2 class="title">销售政策</h2>
        <p class="desc">为保障广大用户合法权益，规范平台商品及服务销售行为，明确双方权利与义务，特制定本销售政策。凡使用本平台购买相关服务及商品，即表示您已阅读、理解并同意接受本政策全部条款。</p>

        <h3>一、购买说明</h3>
        <p>1. 用户在本平台进行购买、订阅、付费服务等操作，需确保自身具备完全民事行为能力。</p>
        <p>2. 所有付费服务均为虚拟服务/线上权益，一经开通、激活或使用，将依据规则判定服务有效性。</p>
        <p>3. 平台展示的价格、权益、套餐内容均以页面实时展示为准，如有调整恕不另行单独通知。</p>

        <h3>二、支付与订单</h3>
        <p>1. 用户可通过平台支持的正规支付渠道完成付款，支付流程需遵守对应支付平台规则。</p>
        <p>2. 订单提交并支付成功后，系统将自动发放对应权益，请勿重复下单。</p>
        <p>3. 如遇支付异常、订单未生效等问题，可通过官方联系方式反馈处理。</p>

        <h3>三、退款规则</h3>
        <p>1. 虚拟权益、会员订阅、增值服务等数字化商品，一经购买激活，<strong>不支持无理由退款</strong>。</p>
        <p>2. 因系统故障、服务无法正常使用等平台原因导致无法享受权益的，可申请核实处理。</p>
        <p>3. 恶意刷单、恶意退款、违规作弊等行为，平台有权拒绝退款并限制账号使用权限。</p>

        <h3>四、服务限制</h3>
        <p>1. 所有付费权益仅限个人合法正常使用，禁止倒卖、共享、商用及违规滥用。</p>
        <p>2. 用户不得利用付费服务从事违法违规、侵权、违规营销等行为，违者平台有权终止服务。</p>

        <h3>五、价格与活动</h3>
        <p>1. 平台会不定期推出优惠活动、限时折扣、套餐组合，活动规则以活动页说明为准。</p>
        <p>2. 优惠权益不可叠加特殊活动，优惠券、折扣等仅限指定场景使用。</p>

        <h3>六、免责说明</h3>
        <p>1. 因不可抗力、网络异常、第三方服务故障等非平台可控因素导致的服务中断，平台无需承担赔偿责任。</p>
        <p>2. 平台保留在合法范围内对本销售政策的最终解释权与修订权，调整后将线上公示生效。</p>

        <p class="time">更新日期：2026年04月26日</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent
} from '@ionic/vue'
</script>

<style scoped>
.policy-content {
  --background: #f4f5f7;
}
.policy-box {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  font-size: 14px;
  line-height: 1.8;
  color: #333;
}
.title {
  text-align: center;
  font-size: 18px;
  margin: 0 0 16px;
  font-weight: 600;
}
h3 {
  font-size: 15px;
  margin: 18px 0 8px;
  font-weight: 600;
}
p {
  margin: 6px 0;
  text-align: justify;
}
.time {
  margin-top: 30px;
  color: #999;
  font-size: 12px;
  text-align: right;
}
</style>
