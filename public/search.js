// the search box. opens from the top bar, with "/" or with ctrl k (cmd k on a mac).
{
  const dialog = document.querySelector('dialog.search');
  const box = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const none = dialog.querySelector('.none');
  let active = 0;

  // the list of things to find loads the first time someone searches, not on every visit
  const load = () => new Promise((done) => {
    if (window.searchIndex) return done();
    const script = document.createElement('script');
    script.src = '/search-index.js';
    script.onload = script.onerror = done;
    document.head.append(script);
  });

  const score = (item, words) => {
    const title = item.title.toLowerCase();
    const all = `${title} ${item.kind} ${item.more ?? ''}`.toLowerCase();
    let total = 0;
    for (const word of words) {
      if (title.startsWith(word)) total += 4;
      else if (title.includes(` ${word}`)) total += 3;
      else if (title.includes(word)) total += 2;
      else if (all.includes(word)) total += 1;
      else return 0;
    }
    return total;
  };

  const mark = (next) => {
    const rows = [...list.children];
    active = rows.length ? (next + rows.length) % rows.length : 0;
    rows.forEach((row, i) => row.setAttribute('aria-selected', String(i === active)));
    if (rows[active]) {
      box.setAttribute('aria-activedescendant', rows[active].id);
      rows[active].scrollIntoView({ block: 'nearest' });
    } else box.removeAttribute('aria-activedescendant');
  };

  const draw = () => {
    const items = window.searchIndex ?? [];
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    const found = words.length
      ? items.map((item) => [score(item, words), item]).filter(([s]) => s).sort((a, b) => b[0] - a[0]).map(([, item]) => item).slice(0, 8)
      : items.filter((item) => item.kind === 'Page' || item.kind === 'Project');
    list.replaceChildren(...found.map((item, i) => {
      const row = document.createElement('li');
      row.id = `result-${i}`;
      row.setAttribute('role', 'option');
      const link = document.createElement('a');
      link.href = item.url;
      link.tabIndex = -1;
      const kind = document.createElement('span');
      kind.textContent = item.kind;
      link.append(item.title, kind);
      row.append(link);
      return row;
    }));
    none.hidden = found.length > 0;
    none.textContent = found.length ? '' : `Nothing found for "${box.value.trim()}". Try a tool, a cert or a project.`;
    mark(0);
  };

  const open = async () => {
    if (dialog.open) return;
    box.value = '';
    dialog.showModal();
    await load();
    draw();
  };

  for (const button of document.querySelectorAll('[data-find]')) {
    button.hidden = false;
    button.addEventListener('click', open);
  }
  box.addEventListener('input', draw);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') mark(active + 1);
    else if (event.key === 'ArrowUp') mark(active - 1);
    else if (event.key === 'Escape') dialog.close(); // without this, the first press only clears the text
    else if (event.key === 'Enter') list.children[active]?.querySelector('a').click();
    else return;
    event.preventDefault();
  });
  list.addEventListener('pointermove', (event) => {
    const row = event.target.closest('li');
    if (row && row.getAttribute('aria-selected') !== 'true') mark([...list.children].indexOf(row));
  });
  // a click on a result, or outside the box, closes it
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('a')) dialog.close();
  });
  addEventListener('keydown', (event) => {
    const typing = event.target.closest?.('input, textarea');
    const k = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
    if (!k && (event.key !== '/' || typing || event.ctrlKey || event.metaKey || event.altKey)) return;
    event.preventDefault();
    open();
  });
}
