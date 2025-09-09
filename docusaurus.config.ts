import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Flowhive Docs',
  tagline: 'Documentation for Flowhive',
  favicon: '/img/flowhive_favicon.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://JadenData.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: process.env.NODE_ENV === 'development' ? '/' : '/flowhive-docs/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'JadenData', // Usually your GitHub org/user name.
  projectName: 'flowhive-docs', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.ts'),
          remarkPlugins: [require('remark-gfm')],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/JadenData/flowhive-docs/edit/main/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: ['@docusaurus/theme-mermaid'],

  themeConfig: {
    // Replace with your project's social card
    image: '/img/flowhive_logo_full.png',
    navbar: {
      title: 'Flowhive Docs',
      logo: {
        alt: 'Flowhive Logo',
        src: '/img/flowhive_logo_full.png', // Dark logo for light mode
        srcDark: '/img/flowhive_logo_white.png', // White logo for dark mode
        height: 32,
        width: 'auto',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://flowhive.ai',
          label: 'Flowhive',
          position: 'right',
        },
        {
          href: 'https://github.com/JadenData/flowhive-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Legal',
          items: [
            {
              label: 'Imprint',
              href: 'https://flowhive.ai/imprint',
            },
            {
              label: 'Privacy Policy',
              href: 'https://flowhive.ai/privacy',
            },
            {
              label: 'Terms of Service',
              href: 'https://flowhive.ai/terms',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Flowhive. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    mermaid: {
      theme: { light: 'default', dark: 'dark' },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

