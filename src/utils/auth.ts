const TokenKey = 'Admin-Token';
import { useStorage } from '@vueuse/core';

// 在 localStorage/IndexedDB 中存储 token
const tokenStorage = useStorage<null | string>(TokenKey, null);

// 获取 token
export const getToken = () => tokenStorage.value;

// 设置 token
export const setToken = (access_token: string) => (tokenStorage.value = access_token);

// 删除 token
export const removeToken = () => (tokenStorage.value = null);
