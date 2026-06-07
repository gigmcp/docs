import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: "Gig'MCP",
  tagline: 'The security-first MCP gateway. Sandboxed servers, credentials that never leave your control.',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.gigmcp.dev',
  baseUrl: '/',

  organizationName: 'gigmcp',
  projectName: 'docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/gigmcp/docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/banner-dark.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Gig'MCP",
      logo: {
        alt: "Gig'MCP logo",
        src: 'img/mark-light.svg',
        srcDark: 'img/mark-dark.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/docs/registry/overview',
          label: 'Registry',
          position: 'left',
        },
        {
          href: 'https://github.com/gigmcp/gigmcp',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started/overview'},
            {label: 'Architecture', to: '/docs/architecture/system-overview'},
            {label: 'Registry', to: '/docs/registry/overview'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Gateway', href: 'https://github.com/gigmcp/gigmcp'},
            {label: 'Registry', href: 'https://github.com/gigmcp/registry'},
            {label: 'Contributing', to: '/docs/contributing/submitting-a-server'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'MCP Specification', href: 'https://modelcontextprotocol.io'},
            {label: 'FAQ', to: '/docs/reference/faq'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} the Gig'MCP™ contributors. Licensed under AGPL-3.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'docker', 'go', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
