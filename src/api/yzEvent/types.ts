export interface YzEventVO {
  /**
   * 事件ID
   */
  id: string | number;

  /**
   * 用户ID
   */
  userId: string | number;

  /**
   * 事件标题
   */
  title: string;

  /**
   * 事件说明
   */
  description: string;

  /**
   * 触发时间（倒计时或固定时间）
   */
  triggerTime: string;

  /**
   * 提前提醒天数（倒计时用）
   */
  offsetDays: number;

  /**
   * 重复类型 none/daily/weekly/monthly
   */
  repeatType: string;

  /**
   * 重复间隔（依 repeat_type 单位）
   */
  repeatInterval: number;

  /**
   * 重复结束时间（为空表示无限重复）
   */
  repeatEndTime: string;

  /**
   * 触发天数（签到类型连续未签到触发）
   */
  triggerDays: number;

  /**
   * 最后一次签到日期
   */
  lastSignDate: string;

  /**
   * 重复提醒频率（签到类事件可重复提醒）
   */
  frequencyDays: number;

  /**
   * 扩展字段（如提醒比例等）
   */
  extra: string;

  /**
   * 接收人ID，逗号分隔
   */
  receiverIds: string | number;

  /**
   * 执行状态（如已送达、发送失败、待执行）
   */
  lastStatus: string;

  /**
   * 最后一次执行时间
   */
  lastTime: string;

  /**
   * 状态(1启用,0禁用)
   */
  status: number;

  /**
   * 部门ID
   */
  deptId: string | number;

  /**
   * 事件类型编码，例如 countdown/sign/date
   */
  typeCode: string;

  /**
   * 默认提前提醒天数（倒计时类事件用）
   */
  defaultOffsetDays: number;

  /**
   * 通知方式，例如 email/sms/app
   */
  notifyChannel: string;

  /**
   * 创建时间
   */
  createDate: string;

  signed: boolean;

  continuousDays:number;//已经签到天数
  sendCondition: '从2026-05-01倒计时90天发送';

  receiverCount: number;
}

export interface YzEventForm extends BaseEntity {
  /**
   * 事件ID
   */
  id?: string | number;

  /**
   * 用户ID
   */
  userId?: string | number;

  /**
   * 事件标题
   */
  title?: string;

  /**
   * 事件说明
   */
  description?: string;

  /**
   * 触发时间（倒计时或固定时间）
   */
  triggerTime?: string;

  /**
   * 提前提醒天数（倒计时用）
   */
  offsetDays?: number;

  /**
   * 重复类型 none/daily/weekly/monthly
   */
  repeatType?: string;

  /**
   * 重复间隔（依 repeat_type 单位）
   */
  repeatInterval?: number;

  /**
   * 重复结束时间（为空表示无限重复）
   */
  repeatEndTime?: string;

  /**
   * 触发天数（签到类型连续未签到触发）
   */
  triggerDays?: number;

  /**
   * 最后一次签到日期
   */
  lastSignDate?: string;

  /**
   * 重复提醒频率（签到类事件可重复提醒）
   */
  frequencyDays?: number;

  /**
   * 扩展字段（如提醒比例等）
   */
  extra?: string;

  /**
   * 接收人ID，逗号分隔
   */
  receiverIds?: string | number;

  /**
   * 执行状态（如已送达、发送失败、待执行）
   */
  lastStatus?: string;

  /**
   * 最后一次执行时间
   */
  lastTime?: string;

  /**
   * 状态(1启用,0禁用)
   */
  status?: number;

  /**
   * 部门ID
   */
  deptId?: string | number;

  /**
   * 事件类型编码，例如 countdown/sign/date
   */
  typeCode?: string;

  /**
   * 默认提前提醒天数（倒计时类事件用）
   */
  defaultOffsetDays?: number;

  /**
   * 通知方式，例如 email/sms/app
   */
  notifyChannel?: string;

}

export interface YzEventQuery extends PageQuery {

  /**
   * 用户ID
   */
  userId?: string | number;

  /**
   * 事件标题
   */
  title?: string;

  /**
   * 事件说明
   */
  description?: string;

  /**
   * 触发时间（倒计时或固定时间）
   */
  triggerTime?: string;

  /**
   * 提前提醒天数（倒计时用）
   */
  offsetDays?: number;

  /**
   * 重复类型 none/daily/weekly/monthly
   */
  repeatType?: string;

  /**
   * 重复间隔（依 repeat_type 单位）
   */
  repeatInterval?: number;

  /**
   * 重复结束时间（为空表示无限重复）
   */
  repeatEndTime?: string;

  /**
   * 触发天数（签到类型连续未签到触发）
   */
  triggerDays?: number;

  /**
   * 最后一次签到日期
   */
  lastSignDate?: string;

  /**
   * 重复提醒频率（签到类事件可重复提醒）
   */
  frequencyDays?: number;

  /**
   * 扩展字段（如提醒比例等）
   */
  extra?: string;

  /**
   * 接收人ID，逗号分隔
   */
  receiverIds?: string | number;

  /**
   * 执行状态（如已送达、发送失败、待执行）
   */
  lastStatus?: string;

  /**
   * 最后一次执行时间
   */
  lastTime?: string;

  /**
   * 状态(1启用,0禁用)
   */
  status?: number;

  /**
   * 部门ID
   */
  deptId?: string | number;

  /**
   * 事件类型编码，例如 countdown/sign/date
   */
  typeCode?: string;

  /**
   * 默认提前提醒天数（倒计时类事件用）
   */
  defaultOffsetDays?: number;

  /**
   * 通知方式，例如 email/sms/app
   */
  notifyChannel?: string;

  /**
   * 日期范围参数
   */
  params?: any;
}
