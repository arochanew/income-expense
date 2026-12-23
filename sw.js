/* เปิดจากไฟล์ที่เก็บไว้ก่อน แล้วโหลดรุ่นใหม่เบื้องหลัง จึงใช้ออฟไลน์ได้ */
var CACHE='income-expense-app-v1';
var FILES=['./','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||r.url.indexOf(self.registration.scope)!==0)return;
  var key=r.mode==='navigate'?self.registration.scope:r.url;
  var fresh=fetch(key,{cache:'no-cache'}).then(function(res){
    if(!res.ok)return res;
    var copy=res.clone();
    return caches.open(CACHE).then(function(c){return c.put(key,copy)}).then(function(){return res});
  });
  e.waitUntil(fresh.catch(function(){}));
  e.respondWith(caches.open(CACHE).then(function(c){return c.match(key)}).then(function(hit){return hit||fresh}));
});
