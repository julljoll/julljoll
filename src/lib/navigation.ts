import type { PageTab } from '@/components/organisms/PageHeader.astro';
import { getMessages, localizedPath, type Locale } from '@/lib/i18n';
import { withBase } from '@/lib/paths';

export type MainTabKey = 'overview' | 'projects' | 'about' | 'blog';

export function getMainTabs(locale: Locale, active: MainTabKey): PageTab[] {
  const message = getMessages(locale);
  return [
    { label: message.navOverview, href: withBase(localizedPath('/', locale)), active: active === 'overview' },
    { label: message.projects, href: withBase(localizedPath('/projects/', locale)), active: active === 'projects' },
    { label: message.about, href: withBase(localizedPath('/experience/', locale)), active: active === 'about' },
    { label: message.blog, href: withBase(localizedPath('/blog/', locale)), active: active === 'blog' },
  ];
}
