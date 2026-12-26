"""Genera sw.js con una versión nueva cuando cambia algún archivo."""
import hashlib, pathlib
r = pathlib.Path(__file__).parent
F = sorted(str(p.relative_to(r)) for g in ("*.html", "*.js", "*.png", "*.webmanifest", "lib/*.woff2") for p in r.glob(g) if p.name != "sw.js")
h = hashlib.sha256(b"".join((r / f).read_bytes() for f in F)).hexdigest()[:12]
(r / "sw.js").write_text(f"""// Lo genera armar.py. Guarda la app en el teléfono para que abra sin internet.
const V='vinilos-{h}',F={['./'] + F};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{{for(const k of await caches.keys())if(k.startsWith('vinilos-')&&k!==V)await caches.delete(k);await self.clients.claim()}})()));
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith((async()=>{{const c=await caches.open(V);const m=await c.match(e.request,{{ignoreSearch:true}});if(m)return m;if(!e.request.url.includes('/lib/lectores/'))return fetch(e.request);const l=await caches.open('lectores-vinilos-1'),k=await l.match(e.request);if(k)return k;const r=await fetch(e.request);if(r.status===200)await l.put(e.request,r.clone()).catch(()=>{{}});return r}})())}});
""")
