import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { YzEventVO, YzEventForm, YzEventQuery } from '@/api/yzEvent/types';

/**
 * 查询用户事件列表
 * @param query
 * @returns {*}
 */

export const listYzEvent = (query?: YzEventQuery): AxiosPromise<YzEventVO[]> => {
  return request({
    url: '/user/yzEvent/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询用户事件详细
 * @param id
 */
export const getYzEvent = (id: string | number): AxiosPromise<YzEventVO> => {
  return request({
    url: '/user/yzEvent/' + id,
    method: 'get'
  });
};

/**
 * 新增用户事件
 * @param data
 */
export const addYzEvent = (data: YzEventForm) => {
  return request({
    url: '/user/yzEvent',
    method: 'post',
    data: data
  });
};

/**
 * 修改用户事件
 * @param data
 */
export const updateYzEvent = (data: YzEventForm) => {
  return request({
    url: '/user/yzEvent',
    method: 'put',
    data: data
  });
};

/**
 * 删除用户事件
 * @param id
 */
export const delYzEvent = (id: string | number | Array<string | number>) => {
  return request({
    url: '/user/yzEvent/' + id,
    method: 'delete'
  });
};
