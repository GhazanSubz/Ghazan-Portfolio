import { useEffect } from 'react';
import { profile } from '../data/profile';

/** Sets a descriptive document title per page (helps SEO, tabs and screen readers). */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : `${profile.name} - ${profile.role}`;
  }, [title]);
}
