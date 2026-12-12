import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { emotions } from '../lib/discovery.js';
import { LICENSE_URL, otherSites } from '../lib/identity.js';

const clean = (value: string) => value.replace(/\s+/g, ' ').trim().replace(/[.!\s]+$/, '');
const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? 's' : ''}`;

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://stan-bouchet.eu');
  const url = (path: string) => new URL(path, base).toString();

  const settings = (await getCollection('settings'))[0]?.data;
  const title = settings?.site_title || 'Stan Bouchet Photographie';
  const photos = (await getCollection('photos')).filter((p) => p.data.status === 'published');
  const series = (await getCollection('series'))
    .filter((s) => s.data.published && s.data.status === 'published')
    .map((s) => ({ data: s.data, count: photos.filter((p) => p.data.series === s.data.slug).length }))
    .filter((s) => s.count > 0)
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? '') || a.data.name.localeCompare(b.data.name, 'fr'));

  const seriesLines = series.map(({ data, count }) => {
    const description = clean(data.description || '');
    const facts = [description, plural(count, 'photo')].filter(Boolean).join('. ');
    return `- [${data.name}](${url(`/series/${data.slug}/`)}): ${facts}.`;
  });

  const lines = [
    `# ${title}`,
    '',
    '> Portfolio de Stan Bouchet, photographe amateur : séries de voyage, de concerts, de nature et de scènes du quotidien. Photographies prises sur le terrain, aucune image générée par IA. Licence CC BY-NC-ND 4.0.',
    '',
    `Site en français. ${plural(series.length, 'série')} et ${plural(photos.length, 'photo')} publiées. Matériel : Canon 90D et iPhone 15.`,
    '',
    '## Pages principales',
    '',
    `- [Accueil](${url('/')}): sélection de photos et de séries mises en avant.`,
    `- [Séries](${url('/series/')}): toutes les séries photo publiées.`,
    `- [Photos](${url('/photos/')}): toutes les photos, filtrables par titre, série et tag.`,
    `- [Instants](${url('/instants/')}): images glanées au fil des jours, par date de publication.`,
    `- [Carte](${url('/carte/')}): lieux des prises de vue en France et dans le monde.`,
    `- [Recherche](${url('/recherche/')}): retrouver une photo par année, série, ambiance ou mot-clé.`,
    `- [Galerie en chiffres](${url('/stats/')}): statistiques et photos favorites des visiteurs.`,
    `- [Une première visite](${url('/visite/')}): court parcours à travers la galerie.`,
    `- [À propos](${url('/a-propos/')}): démarche, matériel, droits d’usage et contact.`,
    '',
    '## Séries',
    '',
    ...seriesLines,
    '',
    '## Explorer par ambiance',
    '',
    ...emotions.map((emotion: { slug: string; name: string; description: string }) =>
      `- [${emotion.name}](${url(`/explorer/${emotion.slug}/`)}): ${clean(emotion.description)}.`),
    '',
    '## Droits d’usage',
    '',
    `- [Licence CC BY-NC-ND 4.0](${LICENSE_URL}): attribution à Stan Bouchet obligatoire, pas d’usage commercial, pas de modification.`,
    '',
    '## Mes autres sites',
    '',
    ...otherSites.map((other) => `- [${other.name}](${other.url}): ${clean(other.description)}.`),
    '',
    '## Optional',
    '',
    `- [Flux RSS](${url('/rss.xml')}): nouvelles photos et séries.`,
    `- [Plan du site](${url('/sitemap.xml')}): toutes les pages publiques.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
