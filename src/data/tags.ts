import Shield from '@lucide/astro/icons/shield';
import Cloud from '@lucide/astro/icons/cloud';
import Server from '@lucide/astro/icons/server';
import Network from '@lucide/astro/icons/network';
import Workflow from '@lucide/astro/icons/workflow';
import Terminal from '@lucide/astro/icons/terminal';

// keep this list short. too many tags = buzzword wall
export const tags = {
  cybersecurity: { label: 'Cybersecurity', icon: Shield },
  cloud: { label: 'Cloud', icon: Cloud },
  infrastructure: { label: 'Infrastructure', icon: Server },
  networking: { label: 'Networking', icon: Network },
  automation: { label: 'Automation', icon: Workflow },
  linux: { label: 'Linux', icon: Terminal },
} as const;

export type TagId = keyof typeof tags;
export const tagIds = Object.keys(tags) as [TagId, ...TagId[]];
