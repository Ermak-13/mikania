module.exports = {
  title: 'Mikania',
  tagline: 'Tools for Playwright Testing',
  url: 'https://mikania.dev',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.js',
      },
      blog: false,
      theme: {
        customCss: './src/css/custom.css',
      },
    }],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Mikania',
      items: [
        {to: '/docs/introduction', label: 'Docs', position: 'left'},
        {
          href: 'https://github.com/Ermak-13/mikania',
          position: 'right',
          className: 'header-icon-link',
          html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 5.8 5.1 5.1 0 0 0 19.9 2S18.7 1.7 16 4.5a13.4 13.4 0 0 0-7 0C6.3 1.7 5.1 2 5.1 2A5.1 5.1 0 0 0 5 5.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg><span class="header-icon-link__label">GitHub</span>',
        },
        {
          href: 'https://www.npmjs.com/package/@mikania/ai-matchers',
          position: 'right',
          className: 'header-icon-link',
          html: '<span class="header-icon-link__npm" aria-hidden="true">npm</span><span class="header-icon-link__label">npm</span>',
        },
      ],
    },
  },
};
