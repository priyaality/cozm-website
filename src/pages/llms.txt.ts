import type { APIRoute } from 'astro';
import { clientLogos } from '../data/logos';
import { seo } from '../data/seo';
import {
  agencyComparison,
  approachSteps,
  dayNinetyOne,
  manifesto,
  offerings,
  originals,
  philosophy,
  projectLinks,
  team,
  workProjects,
  workSlug,
} from '../data/site';
import { withBase } from '../lib/paths';

const flattenParts = (parts: string | (string | { label: string; href: string })[]): string =>
  typeof parts === 'string' ? parts : parts.map((p) => (typeof p === 'string' ? p : p.label)).join('');

/**
 * llms.txt — machine-readable studio profile for AI assistants and answer engines
 * (https://llmstxt.org). Generated directly from src/data/site.ts and src/data/seo.ts
 * so it stays aligned with the published pages.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://cozm.in');
  const abs = (path: string) => new URL(withBase(path), origin).href;

  const lines: string[] = [
    `# ${seo.siteName}`,
    '',
    `> ${seo.siteName} (${seo.legalName}) is a media studio in India that builds original content IPs — podcasts, documentaries, and video essays — for companies and creators targeting India’s top 10% (about 140 million people), and trains their in-house teams to run them independently in 90 days.`,
    '',
    `- Legal name: ${seo.legalName}`,
    `- Founder: ${team.name}`,
    `- Location: ${seo.address.addressLocality}, ${seo.address.addressRegion}, India`,
    `- Website: ${abs('/')}`,
    `- Contact: ${seo.email} | ${abs('/contact/')}`,
    '',
    '## Pages',
    '',
    `- [Home](${abs('/')}): Studio overview, client partners, featured shows, and five core service offerings.`,
    `- [Featured Work](${abs('/work/')}): Client podcasts, documentaries, and YouTube channels built with COZM.`,
    `- [Approach](${abs('/approach/')}): The 90-day IP creation, hiring, and in-house capability handover model, plus a typical agency vs COZM comparison.`,
    `- [COZM Originals](${abs('/originals/')}): Original podcasts and documentary series 100% owned by COZM.`,
    `- [About](${abs('/about/')}): Why COZM exists, our four editorial principles, and founder Palash Kulkarni’s background.`,
    `- [Contact](${abs('/contact/')}): Direct email, WhatsApp, LinkedIn, and X channels to reach Palash Kulkarni.`,
    '',
    '## Services',
    '',
    ...offerings.map((o) => {
      const name = o.name.replace(/\n/g, ' ');
      const title = o.subtitle ? `${name} (${o.subtitle})` : name;
      const clients = o.clients.map((k) => clientLogos[k].name).join(', ');
      const parts = [`- **${title}**: ${o.description}`];
      if (clients) parts.push(`Clients include: ${clients}.`);
      if (o.note) parts.push(o.note);
      return parts.join(' ');
    }),
    '',
    '## 90-Day Approach',
    '',
    'COZM’s number one deliverable is to make itself redundant in 90 days so brands own their content IP and run production in-house.',
    '',
    ...approachSteps.map((s) => `- **Day ${s.day}**: ${s.description}`),
    '',
    '### By day 90, you get',
    '',
    ...dayNinetyOne.map((item) => `- ${item}`),
    '',
    '### Typical agency vs COZM',
    '',
    ...agencyComparison.rows.map(([agency, cozm]) => `- Typical agency: ${agency} | COZM: ${cozm}`),
    '',
    '## Featured Work',
    '',
    ...workProjects.flatMap((p) => {
      const slug = workSlug(p.item.title);
      const validFacts = p.facts.filter((f) => f.value && f.value !== '—');
      const links = projectLinks(p);
      const block = [
        `### [${p.item.title}](${abs(`/work/#${slug}`)}) (${p.category})`,
        `${p.item.description} ${p.about.replace(/\n+/g, ' ')}`,
      ];
      if (validFacts.length > 0) {
        block.push(`- Facts: ${validFacts.map((f) => `${f.label}: ${f.value}`).join(' | ')}`);
      }
      if (p.credit) block.push(`- Credit: ${p.credit}`);
      if (links.length > 0) {
        block.push(`- Links: ${links.map((l) => `[${l.label}](${l.href})`).join(' | ')}`);
      }
      block.push('');
      return block;
    }),
    '## COZM Originals',
    '',
    ...originals.flatMap((o) => {
      const status = o.comingSoon ? ' — Coming soon' : '';
      const block = [`### ${o.title} (${o.category}${status})`, [o.description, o.about].filter(Boolean).join(' ')];
      if (o.facts.length > 0) {
        block.push(`- Facts: ${o.facts.map((f) => `${f.label}: ${f.value}`).join(' | ')}`);
      }
      if (o.links && o.links.length > 0) {
        block.push(`- Links: ${o.links.map((l) => `[${l.label}](${l.href})`).join(' | ')}`);
      }
      block.push('');
      return block;
    }),
    '## Why COZM Exists & Philosophy',
    '',
    ...manifesto.body.map((p) => flattenParts(p)),
    '',
    ...philosophy.map((p) => `- **${p.title}**: ${p.description}`),
    '',
    '## Founder',
    '',
    ...team.bio.map((p) => flattenParts(p)),
    '',
    `- X: ${team.social.x}`,
    `- LinkedIn: ${team.social.linkedin}`,
    `- Substack: ${team.social.substack}`,
    `- Email: mailto:${seo.email}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
