// Single source for the Pipewrench Field Lab name and copy.
// localStorage keys elsewhere keep their original "publicworks-ai-*" names so saved progress survives the rebrand.
export const BRAND = {
  product: 'Pipewrench',
  component: 'Field Lab',
  name: 'Pipewrench Field Lab',
  assistant: 'Pipewrench AI',
  tagline: 'Hands-on AI training for public works and wastewater crews',
  productUrl: process.env.NEXT_PUBLIC_PIPEWRENCH_URL || '',
};

export const MODULES = [
  { href: '/workspace', label: 'Practice library' },
  { href: '/workspace/advanced', label: 'Field Workspace' },
  { href: '/practice', label: 'Simulator' },
  { href: '/ops', label: 'Field Ops' },
  { href: '/quest', label: 'AI Quest' },
  { href: '/game', label: 'Academy' },
  { href: '/training', label: 'Original training' },
];
