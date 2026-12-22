// the only script on the site. first: show the email address when someone asks for it.
document.addEventListener('click', async (event) => {
  const open = event.target.closest('[data-reach]');
  if (open) {
    const panel = open.nextElementSibling;
    const address = `${open.dataset.user}@${open.dataset.domain}`;
    const link = panel.querySelector('a');
    link.href = `mailto:${address}`;
    link.textContent = address;
    panel.hidden = false;
    open.hidden = true;
    link.focus();
    return;
  }
  const copy = event.target.closest('[data-copy]');
  if (copy) {
    const label = copy.querySelector('span');
    try {
      await navigator.clipboard.writeText(copy.parentElement.querySelector('a').textContent);
      copy.classList.add('done');
      label.textContent = 'Copied';
      setTimeout(() => { copy.classList.remove('done'); label.textContent = 'Copy'; }, 2000);
    } catch {
      label.textContent = 'Press and hold the address to copy';
    }
  }
});

// light and dark button. dark is the default.
const themeButton = document.querySelector('[data-theme-button]');
const showTheme = () => {
  const light = document.documentElement.dataset.mode === 'light';
  themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f7f8f9' : '#1b1c1e');
};
themeButton.addEventListener('click', () => {
  const light = document.documentElement.dataset.mode !== 'light';
  if (light) document.documentElement.dataset.mode = 'light';
  else delete document.documentElement.dataset.mode;
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
  showTheme();
});
themeButton.hidden = false;
showTheme();

// a thin line appears under the top bar once the page has scrolled beneath it,
// and long pages get a "back to top" button in the footer.
const bar = document.querySelector('.top');
const toTop = document.querySelector('[data-top]');
const edge = () => {
  bar.classList.toggle('scrolled', scrollY > 6);
  toTop.hidden = document.documentElement.scrollHeight < innerHeight * 1.6;
};
toTop.addEventListener('click', () => scrollTo({ top: 0 }));
addEventListener('scroll', edge, { passive: true });
addEventListener('resize', edge);
edge();

// the ## beside a heading is a link to that heading. a click also copies it.
for (const heading of document.querySelectorAll('main h2')) {
  const id = heading.id || heading.closest('section[id]')?.id;
  if (!id) continue;
  const link = document.createElement('a');
  link.className = 'hash';
  link.href = `#${id}`;
  link.textContent = '##';
  link.setAttribute('aria-label', `Copy link to ${heading.textContent}`);
  link.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link.href);
      link.classList.add('done');
      setTimeout(() => link.classList.remove('done'), 1500);
    } catch {}
  });
  heading.prepend(link);
}

// the phone menu closes when you tap outside it or press escape.
const menu = document.querySelector('.menu');
document.addEventListener('click', (event) => { if (!menu.contains(event.target)) menu.open = false; });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});
