import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { classicTheme } from '@vuepress/theme-classic'
import { pwaPlugin } from '@vuepress/plugin-pwa'
import { searchPlugin } from '@vuepress/plugin-search'

export default defineUserConfig({
  title: '自冻 FreezeYou',
  description: '自冻 FreezeYou',
  locales: {
    /*{{@locales_content}}*/
  },
  head: [
    ['link', { rel: 'icon', href: '/assets/img/logo.svg' }],
    ['link', { rel: 'manifest', href: '/assets/manifest.json' }],
    ['meta', { name: 'theme-color', content: '#2B60FF' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['link', { rel: 'apple-touch-icon', href: `/assets/icons/apple-touch-icon-152x152.png` }],
    ['link', { rel: 'mask-icon', href: '/assets/icons/safari-pinned-tab.svg', color: '#2B60FF' }],
    ['meta', { name: 'msapplication-TileImage', content: '/assets/icons/msapplication-icon-144x144.png' }],
    ['meta', { name: 'msapplication-TileColor', content: '#000000' }],
    ['script', { src: '/assets/js/lang.min.js' }],
    ['script', { src: '/assets/js/statistics.js' }]
  ],
  bundler: viteBundler({
    viteOptions: {
      // The shared theme helper imports generated @temp modules. Keep those
      // imports inside Vite for both development and server-side rendering.
      optimizeDeps: { exclude: ['@vuepress/theme-helper'] },
      ssr: { noExternal: ['@vuepress/theme-helper'] },
      plugins: [{
        name: 'pwa-registration-ready-state',
        enforce: 'pre',
        transform(code, id) {
          // The PWA plugin loads register-service-worker dynamically. Its load
          // listener must also handle imports that finish after window.load.
          if (!id.replaceAll('\\', '/').endsWith('/register-service-worker/index.js')) return
          return code.replace(
            'waitWindowLoad = new Promise(function (resolve)',
            "waitWindowLoad = document.readyState === 'complete' ? Promise.resolve() : new Promise(function (resolve)"
          )
        },
      }],
    },
  }),
  // Recommended when using @vuepress/plugin-pwa (service worker caches assets)
  shouldPrefetch: false,
  plugins: [
    pwaPlugin({
      serviceWorkerFilename: 'service-worker.js',
      update: 'available',
      locales: {
        '/': {
          hint: 'New content is available.',
          update: 'New content is available.',
        },
        /*{{@pwa_popup_content}}*/
      },
    }),
    searchPlugin({
      locales: {
        /*{{@pwa_search_content}}*/
      },
    }),
  ],
  theme: classicTheme({
    locales: {
      /*{{@pwa_theme_config_content}}*/
    },
    navbar: false,
    sidebar: 'heading',
    sidebarDepth: 1,
    logo: '/assets/img/logo.svg',
    repo: 'https://github.com/FreezeYou/Website',
    repoLabel: 'GitHub',
    docsRepo: 'https://github.com/FreezeYou/Website',
    docsDir: 'docs',
    docsBranch: 'master',
    editLink: true,
    editLinkPattern: ':repo/edit/:branch/:path',
    contributors: false,
    lastUpdated: true,
    themePlugins: {
      activeHeaderLinks: true,
      backToTop: true,
    },
  }),
})

// Keep
function getGuideSidebar(locale, guide, changelog, faq, api) {
  return [
    {
      text: guide,
      collapsible: true,
      children: [
        `/${locale}/guide/`,
        `/${locale}/guide/warning.md`,
        `/${locale}/download/`,
        `/${locale}/guide/how-to-use.md`,
        `/${locale}/guide/enable-mroot.md`,
        `/${locale}/guide/disable-mroot.md`,
        `/${locale}/guide/schedules.md`
      ]
    },
    {
      text: faq,
      collapsible: true,
      children: [
        `/${locale}/faq/`,
        `/${locale}/faq/mroot.md`,
        `/${locale}/faq/daily.md`,
        `/${locale}/faq/schedules.md`
      ]
    },
    {
      text: api,
      collapsible: true,
      children: [
        `/${locale}/api/`,
        `/${locale}/api/uri.md`,
        `/${locale}/api/provider.md`,
        `/${locale}/api/start-activity.md`
      ]
    },
    {
      text: changelog,
      collapsible: true,
      children: [
        `/${locale}/changelog/`
      ]
    }
  ]
}
