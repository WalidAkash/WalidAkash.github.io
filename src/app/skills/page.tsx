import type { Metadata } from 'next';

import { RedirectStub, redirectMetadata } from '@/components/seo/redirect-stub';

export const metadata: Metadata = redirectMetadata('/work', 'Work');

export default function SkillsPage() {
  return <RedirectStub to="/work" label="Work" />;
}
