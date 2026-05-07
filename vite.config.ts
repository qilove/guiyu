import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
// 引入图片压缩插件
import imagemin from 'vite-plugin-imagemin';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    base: env.VITE_APP_CONTEXT_PATH || '/',
    plugins: [
      vue(),
      imagemin({
        // 压缩类型
        gifsicle: {
          optimizationLevel: 3, // GIF压缩级别，1-3，数字越大压缩率越高
          interlaced: true // 隔行扫描
        },
        optipng: {
          optimizationLevel: 5 // PNG压缩级别，0-7
        },
        mozjpeg: {
          quality: 80, // JPEG质量，0-100，数字越小压缩率越高
          progressive: true // 渐进式JPEG
        },
        pngquant: {
          quality: [0.7, 0.8], // PNG量化质量，范围0-1
          speed: 4 // 压缩速度，1-10，数字越快质量越低
        },
        // 支持的文件类型
        svgo: {
          plugins: [
            {
              name: 'removeViewBox',
              active: false // 不移除viewBox
            },
            {
              name: 'removeEmptyAttrs',
              active: true // 移除空属性
            }
          ]
        },
        // 过滤规则，只处理哪些文件
        filter: (file) => {
          // 排除 node_modules 目录
          if (file.includes('node_modules')) {
            return false;
          }
          // 只压缩图片文件
          return /\.(jpe?g|png|gif|tiff|webp|svg|avif)$/i.test(file);
        },
        // 可选：控制台输出压缩结果
        verbose: true,
        // 可选：仅在构建时启用（开发环境禁用）
        // disable: mode !== 'production'
        disable: true  // 始终启用压缩
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_APP_PORT) || 3000,
      open: true,
      proxy: {
        [env.VITE_APP_BASE_API]: {
          target: env.VITE_APP_BASE_API,
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp('^' + env.VITE_APP_BASE_API), '')
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' }
      }
    },
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'axios',
        '@vueuse/core',
        'echarts',
        'vue-i18n',
        '@ionic/vue',
        '@ionic/vue-router'
      ]
    },
    build: {
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('vue') || id.includes('@vue') || id.includes('vue-router') || id.includes('pinia')) {
                return 'vue-core';
              }
              if (id.includes('@ionic')) {
                return 'ionic';
              }
              if (id.includes('echarts')) {
                return 'echarts';
              }
              return 'vendor';
            }
          },
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]'
        }
      },
      minify: 'terser',
      terserOptions: {
        compress: {
          // drop_console: mode === 'production', // 生产环境移除 console
          drop_debugger: true
        }
      },
      sourcemap: false
    }
  };
});


// import { defineConfig, loadEnv } from 'vite';
// import vue from '@vitejs/plugin-vue';
// import path from 'path';
// // 引入图片压缩插件
// import imagemin from 'vite-plugin-imagemin';
//
// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd());
//
//   return {
//     base: env.VITE_APP_CONTEXT_PATH || '/',
//     plugins: [vue(),
//       imagemin({
//         // 压缩类型
//         gifsicle: {
//           optimizationLevel: 3, // GIF压缩级别，1-3，数字越大压缩率越高
//           interlaced: true // 隔行扫描
//         },
//         optipng: {
//           optimizationLevel: 5 // PNG压缩级别，0-7
//         },
//         mozjpeg: {
//           quality: 80, // JPEG质量，0-100，数字越小压缩率越高
//           progressive: true // 渐进式JPEG
//         },
//         pngquant: {
//           quality: [0.7, 0.8], // PNG量化质量，范围0-1
//           speed: 4 // 压缩速度，1-10，数字越快质量越低
//         },
//         // 支持的文件类型
//         svgo: {
//           plugins: [
//             {
//               name: 'removeViewBox',
//               active: false // 不移除viewBox
//             },
//             {
//               name: 'removeEmptyAttrs',
//               active: true // 移除空属性
//             }
//           ]
//         },
//         // 过滤规则，只处理哪些文件
//         include: /\.(jpe?g|png|gif|tiff|webp|svg|avif)$/i,
//         // 排除node_modules
//         exclude: /node_modules/
//       })],
//     resolve: {
//       alias: {
//         '@': path.resolve(__dirname, './src')
//       },
//       extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
//     },
//     server: {
//       host: '0.0.0.0',
//       port: Number(env.VITE_APP_PORT) || 3000,
//       open: true,
//       proxy: {
//         // |http://localhost:8088
//         [env.VITE_APP_BASE_API]: {
//           target: env.VITE_APP_BASE_API,
//           // target: 'https://app.willtell.cc/test-api',
//           changeOrigin: true,
//           ws: true,
//           rewrite: (path) => path.replace(new RegExp('^' + env.VITE_APP_BASE_API), '')
//         }
//       }
//     },
//     css: {
//       preprocessorOptions: {
//         scss: { api: 'modern-compiler' }
//       }
//     },
//     optimizeDeps: {
//       include: [
//         'vue',
//         'vue-router',
//         'pinia',
//         'axios',
//         '@vueuse/core',
//         'echarts',
//         'vue-i18n',
//         '@ionic/vue',
//         '@ionic/vue-router'
//       ]
//     },
//     build: {
//       // 提高警告阈值到 2000KB（2MB）
//       chunkSizeWarningLimit: 2000,
//
//       rollupOptions: {
//         output: {
//           // 更精细的 chunk 拆分策略
//           manualChunks(id) {
//             // node_modules 里的依赖
//             if (id.includes('node_modules')) {
//               // Vue 核心全家桶
//               if (id.includes('vue') || id.includes('@vue') || id.includes('vue-router') || id.includes('pinia')) {
//                 return 'vue-core';
//               }
//
//               // Ionic 相关
//               if (id.includes('@ionic')) {
//                 return 'ionic';
//               }
//
//               // ECharts 单独拆出来（通常比较大）
//               if (id.includes('echarts')) {
//                 return 'echarts';
//               }
//
//               // 其他第三方库
//               return 'vendor';
//             }
//
//             // 你自己的代码可以按页面拆分（可选）
//             // if (id.includes('src/views')) {
//             //   if (id.includes('Home')) return 'home';
//             //   if (id.includes('Login')) return 'login';
//             // }
//           },
//
//           // 更清晰的文件命名（可选）
//           chunkFileNames: 'assets/[name]-[hash].js',
//           entryFileNames: 'assets/[name]-[hash].js',
//           assetFileNames: 'assets/[name]-[hash].[ext]'
//         }
//       },
//
//       // 生产环境优化（可选）
//       minify: 'terser',
//       terserOptions: {
//         compress: {
//        // 去掉 console   drop_console: true,
//           drop_debugger: true  // 去掉 debugger
//         }
//       },
//
//       // 生成 sourcemap（生产环境建议关闭）
//       sourcemap: false
//     }
//   };
// });
