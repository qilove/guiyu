import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import prettier from 'eslint-plugin-prettier';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,cjs,ts,mts,tsx,vue}']
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**']
  },
  {
    languageOptions: {
      globals: globals.browser
    }
  },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  skipFormatting,
  {
    plugins: { prettier },
    rules: {
      // ========== 完全关闭 TypeScript 严格规则 ==========
      '@typescript-eslint/no-explicit-any': 'off',           // 允许 any
      '@typescript-eslint/no-unused-vars': 'off',            // 允许未使用变量
      '@typescript-eslint/no-empty-function': 'off',         // 允许空函数
      '@typescript-eslint/no-this-alias': 'off',             // 允许 this 别名
      '@typescript-eslint/no-empty-object-type': 'off',      // 允许 {}
      '@typescript-eslint/no-unused-expressions': 'off',     // 允许未使用的表达式
      '@typescript-eslint/ban-ts-comment': 'off',            // 允许 @ts-ignore
      '@typescript-eslint/no-non-null-assertion': 'off',     // 允许 ! 断言
      '@typescript-eslint/no-inferrable-types': 'off',       // 允许显式类型声明
      '@typescript-eslint/no-require-imports': 'off',        // 允许 require

      // ========== Vue 规则大幅放宽 ==========
      'vue/multi-word-component-names': 'off',               // 组件名不强制多个单词
      'vue/valid-define-props': 'off',                       // 不校验 defineProps
      'vue/no-v-model-argument': 'off',                      // 允许 v-model 参数
      'vue/block-lang': 'off',                               // 不限制 script lang
      'vue/no-mutating-props': 'off',                        // 允许修改 props
      'vue/attribute-hyphenation': 'off',                    // 属性名不强制格式
      'vue/v-on-event-hyphenation': 'off',                   // 事件名不强制格式

      // ========== 其他 ==========
      'prefer-rest-params': 'off',                           // 允许 arguments
      'no-console': 'off',                                   // 允许 console
      'no-debugger': 'off',                                  // 允许 debugger

      // ========== prettier 保持（可选，也可关闭）==========
      'prettier/prettier': 'off',                            // 关闭 prettier 校验（可选）
    }
  }
);
