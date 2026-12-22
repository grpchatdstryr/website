// everything the search box can find, built from the same files as the pages.
// it's a script and not json, so the security policy can keep blocking all fetches.
import { getCollection } from 'astro:content';
import { tagIds, tags, type TagId } from '../data/tags';
import { hobbies } from '../data/hobbies';
import { tabs } from '../data/site';

type Item = { title: string; kind: string; url: string; more?: string };
const names = (ids: readonly TagId[]) => ids.map((id) => tags[id].label).join(' ');

export async function GET() {
  const byOrder = (a: any, b: any) => a.data.order - b.data.order;
  const projects = (await getCollection('projects')).sort(byOrder);
  const jobs = (await getCollection('jobs')).sort(byOrder);
  const certs = (await getCollection('certs')).sort(byOrder);
  const tools = await getCollection('tools');
  const items: Item[] = [
    ...tabs.map((t) => ({ title: t.label, kind: 'Page', url: t.href })),
    ...projects.map((p) => ({ title: p.data.title, kind: 'Project', url: `/projects/${p.id}/`, more: `${p.data.line} ${p.data.tools.join(' ')} ${names(p.data.tags)}` })),
    ...jobs.map((j) => ({ title: `${j.data.title}, ${j.data.company}`, kind: 'Job', url: '/experience/', more: `work ${names(j.data.tags)} ${j.body ?? ''}` })),
    { title: 'Liberty University degree', kind: 'Education', url: '/experience/', more: 'college school information technology data networking security gpa' },
    ...certs.map((c) => ({ title: `${c.data.issuer} ${c.data.name}`, kind: 'Cert', url: '/certs/', more: `certification ${names(c.data.tags)}` })),
    ...tagIds.map((id) => ({ title: tags[id].label, kind: 'Topic', url: `/tags/${id}/` })),
    ...tools.flatMap((row) => row.data.tools.map((tool) => ({ title: tool, kind: 'Tool', url: `/tags/${row.id}/`, more: tags[row.id as TagId].label }))),
    ...hobbies.map((h) => ({ title: h.name, kind: 'Hobby', url: '/about/', more: h.text })),
  ];
  return new Response(`window.searchIndex = ${JSON.stringify(items)};\n`, { headers: { 'Content-Type': 'text/javascript' } });
}
