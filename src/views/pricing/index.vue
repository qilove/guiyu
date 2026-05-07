<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="subscription-toolbar">
        <ion-buttons slot="start">
          <ion-back-button default-href="/" class="back-button" />
        </ion-buttons>
        <ion-title>订阅服务</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="subscription-content">
      <div class="bg-decoration"></div>

      <div class="log-container" v-if="showLogs">
        <div class="log-header" @click="showLogs = !showLogs">
          <span>📋 调试日志</span>
          <div class="log-header-actions">
            <span class="log-copy" @click.stop="copyLogs">📋 复制</span>
            <span class="log-clear" @click.stop="clearLogs">🗑️ 清空</span>
            <span class="log-toggle">{{ showLogs ? '▼' : '▲' }}</span>
          </div>
        </div>
        <div class="log-box" v-show="showLogs">
          <div
            v-for="(item, index) in logs"
            :key="index"
            class="log-item"
            :class="item.type"
          >
            {{ item.text }}
          </div>
        </div>
      </div>

      <div class="hero-section">
        <div class="hero-glow"></div>
        <div class="hero-content">
          <h1>开启遗嘱托管服务</h1>
          <p>安全存储 · 定时送达 · 多人管理</p>
        </div>
      </div>

      <div class="plans-container">
        <div
          class="plan-card"
          :class="{ active: selectedPlan === 'year', recommended: true }"
          @click="selectedPlan = 'year'"
        >
          <div class="recommended-badge">
            <span>⭐ 最受欢迎</span>
          </div>
          <div class="plan-content">
            <h3>年度会员</h3>
            <div class="price-wrapper">
              <span class="price">¥10</span>
              <span class="period">/年</span>
            </div>
            <p class="benefits">长期使用更划算 · 平均每天不到3分钱</p>
            <div class="feature-list">
              <div class="feature-item">
                <ion-icon :icon="checkmarkCircle" />
                <span>无限次遗嘱托管</span>
              </div>
              <div class="feature-item">
                <ion-icon :icon="checkmarkCircle" />
                <span>优先客服支持</span>
              </div>
              <div class="feature-item">
                <ion-icon :icon="checkmarkCircle" />
                <span>免费更新提醒</span>
              </div>
            </div>
          </div>
          <div class="select-indicator" v-if="selectedPlan === 'year'">
            <ion-icon :icon="checkmarkCircle" />
          </div>
        </div>

        <div
          class="plan-card"
          :class="{ active: selectedPlan === 'month' }"
          @click="selectedPlan = 'month'"
        >
          <div class="plan-content">
            <h3>月度会员</h3>
            <div class="price-wrapper">
              <span class="price">¥1</span>
              <span class="period">/月</span>
            </div>
            <p class="benefits">灵活订阅 · 随时可取消</p>
            <div class="feature-list">
              <div class="feature-item">
                <ion-icon :icon="checkmarkCircle" />
                <span>基础托管服务</span>
              </div>
              <div class="feature-item">
                <ion-icon :icon="checkmarkCircle" />
                <span>标准客服支持</span>
              </div>
            </div>
          </div>
          <div class="select-indicator" v-if="selectedPlan === 'month'">
            <ion-icon :icon="checkmarkCircle" />
          </div>
        </div>
      </div>

      <div class="auto-renew-card">
        <div class="auto-renew-content">
          <div class="auto-renew-info">
            <ion-icon :icon="syncOutline" class="auto-renew-icon" />
            <div>
              <h4>自动续费</h4>
              <p>到期自动续费，避免服务中断，可随时取消</p>
            </div>
          </div>
          <ion-toggle
            :checked="autoRenew"
            @ionChange="autoRenew = $event.detail.checked"
            class="custom-toggle"
          />
        </div>
      </div>

      <div class="checkout-section">
        <div class="checkout-card">
          <div class="price-summary">
            <span class="summary-label">总计</span>
            <div class="summary-price">
              <span class="price-value">{{ priceText }}</span>
              <span class="price-note" v-if="autoRenew">（含自动续费）</span>
            </div>
          </div>

          <ion-button
            expand="block"
            class="pay-button"
            :disabled="isPurchasing"
            @click="handleConfirm"
          >
            <span>{{ isPurchasing ? '支付中...' : '确认订阅' }}</span>
            <ion-icon :icon="arrowForward" slot="end" />
          </ion-button>

          <div class="secure-tip">
            <ion-icon :icon="lockClosedOutline" />
            <span>苹果支付安全保障 · 随时可取消订阅</span>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonBackButton,
  IonButtons,
  IonToggle,
  IonIcon
} from '@ionic/vue'
import {
  checkmarkCircle,
  syncOutline,
  arrowForward,
  lockClosedOutline
} from 'ionicons/icons'

// 👇 👇 👇 加了这个！解决所有 TS 错误
declare global {
  interface Window {
    CdvPurchase: any;
  }
}

// ========== 商品 ID（你自己改） ==========
const PRODUCT_IDS = {
  month: 'apptest.willtell.com.yue',
  year: 'apptest.willtell.com.nian'
}

// ========== 状态 ==========
const selectedPlan = ref<'year' | 'month'>('month')
const autoRenew = ref(true)
const isPurchasing = ref(false)
const showLogs = ref(true)
const logs = ref<{ text: string; type: string }[]>([])

const selectedProductId = computed(() => {
  return selectedPlan.value === 'year' ? PRODUCT_IDS.year : PRODUCT_IDS.month
})

const priceText = computed(() => {
  return selectedPlan.value === 'year' ? '¥10/年' : '¥1/月'
})

// ========== 日志 ==========
const addLog = async (type: string, msg: any) => {
  let text = typeof msg === 'object' ? JSON.stringify(msg, null, 2) : String(msg)
  logs.value.push({ type, text: `[${type}] ${text}` })
  await nextTick()
  const el = document.querySelector('.log-box')
  if (el) el.scrollTop = el.scrollHeight
}

const clearLogs = () => { logs.value = []; addLog('INFO', '日志已清空') }
const copyLogs = async () => {
  const logText = logs.value.map(item => item.text).join('\n')
  await navigator.clipboard.writeText(logText)
  addLog('SUCCESS', '复制成功')
}

// ========== IAP 初始化 ==========
const initIAP = () => {
  const { store, ProductType, Platform, LogLevel } = window.CdvPurchase

  addLog('STEP', '初始化 IAP')

  store.verbosity = LogLevel.DEBUG

  store.error((e: any) => {
    addLog('ERROR', '错误: ' + JSON.stringify(e))
    isPurchasing.value = false
  })

  store.when().ready(() => {
    addLog('SUCCESS', '✅ 内购准备完成')
    addLog('INFO', '商品数量: ' + store.products.length)
  })

  store.when().approved((transaction: any) => {
    addLog('SUCCESS', '✅ 支付成功，验证中...')
    transaction.verify()
  })

  store.when().verified((receipt: any) => {
    addLog('SUCCESS', '✅ 验证成功！会员已开通')
    receipt.finish()
    isPurchasing.value = false
    alert('支付成功！')
  })

  store.when().finished(() => {
    addLog('SUCCESS', '✅ 交易完成')
    isPurchasing.value = false
  })

  // 注册商品
  // store.register([
  //   { id: PRODUCT_IDS.month, type: ProductType.PAID_SUBSCRIPTION },
  //   { id: PRODUCT_IDS.year, type: ProductType.PAID_SUBSCRIPTION }
  // ])
// 注册商品
  store.register([
    { 
      id: PRODUCT_IDS.month, 
      type: ProductType.PAID_SUBSCRIPTION, 
      platform: Platform.APPLE_APPSTORE
    },
    { 
      id: PRODUCT_IDS.year, 
      type: ProductType.PAID_SUBSCRIPTION,
      platform: Platform.APPLE_APPSTORE
    }
  ])
  store.initialize([Platform.APPLE_APPSTORE])
  // 注意: 不要调用 store.refresh()，在 v13 中它已被废弃并会抛出错误
}

// ========== 购买 ==========
const handleConfirm = async () => {
  if (isPurchasing.value) return
  isPurchasing.value = true

  const { store, Platform } = window.CdvPurchase
  const pid = selectedProductId.value
  addLog('CLICK', '购买商品: ' + pid)

  const product = store.get(pid, Platform.APPLE_APPSTORE)
  if (!product) {
    addLog('ERROR', '❌ 商品不存在')
    isPurchasing.value = false
    return
  }

  const offer = product.getOffer()
  if (!offer) {
    addLog('ERROR', '❌ 没有报价')
    isPurchasing.value = false
    return
  }

  offer.order()
}

// ========== 启动 ==========
onMounted(() => {
  addLog('BOOT', '页面启动')

  const checkAndInit = () => {
    if (window.CdvPurchase) {
      initIAP()
    } else {
      addLog('INFO', '等待插件加载...')
      setTimeout(checkAndInit, 500)
    }
  }

  document.addEventListener('deviceready', checkAndInit, false)
})
</script>

<style scoped>
/* 你的样式完全不变，直接用 */
.subscription-content {
  --background: linear-gradient(180deg, #f8f9ff 0%, #f0f2f8 100%);
  --padding-bottom: 120px;
}

.subscription-toolbar {
  --background: transparent;
  --border-color: transparent;
  --color: #1a1a2e;
}

.back-button {
  --color: #6F58C6;
}

.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 300px;
  background: radial-gradient(circle at 20% 30%, rgba(111, 88, 198, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

.hero-section {
  text-align: center;
  padding: 22px 20px 20px;
  position: relative;
}

.hero-glow {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(111, 88, 198, 0.2) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(20px);
}

.hero-content h1 {
  margin: 0 0 12px;
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #1a1a2e 0%, #6F58C6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-content p {
  margin: 0;
  font-size: 15px;
  color: #6b7280;
}

.plans-container {
  padding: 8px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.plan-card {
  background: white;
  border-radius: 28px;
  padding: 14px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
}

.plan-card.recommended {
  background: linear-gradient(135deg, #fff 0%, #faf7ff 100%);
  border-color: rgba(111, 88, 198, 0.2);
}

.plan-card.active {
  border-color: #6F58C6;
  box-shadow: 0 12px 28px -8px rgba(111, 88, 198, 0.2);
}

.recommended-badge {
  position: absolute;
  top: -12px;
  right: 20px;
  background: linear-gradient(135deg, #f59e0b, #f97316);
  padding: 6px 14px;
  border-radius: 30px;
  font-size: 12px;
  color: white;
}

.plan-content h3 {
  margin: 0 0 16px;
  font-size: 20px;
  color: #1a1a2e;
}

.price {
  font-size: 42px;
  font-weight: 800;
  color: #6F58C6;
}

.period {
  font-size: 16px;
  color: #9ca3af;
}

.benefits {
  font-size: 13px;
  color: #6b7280;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #4b5563;
}

.select-indicator {
  position: absolute;
  top: 20px;
  right: 20px;
}

.auto-renew-card {
  background: white;
  border-radius: 20px;
  padding: 16px 20px;
  margin: 0 16px 16px;
}

.auto-renew-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.auto-renew-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.auto-renew-icon {
  width: 28px;
  height: 28px;
  color: #6F58C6;
}

.auto-renew-info h4 {
  margin: 0 0 2px;
  font-size: 15px;
  color: #1f2937;
}

.auto-renew-info p {
  margin: 0;
  font-size: 12px;
  color: #9ca3af;
}

.custom-toggle {
  --handle-background: white;
  --track-background: #e5e7eb;
  --track-background-checked: #6F58C6;
}

.checkout-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: white;
  border-top: 1px solid #eee;
}

.price-summary {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.summary-label {
  font-size: 15px;
  color: #6b7280;
}

.price-value {
  font-size: 28px;
  font-weight: 800;
}

.pay-button {
  --background: linear-gradient(135deg, #6F58C6, #8B6BFF);
  --border-radius: 60px;
  height: 52px;
  font-size: 16px;
}

.secure-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: #9ca3af;
}

.log-container {
  margin: 20px 16px;
  background: #222;
  border-radius: 12px;
  overflow: hidden;
}
.log-header {
  padding: 10px;
  background: #111;
  color: #0f0;
  cursor: pointer;
}
.log-box {
  max-height: 300px;
  padding: 10px;
  color: #fff;
  font-size: 12px;
}
.log-item { margin: 2px 0; }
.log-item.SUCCESS { color: #0f0; }
.log-item.ERROR { color: #f44; }
.log-item.INFO { color: #4df; }
</style>