import request from '@/utils/request'

/**
 * 苹果IAP支付凭证验证
 * @param {String} receiptData 苹果支付凭证
 */
export function verifyAppleReceipt(receiptData) {
  return request({
    url: '/user/appleIapOrder/verifyReceipt',
    method: 'post',
    data: { receiptData }
  })
}
