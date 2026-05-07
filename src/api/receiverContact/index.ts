import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { ReceiverContactVO, ReceiverContactForm, ReceiverContactQuery } from '@/api/receiverContact/types';

/**
 * 查询接收联系人列表
 * @param query
 * @returns {*}
 */

export const listReceiverContact = (query?: ReceiverContactQuery): AxiosPromise<ReceiverContactVO[]> => {
  return request({
    url: '/user/receiverContact/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询接收联系人详细
 * @param id
 */
export const getReceiverContact = (id: string | number): AxiosPromise<ReceiverContactVO> => {
  return request({
    url: '/user/receiverContact/' + id,
    method: 'get'
  });
};

/**
 * 新增接收联系人
 * @param data
 */
export const addReceiverContact = (data: ReceiverContactForm) => {
  return request({
    url: '/user/receiverContact',
    method: 'post',
    data: data
  });
};

/**
 * 修改接收联系人
 * @param data
 */
export const updateReceiverContact = (data: ReceiverContactForm) => {
  return request({
    url: '/user/receiverContact',
    method: 'put',
    data: data
  });
};

/**
 * 删除接收联系人
 * @param id
 */
export const delReceiverContact = (id: string | number | Array<string | number>) => {
  return request({
    url: '/user/receiverContact/' + id,
    method: 'delete'
  });
};
