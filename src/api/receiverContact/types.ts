export interface ReceiverContactVO {
  /**
   * 联系人ID
   */
  id: string | number;

  /**
   * 所属部门
   */
  deptId: string | number;

  /**
   * 用户 ID
   */
  userId: string | number;

  /**
   * 联系人姓名
   */
  name: string;

  /**
   * 邮箱
   */
  email: string;

  /**
   * 手机号
   */
  phone: string;

  /**
   * 发送方式
   */
  setMethod: string;

  /**
   * 扩展信
   */
  extra: string;

  /**
   * 状态(1启用,0禁用)
   */
  status: number;

}

export interface ReceiverContactForm extends BaseEntity {
  /**
   * 联系人ID
   */
  id?: string | number;

  /**
   * 所属部门
   */
  deptId?: string | number;

  /**
   * 用户 ID
   */
  userId?: string | number;

  /**
   * 联系人姓名
   */
  name?: string;

  /**
   * 邮箱
   */
  email?: string;

  /**
   * 手机号
   */
  phone?: string;

  /**
   * 发送方式
   */
  setMethod?: string;

  /**
   * 扩展信
   */
  extra?: string;

  /**
   * 状态(1启用,0禁用)
   */
  status?: number;

}

export interface ReceiverContactQuery extends PageQuery {

  /**
   * 联系人ID
   */
  id?: string | number;

  /**
   * 所属部门
   */
  deptId?: string | number;

  /**
   * 用户 ID
   */
  userId?: string | number;

  /**
   * 联系人姓名
   */
  name?: string;

  /**
   * 邮箱
   */
  email?: string;

  /**
   * 手机号
   */
  phone?: string;

  /**
   * 发送方式
   */
  setMethod?: string;

  /**
   * 状态(1启用,0禁用)
   */
  status?: number;

  /**
   * 创建时间
   */
  createTime?: string;

  /**
   * 日期范围参数
   */
  params?: any;
}
