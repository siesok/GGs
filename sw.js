// اللعب بلا إنترنت. بيتسجّل بس عند اللاعب اللي كبس «تجهيز» (ofFill بـindex.html).
// القاعدة: الموقع أولاً دايماً، والمحفوظ بس إذا الموقع ما ردّ. ممنوع نعطي ملف محفوظ والنت شغّال، حتى ما تعلق نسخة قديمة.
const OFC='ggs-off-',P=/^(|index\.html|ui\/(ggs|maf|esc|jak|out|sns)\.css|ui\/js\/fb-[\d.]+\.js|ui\/(jak|sns)\.js|ui\/sns\/eng\.js|ui\/sns\/(odd|pic)\/\w+\.webp|ui\/jak\/\w+\.(js|webp)|ui\/(img|cat)\/\w+\.webp|ui\/app\/icon-192\.png|bank\/\w+\.json|av\/\w+\.webp)$/,OFF=new Set();
addEventListener('install',()=>self.skipWaiting());
addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const hit=async u=>{for(const k of (await caches.keys()).filter(k=>k.startsWith(OFC))){const r=await (await caches.open(k)).match(u);if(r)return r}return null};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),b=new URL(self.registration.scope);if(q.method!=='GET'||u.origin!==b.origin||!u.pathname.startsWith(b.pathname))return;const p=u.pathname.slice(b.pathname.length);if(!P.test(p))return;const nv=q.mode==='navigate';
  if(nv){if(p!==''&&p!=='index.html')return;
    e.respondWith((async()=>{const pg=async()=>{const r=await hit(b.href);if(!r)return null;OFF.add(e.resultingClientId);return new Response((await r.text()).replace('<html ','<html data-ofl="1" '),{headers:{'content-type':'text/html; charset=utf-8'}})};
      const net=fetch(q);net.catch(()=>{});let t;const late=new Promise(r=>{t=setTimeout(r,7000,0)});try{const r=await Promise.race([net,late]);if(r)return r}catch(x){const o=await pg();if(o)return o;throw x}finally{clearTimeout(t)}return await pg()||net})());return}
  const h=u.href.split('#')[0];
  e.respondWith((async()=>{if(OFF.has(e.clientId)){const r=await hit(h);if(r)return r}const net=fetch(q);net.catch(()=>{});let t;const late=new Promise(r=>{t=setTimeout(r,6000,0)});try{const r=await Promise.race([net,late]);if(r)return r}catch(x){const r=await hit(h);if(r)return r;throw x}finally{clearTimeout(t)}return await hit(h)||net})())});
