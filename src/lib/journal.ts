import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../site.config';

export async function getNotes() {
  const notes = await getCollection('journal', ({ data }) => !data.draft);
  return notes.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export function noteInfo(note: CollectionEntry<'journal'>) {
  const date = note.data.pubDate.toLocaleDateString(siteConfig.lang, {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  const minutes = Math.max(1, Math.ceil((note.body ?? '').trim().split(/\s+/).length / 220));
  return siteConfig.journal.showReadingTime ? `${date} · ${minutes} min read` : date;
}
