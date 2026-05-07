import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'apptest.willtell.com',
  appName: '归语',
  webDir: 'dist',
  cordova: {
    preferences: {
      DisableDeploy: 'true'
    }
  },
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  }
};

export default config;
