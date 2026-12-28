import { getCollection } from 'astro:content';
import { sitePath } from './paths';

export async function getPublishedProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((first, second) =>
    second.data.pubDate.valueOf() - first.data.pubDate.valueOf()
    || first.id.localeCompare(second.id)
  );
}

export function projectPath(id: string) {
  const segments = id.split('/').map(encodeURIComponent);
  return sitePath(`/work/${segments.join('/')}/`);
}
