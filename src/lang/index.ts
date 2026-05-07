// i18n.ts
import { createI18n } from 'vue-i18n';
import { useStorage } from '@vueuse/core'; // ✅ 导入 useStorage
import { LanguageEnum } from '@/enums/LanguageEnum';
import zh_CN from '@/lang/zh_CN';
import en_US from '@/lang/en_US';

/**
 * 获取当前语言
 * @returns LanguageEnum
 */
export const getLanguage = (): LanguageEnum => {
  const language = useStorage<LanguageEnum>('language', LanguageEnum.zh_CN);
  return language.value || LanguageEnum.zh_CN; // 如果没值就返回默认
};

/**
 * 动态设置语言
 * @param lang LanguageEnum
 */
export const setLanguage = (lang: LanguageEnum) => {
  const language = useStorage<LanguageEnum>('language', LanguageEnum.zh_CN);
  language.value = lang;
  i18n.global.locale.value = lang; // 更新 vue-i18n 当前语言
};

const i18n = createI18n({
  legacy: false, // 使用 Composition API 风格
  globalInjection: true, // 全局 $t 可用
  allowComposition: true,
  locale: getLanguage(), // 初始语言
  messages: {
    zh_CN,
    en_US
  }
});

export default i18n;

export type LanguageType = typeof zh_CN;
