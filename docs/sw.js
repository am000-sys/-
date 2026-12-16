// جولة الإكسير انتقلت: يمحو ما حفظه الموقع القديم في الجهاز ويعيد فتح الصفحة، فتُحوِّل إلى العنوان الجديد
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
