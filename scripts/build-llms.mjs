/**
 * Builds dist/llms.txt from app/public/llms.txt plus projects.js.
 *
 * WHY THE PROJECT LIST IS GENERATED
 * ---------------------------------------------------------------
 * llms.txt used to be written entirely by hand. By November 2026 it listed
 * four older projects and none of the three featured ones, because nothing
 * reminded anyone to update it when projects.js changed. This is the same
 * drift problem the structured data had, solved the same way: the list is
 * derived from the file the page itself renders from.
 *
 * WHY EVERY PROJECT IS A LINK
 * ---------------------------------------------------------------
 * The llms.txt format (https://llmstxt.org) lists resources as Markdown links
 * under H2 sections: `- [Title](url): notes`. A file of bare URLs and prose
 * parses as having no resources at all — Lighthouse's Agentic Browsing check
 * failed it with "File does not appear to contain any links."
 *
 * Called by app/prerender.js. Throws, failing the build, if the marker is
 * missing, so llms.txt can never ship without its project list.
 */
import { SITE_URL } from '../app/src/data/seo.js';
import { projects } from '../app/src/data/projects.js';
import { PACKAGES_SEO, packages, modules, care, formatINR } from '../app/src/data/packagesData.js';

export const MARKER = '<!-- projects: generated at build time from app/src/data/projects.js -->';
export const PACKAGES_MARKER = '<!-- packages: generated at build time from app/src/data/packagesData.js -->';

const oneLine = (s) => s.replace(/\s+/g, ' ').trim();

/** One Markdown list item per project, in the order the Work section shows them. */
export function projectList() {
  return projects
    .map((p) => {
      const href = p.liveUrl || p.githubUrl || `${SITE_URL}/#work`;
      const parts = [oneLine(p.description), `Built with ${p.tech.join(', ')}.`];
      if (p.liveUrl && p.githubUrl) parts.push(`[Source code](${p.githubUrl}).`);
      if (p.status === 'In development') parts.push('In active development.');
      return `- [${oneLine(p.title)}](${href}): ${parts.join(' ')}`;
    })
    .join('\n');
}

/** The website packages, with prices, linking to /packages. Same source as the page. */
export function packageList() {
  const url = `${SITE_URL}${PACKAGES_SEO.path}`;
  const lines = packages.map(
    (p) =>
      `- [${p.name} website package — from ${formatINR(p.price)}](${url}#packages): ${p.bestFor} ${p.features.join('; ')}. Delivery in ${p.delivery}.`
  );
  lines.push(
    `- [Business modules for the Advanced package](${url}): ${modules.items.map((m) => `${m.name} (${m.body.replace(/\.$/, '')})`).join('; ')}.`
  );
  lines.push(
    `- [Website maintenance plans](${url}): ${care.plans.map((c) => `${c.name} ${formatINR(c.price)}/${c.period}`).join(', ')}.`
  );
  return lines.join('\n');
}

export function buildLlmsTxt(template) {
  for (const marker of [MARKER, PACKAGES_MARKER]) {
    if (!template.includes(marker)) {
      throw new Error(`marker not found in app/public/llms.txt — expected the line:\n  ${marker}`);
    }
  }
  return template.replace(MARKER, () => projectList()).replace(PACKAGES_MARKER, () => packageList());
}
