// Measures visits: which pages, how long each was on screen, and the site the visitor came from.
// No cookies, names or IP addresses. The visit id is random and is gone when the tab closes.
// Where the data goes: visits/README.md
(() => {
  const to = document.currentScript.dataset.to;
  const params = new URLSearchParams(location.search);

  // Opening the site once with ?me=1 stops counting this browser. ?me=0 starts it again.
  let mine = false;
  try {
    if (params.get('me') === '1') localStorage.setItem('visits-off', '1');
    if (params.get('me') === '0') localStorage.removeItem('visits-off');
    mine = localStorage.getItem('visits-off') === '1';
  } catch {}
  const note = document.getElementById('visits-note');
  if (mine && note) note.textContent = 'Visits from this browser are not counted.';

  const live = location.hostname === 'taona89.github.io';
  if (!to || !live || mine || navigator.webdriver || navigator.globalPrivacyControl) return;

  const id = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
  let visit = {};
  try {
    visit = JSON.parse(sessionStorage.getItem('visit')) || {};
  } catch {}
  if (!visit.id) {
    let from = params.get('from') || '';
    try {
      const host = new URL(document.referrer).hostname;
      if (!from && host !== location.hostname) from = host;
    } catch {}
    visit = { id: id(), from: from.toLowerCase().replace(/[^a-z0-9.-]/g, '').slice(0, 60) };
    try {
      sessionStorage.setItem('visit', JSON.stringify(visit));
    } catch {}
  }

  const view = id();
  const page = location.pathname.replace(/^\/SDET-SOLUTIONS-SITE/i, '').replace(/index\.html$/, '').replace(/(.)\/$/, '$1') || '/';
  const device = matchMedia('(pointer: coarse)').matches ? 'phone or tablet' : 'computer';

  // Only time with the page on screen counts, so a forgotten tab does not look like a long visit
  let shown = 0;
  let since = document.visibilityState === 'visible' ? performance.now() : null;
  let sent = -1;
  const send = () => {
    const seconds = Math.round((shown + (since === null ? 0 : performance.now() - since)) / 1000);
    if (seconds < 1 || seconds === sent) return;
    sent = seconds;
    navigator.sendBeacon(to, JSON.stringify({ visit: visit.id, view, page, seconds, from: visit.from, device }));
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      since = performance.now();
    } else if (since !== null) {
      shown += performance.now() - since;
      since = null;
      send();
    }
  });
  setTimeout(send, 3000); // so a visit counts even if the browser is closed abruptly
})();
