// runs before the page draws, so a saved light theme never flashes dark first.
try {
  if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.mode = 'light';
} catch {}
