// Almacenamiento local compartido (página y service worker). El texto original nunca se modifica.
const DB_NAME = 'sala-ia', STORE = 'messages';
function openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
function tx(db, mode, fn) {
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode), s = t.objectStore(STORE);
    const req = fn(s);
    t.oncomplete = () => res(req && req.result);
    t.onerror = () => rej(t.error);
  });
}
async function hashText(t) {
  const norm = t.replace(/\r\n/g, '\n').trim();
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(norm));
  return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
}
// Guarda un mensaje compartido. Si ya existe (mismo texto), no lo duplica.
async function saveShared({ title = '', text = '', url = '' }) {
  let body = text;
  if (!body && title) body = title;
  if (url && !body.includes(url)) body += (body ? '\n\n' : '') + url;
  if (!body.trim()) throw new Error('vacio');
  const id = await hashText(body), db = await openDB();
  const prev = await tx(db, 'readonly', s => s.get(id));
  if (prev) {
    prev.count = (prev.count || 1) + 1;
    prev.lastSeen = Date.now();
    await tx(db, 'readwrite', s => s.put(prev));
    return { id, duplicate: true };
  }
  await tx(db, 'readwrite', s => s.put({ id, text: body, raw: { title, text, url }, created: Date.now(), lastSeen: Date.now(), count: 1 }));
  return { id, duplicate: false };
}
async function listMessages() {
  const db = await openDB();
  const all = await tx(db, 'readonly', s => s.getAll());
  return all.sort((a, b) => b.created - a.created);
}
async function deleteMessage(id) {
  const db = await openDB();
  await tx(db, 'readwrite', s => s.delete(id));
}
