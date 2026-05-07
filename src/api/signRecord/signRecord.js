import request from '@/utils/request';
export const signList = (query = {}) => {
  return request({
    url: '/user/signRecord/list',
    method: 'get',
    params: query
  });
};


export const izSign = (query = {}) => {
  return request({
    url: '/user/signRecord/izSign',
    method: 'get',
    params: query
  });
};
export const sign = (data = {}) => {
  return request({
    url: '/user/signRecord/sign',
    method: 'post',
    data: data
  });
};

