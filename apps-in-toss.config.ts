import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  // 앱인토스 콘솔에 등록한 appName과 똑같아야 업로드돼요.
  appName: 'banchan-escape',
  webView: {
    bounces: false,
    pullToRefreshEnabled: false,
    overScrollMode: 'never',
    allowsBackForwardNavigationGestures: false,
    allowsInlineMediaPlayback: true,
    mediaPlaybackRequiresUserAction: false,
  },
  permissions: [],
  webBundleDir: 'dist',
});
