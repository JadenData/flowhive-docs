import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  main: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/overview',
        'getting-started/quickstart',
      ],
    },
    {
      type: 'category',
      label: 'Workspaces & Projects',
      items: [
        'workspaces/overview',
      ],
    },
    {
      type: 'category',
      label: 'Agents & Skills',
      items: [
        'agents/overview',
      ],
    },
    {
      type: 'category',
      label: 'Research & Deep Search',
      items: [
        'research/overview',
      ],
    },
    {
      type: 'category',
      label: 'Knowledge Bases',
      items: [
        'knowledge-bases/overview',
      ],
    },
    {
      type: 'category',
      label: 'Workflows & Automations',
      items: [
        'workflows/overview',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: [
        'integrations/overview',
      ],
    },
    {
      type: 'category',
      label: 'Billing & Credits',
      items: [
        'billing/credits-and-pricing',
      ],
    },
    {
      type: 'category',
      label: 'Security & Compliance',
      items: [
        'security/overview',
      ],
    },
    {
      type: 'category',
      label: 'Tutorials & Examples',
      items: [
        'tutorials/first-automation',
      ],
    },
    {
      type: 'category',
      label: 'Changelog',
      items: [
        'changelog/2025-09',
      ],
    },
    {
      type: 'category',
      label: 'FAQ & Glossary',
      items: [
        'faq-glossary/faq',
        'faq-glossary/glossary',
      ],
    },
  ],
};

export default sidebars;
