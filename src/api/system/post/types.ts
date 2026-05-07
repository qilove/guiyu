export interface PostVO extends BaseEntity {
  postId: number | string;
  merchantId: number | string;
  postCode: string;
  postName: string;
  postCategory: string;
  merchantName: string;
  postSort: number;
  status: string;
  remark: string;
}

export interface PostForm {
  postId: number | string | undefined;
  merchantId: number | string | undefined;
  postCode: string;
  postName: string;
  postCategory: string;
  postSort: number;
  status: string;
  remark: string;
}

export interface PostQuery extends PageQuery {
  merchantId: number | string;
  belongmerchantId: number | string;
  postCode: string;
  postName: string;
  postCategory: string;
  status: string;
}
