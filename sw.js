// Offline-Speicher: App, Icons und Klang-Samples werden lokal gehalten, damit SCALE SYLLABUS auch ohne Netz startet.
const CACHE = 'scale-syllabus-v11';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const SOUNDS = ['./sounds/rhodes/48.mp3', './sounds/rhodes/49.mp3', './sounds/rhodes/50.mp3', './sounds/rhodes/51.mp3', './sounds/rhodes/52.mp3', './sounds/rhodes/53.mp3', './sounds/rhodes/54.mp3', './sounds/rhodes/55.mp3', './sounds/rhodes/56.mp3', './sounds/rhodes/57.mp3', './sounds/rhodes/58.mp3', './sounds/rhodes/59.mp3', './sounds/rhodes/60.mp3', './sounds/rhodes/61.mp3', './sounds/rhodes/62.mp3', './sounds/rhodes/63.mp3', './sounds/rhodes/64.mp3', './sounds/rhodes/65.mp3', './sounds/rhodes/66.mp3', './sounds/rhodes/67.mp3', './sounds/rhodes/68.mp3', './sounds/rhodes/69.mp3', './sounds/rhodes/70.mp3', './sounds/rhodes/71.mp3', './sounds/rhodes/72.mp3', './sounds/rhodes/73.mp3', './sounds/rhodes/74.mp3', './sounds/rhodes/75.mp3', './sounds/rhodes/76.mp3', './sounds/rhodes/77.mp3', './sounds/rhodes/78.mp3', './sounds/rhodes/79.mp3', './sounds/rhodes/80.mp3', './sounds/rhodes/81.mp3', './sounds/rhodes/82.mp3', './sounds/rhodes/83.mp3', './sounds/rhodes/84.mp3', './sounds/piano/48.mp3', './sounds/piano/49.mp3', './sounds/piano/50.mp3', './sounds/piano/51.mp3', './sounds/piano/52.mp3', './sounds/piano/53.mp3', './sounds/piano/54.mp3', './sounds/piano/55.mp3', './sounds/piano/56.mp3', './sounds/piano/57.mp3', './sounds/piano/58.mp3', './sounds/piano/59.mp3', './sounds/piano/60.mp3', './sounds/piano/61.mp3', './sounds/piano/62.mp3', './sounds/piano/63.mp3', './sounds/piano/64.mp3', './sounds/piano/65.mp3', './sounds/piano/66.mp3', './sounds/piano/67.mp3', './sounds/piano/68.mp3', './sounds/piano/69.mp3', './sounds/piano/70.mp3', './sounds/piano/71.mp3', './sounds/piano/72.mp3', './sounds/piano/73.mp3', './sounds/piano/74.mp3', './sounds/piano/75.mp3', './sounds/piano/76.mp3', './sounds/piano/77.mp3', './sounds/piano/78.mp3', './sounds/piano/79.mp3', './sounds/piano/80.mp3', './sounds/piano/81.mp3', './sounds/piano/82.mp3', './sounds/piano/83.mp3', './sounds/piano/84.mp3'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => c.addAll(SOUNDS).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    // Seite: zuerst Netz (für Updates), ohne Netz aus dem Speicher
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Übrige Dateien, Samples und Schriften: sofort aus dem Speicher, im Hintergrund aktualisieren
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
