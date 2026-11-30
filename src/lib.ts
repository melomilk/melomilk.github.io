import { SITE } from './site.config';

// Builds links that work whether the site lives at / or /repo-name/
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const editLink = (folder: string, id: string) =>
  `${SITE.repo}/edit/${SITE.branch}/src/content/${folder}/${id}.md`;
