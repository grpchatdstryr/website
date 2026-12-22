// packs the built site into one page, for testing it as a claude artifact. the real site doesn't use this.
// every page becomes a section, and links switch between them with a #name.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist-artifact';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
const read = (f) => readFileSync(join('dist', f), 'utf8');
const files = readdirSync('dist', { recursive: true }).filter((f) => (f.endsWith('index.html') || f === '404.html') && !f.includes('resume'));
const name = (path) => path.replace(/^\/|\/$/g, '').replaceAll('/', '-') || 'home';

const local = (html) =>
  html
    .replace(/<a ([^>]*)data-resume([^>]*)>/g, (_, a, b) => `<a ${a}${b}>`.replace(/href="[^"]*"/, 'href="#resume"').replace(/ download/, ''))
    .replaceAll('Download resume', 'View resume')
    .replace(/href="\/[^"#]*#([^"]+)"/g, 'href="#$1"')
    .replace(/href="(\/(?:[\w-]+\/)*)"/g, (_, p) => `href="#${name(p)}"`)
    .replace(/(src|href)="\/(img|fonts)\//g, '$1="$2/');

const home = read('index.html');
const css = readdirSync('dist/_astro').filter((f) => f.endsWith('.css') && home.includes(f)).map((f) => read(`_astro/${f}`)).join('\n');
const sections = files.map((f) => {
  const html = read(f);
  const id = name(f.replace('index.html', '').replace('404.html', 'not-found'));
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)[1];
  return `<div data-page="${id}" data-title="${html.match(/<title>(.*?)<\/title>/)[1]}"${id === 'home' ? '' : ' hidden'}>${local(main).replaceAll('<h2 id="', `<h2 id="${id}-`)}</div>`;
});
sections.push('<div data-page="resume" hidden><h1>Resume</h1><p class="lead">On the real site this button downloads a one-page PDF.</p><iframe class="paper" src="resume.html" title="Nathan Patrick resume"></iframe></div>');
const index = JSON.parse(read('search-index.js').replace(/^window\.searchIndex = |;\s*$/g, '')).map((item) => ({ ...item, url: `#${name(item.url)}` }));
const header = local(home.match(/<header class="top">[\s\S]*?<\/header>/)[0]);
const footer = local(home.match(/<footer>[\s\S]*<\/footer>/)[0]);

writeFileSync(join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>Nathan Patrick website</title>
<meta name="claude:search" content="A working preview of a personal portfolio website: home, experience, projects, certifications and about pages, with write-ups for each project. Simple, one narrow column, dark charcoal by default with a light mode button and blue links, in the style of a markdown note.">
<meta name="theme-color" content="#1b1c1e">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${css.replaceAll('/fonts/', 'fonts/')}
[data-page][hidden] { display: none; }
.paper { width: 100%; height: 72rem; border: 0; border-radius: 9px; background: #fff; margin-top: 2rem; }
@media (max-width: 34rem) { .paper { height: 98rem; } }</style><script>${read('theme.js')}</script></head>
<body>${header}<main id="content" class="wrap">${sections.join('\n')}</main>${footer}
<script>window.searchIndex = ${JSON.stringify(index)};
${read('site.js')}
${read('search.js')}
{
  const pages = [...document.querySelectorAll('[data-page]')];
  const show = () => {
    const id = decodeURIComponent(location.hash.slice(1)) || 'home';
    const spot = document.getElementById(id);
    const page = pages.find((p) => p.dataset.page === id) ?? spot?.closest('[data-page]') ?? pages.find((p) => p.dataset.page === 'not-found');
    for (const p of pages) p.hidden = p !== page;
    for (const a of document.querySelectorAll('.top nav a')) {
      const to = a.getAttribute('href').slice(1);
      if (page.dataset.page === to || page.dataset.page.startsWith(to + '-')) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    document.querySelector('.menu').open = false;
    if (spot) spot.scrollIntoView({ behavior: 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('hashchange', () => (document.startViewTransition && !calm ? document.startViewTransition(show) : show()));
  show();
}
</script></body></html>`);

const resumeCss = readdirSync('dist/_astro').filter((f) => f.endsWith('.css') && read('resume/index.html').includes(f)).map((f) => read(`_astro/${f}`)).join('\n');
writeFileSync(join(out, 'resume.html'), read('resume/index.html')
  .replace(/<link[^>]*>/g, '')
  .replace('</head>', `<style>${resumeCss.replaceAll('/fonts/', 'fonts/')}</style></head>`));
for (const d of ['img', 'fonts']) cpSync(join('dist', d), join(out, d), { recursive: true });
rmSync(join(out, 'fonts/OFL.txt'), { force: true });
console.log(`${files.length} pages packed into ${out}/`);
