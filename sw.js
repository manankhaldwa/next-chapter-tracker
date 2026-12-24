'use strict';
// Bump this version whenever app-shell files change.
const CACHE='next-chapter-pages-shell-v5';
const FILES=['./','./index.html','./styles.css','./curriculum.js','./app.js','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
const cacheName=CACHE+'-'+self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('next-chapter-pages-shell-')&&k.endsWith('-'+self.registration.scope)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 // Only precached app assets; job links and arbitrary URLs are never cached.
 event.respondWith(caches.open(cacheName).then(async cache=>{
  const hit=await cache.match(event.request,{ignoreSearch:true});if(hit)return hit;
  try{return await fetch(event.request);}catch(error){if(event.request.mode==='navigate')return cache.match('./index.html');throw error;}
 }));
});
