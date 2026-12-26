// Datos guardados en este teléfono (IndexedDB) y consultas a MusicBrainz, Cover Art Archive y Wikipedia.
const Local=(()=>{
const op=indexedDB.open('mis-vinilos',1);
const base=new Promise((ok,no)=>{op.onupgradeneeded=()=>{op.result.createObjectStore('docs');op.result.createObjectStore('fotos')};op.onsuccess=()=>ok(op.result);op.onerror=()=>no(op.error)});
const tx=async(st,fn)=>{const d=await base;return new Promise((ok,no)=>{const t=d.transaction(st,'readwrite'),q=fn(t.objectStore(st));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const docs=new Map(),urls=new Map(),subs=[];
const load=(async()=>{const d=await base;for(const[st,put]of[['docs',(k,v)=>docs.set(k,v)],['fotos',(k,v)=>urls.set(k,URL.createObjectURL(v))]])await new Promise((ok,no)=>{const q=d.transaction(st).objectStore(st).openCursor();q.onsuccess=()=>{const c=q.result;if(c){put(c.key,c.value);c.continue()}else ok()};q.onerror=()=>no(q.error)})})();
const snap=k=>({id:k.split('/').pop(),exists:docs.has(k),data:()=>docs.get(k)});
const list=c=>({docs:[...docs.keys()].filter(k=>k.startsWith(c+'/')).map(snap)});
const tell=()=>subs.forEach(f=>f());
const write=async(k,v)=>{await tx('docs',s=>v?s.put(v,k):s.delete(k));v?docs.set(k,v):docs.delete(k);tell()};
const varios=async l=>{await tx('docs',s=>{for(const[k,v]of l)s.put(v,k)});for(const[k,v]of l)docs.set(k,v);tell()};
const db={varios,doc:k=>({set:v=>write(k,v),update:async v=>{if(!docs.has(k))throw Error('no existe');await write(k,{...docs.get(k),...v})},delete:()=>write(k),onSnapshot(f,e){const g=()=>f(snap(k));load.then(()=>{subs.push(g);g()},e)}}),collection:c=>({onSnapshot(f,e){const g=()=>f(list(c));load.then(()=>{subs.push(g);g()},e)}})};
const fotos={url:id=>urls.get(id)||'',async upload(b){const id=crypto.randomUUID();await tx('fotos',s=>s.put(b,id));urls.set(id,URL.createObjectURL(b));return{id}},async put(id,b){await tx('fotos',s=>s.put(b,id));const u=urls.get(id);if(u)URL.revokeObjectURL(u);urls.set(id,URL.createObjectURL(b))},async delete(id){await tx('fotos',s=>s.delete(id));const u=urls.get(id);urls.delete(id);if(u)URL.revokeObjectURL(u)}};
const b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
async function copia(){await load;const parts=['{"app":"mis-vinilos","version":1,"docs":',JSON.stringify([...docs].filter(x=>x[0]!=='ajustes/discogs')),',"fotos":['];let n=0;for(const id of urls.keys()){const b=await tx('fotos',s=>s.get(id));if(b)parts.push((n++?',':'')+JSON.stringify([id,await b64(b)]))}parts.push(']}');return new Blob(parts,{type:'application/json'})}
async function restaurar(file){const j=JSON.parse(await file.text());if(j.app!=='mis-vinilos'||!Array.isArray(j.docs)||!Array.isArray(j.fotos))throw Error('formato');await load;
 const D=j.docs.filter(x=>Array.isArray(x)&&/^(discos|ajustes)\/[\w-]+$/.test(x[0])&&x[0]!=='ajustes/discogs'&&x[1]&&typeof x[1]==='object');
 for(const[id,u]of j.fotos){const m=/^data:((?:image\/(?:jpeg|png|webp|gif)|audio\/[\w.+-]+));base64,(.+)$/.exec(u);if(!m||!/^[\w-]+$/.test(id)||urls.has(id))continue;const b=new Blob([Uint8Array.from(atob(m[2]),c=>c.charCodeAt())],{type:m[1]});await tx('fotos',s=>s.put(b,id));urls.set(id,URL.createObjectURL(b))}
 await tx('docs',s=>{for(const[k,v]of D)s.put(v,k)});for(const[k,v]of D)docs.set(k,v);tell();return D.filter(x=>x[0].startsWith('discos/')).length}

// ---- internet ----
const N=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const near=(a,b)=>{a=N(a).replace(/^(the|los|las|el|la) /,'');b=N(b).replace(/^(the|los|las|el|la) /,'');return!!a&&!!b&&(a===b||(Math.min(a.length,b.length)>3&&(a.includes(b)||b.includes(a))))};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// Estos sitios suelen contestar "ocupado": se reintenta con pausas cada vez más largas.
const json=async(u,max=4)=>{for(let i=0;;i++){let r=null;try{r=await fetch(u,{signal:AbortSignal.timeout(20000)})}catch(e){if(i>=max||navigator.onLine===false)throw e}
 if(r?.ok)return r.json();if(r&&(i>=max||![429,500,502,503,504].includes(r.status))){const e=Error('http '+r.status);e.status=r.status;throw e}await espera([1200,2500,5000,9000,12000][i])}};
const cola=ms=>{let q=Promise.resolve();return f=>{const p=q.then(f);q=p.catch(()=>{}).then(()=>espera(ms));return p}};
const cmb=cola(1100),cwi=cola(300),cit=cola(3200),cdi=cola(1050);
const mb=u=>cmb(()=>json('https://musicbrainz.org/ws/2/'+u+'&fmt=json',5));
const GEN=[[/ska punk|skacore/,'Ska punk'],[/rock nacional|argentine rock|rock argentino/,'Rock nacional'],[/\bska\b|2 tone/,'Ska'],[/rocksteady/,'Rocksteady'],[/reggae|dub/,'Reggae'],[/tango/,'Tango'],[/folklore|nueva cancion|argentine folk/,'Folklore'],[/bossa/,'Bossa nova'],[/salsa/,'Salsa'],[/jazz|bebop|hard bop/,'Jazz'],[/blues/,'Blues'],[/soul|funk|motown/,'Soul y funk'],[/metal/,'Metal'],[/punk/,'Punk'],[/classical/,'Clásica'],[/soundtrack/,'Bandas sonoras'],[/electronic|house|techno/,'Electrónica'],[/cumbia/,'Cumbia'],[/rock/,'Rock'],[/pop/,'Pop']];
const lu=s=>s.replace(/["\\]/g,' ');
async function buscar(a,t){const q=x=>mb('release-group/?limit=10&query='+encodeURIComponent(x)).then(j=>(j['release-groups']||[]).map(g=>({id:g.id,titulo:g.title,artista:(g['artist-credit']||[]).map(c=>c.name+(c.joinphrase||'')).join(''),anio:+(g['first-release-date']||'').slice(0,4)||null,tipo:g['primary-type'],sec:(g['secondary-types']||[]).length,tags:g.tags||[]})).filter(g=>near(g.titulo,t)&&(!a||near(g.artista,a))));
 let l=await q(`releasegroup:"${lu(t)}"`+(a?` AND artist:"${lu(a)}"`:''));if(!l.length&&a)l=await q(N(t+' '+a));
 const s=g=>(N(g.titulo)===N(t)?4:0)+(g.tipo==='Album'?2:0)+(g.sec?0:2);l.sort((x,y)=>s(y)-s(x));const g=l[0];if(!g)return null;g.lista=l.slice(0,5);
 const tg=[...g.tags].sort((x,y)=>y.count-x.count).map(x=>N(x.name));for(const n of tg){const m=GEN.find(([r])=>r.test(n));if(m){g.genero=m[1];break}}return g}
const cred=a=>(a||[]).map(c=>c.name+(c.joinphrase||'')).join('');
async function porCodigo(c){if(tok()){const l=(await dg('database/search',{barcode:c,type:'release',per_page:'20'})).results||[],o=l.map(dres).sort((a,b)=>b.vin-a.vin);if(o.length)return o.slice(0,6).map(x=>({...x,otro:x.vin?'':'otro formato'}))}
 const v=[...new Set([c,c.replace(/^0+/,''),c.padStart(13,'0')])],j=await mb('release/?limit=25&query='+encodeURIComponent(v.map(x=>'barcode:'+x).join(' OR ')));const o=new Map;
 for(const x of j.releases||[]){const id=x['release-group']?.id;if(!id)continue;const f=(x.media||[]).map(m=>m.format||'').join(' '),vin=/vinyl/i.test(f),y=o.get(id);if(y&&(y.vin||!vin))continue;const l=(x['label-info']||[])[0]||{};
  o.set(id,{rg:id,titulo:x.title,artista:cred(x['artist-credit']),vin,otro:f&&!vin?f:'',formato:/7"/.test(f)?'Single 7"':(x.media||[]).length>1?'Doble LP':'LP',sello:[l.label?.name,l['catalog-number'],x.date?'edición '+x.date.slice(0,4):''].filter(Boolean).join(', ').slice(0,150)})}
 return[...o.values()].slice(0,6)}
async function porTexto(ws){const w=[...new Set(ws.map(N).flatMap(x=>x.split(' ')).filter(x=>x.length>2||/^\d\d$/.test(x)))].filter(x=>!/^(stereo|estereo|mono|long|play|lado|side|rpm|disco|record|records)$/.test(x)).slice(0,14);if(!w.length)return[];
 const j=await mb('release-group/?limit=60&query='+encodeURIComponent(w.map(x=>`(releasegroup:${x} OR artist:${x})`).join(' OR '))),S=new Set(w);
 return(j['release-groups']||[]).map(g=>{const artista=cred(g['artist-credit']),T=[...new Set(N(g.title).split(' '))],A=[...new Set(N(artista).split(' '))],h=l=>l.filter(x=>S.has(x)).length/l.length,t=h(T),a=h(A),n=[...new Set([...T,...A])].filter(x=>S.has(x)).length;return{rg:g.id,titulo:g.title,artista,anio:+(g['first-release-date']||'').slice(0,4)||null,s:t+a+n*.4+(t>.6&&a>.6?2:0)+(g['primary-type']==='Album'?.5:0)-((g['secondary-types']||[]).length?.4:0),ok:t>.5||a>.6}}).filter(g=>g.ok).sort((x,y)=>y.s-x.s).slice(0,6)}
const caa=(id,t=500)=>`https://coverartarchive.org/release-group/${encodeURIComponent(id)}/front-${t}`;
// Baja la imagen para tenerla sin internet. Si el sitio no deja copiarla pero sí mostrarla, devuelve la dirección. null: no existe; error: no se pudo saber.
async function imagen(url){if(!/^https:/.test(url||''))return null;try{const f=()=>fetch(url,{signal:AbortSignal.timeout(30000),referrerPolicy:'no-referrer'});let r=await f();if(r.status===429||r.status===503){await espera(2000);r=await f()}if(r.status===404)return null;if(r.ok){const b=await r.blob();if(/^image\/(jpeg|png|webp|gif)/.test(b.type)&&b.size>1500)return{blob:b}}}catch{}
 return new Promise((k,no)=>{const i=new Image,t=setTimeout(()=>no(Error('imagen')),20000);i.referrerPolicy='no-referrer';i.onload=()=>{clearTimeout(t);k(i.naturalWidth>60?{url}:null)};i.onerror=()=>{clearTimeout(t);no(Error('imagen'))};i.src=url})}
async function itunes(a,t){let j={};for(const c of['US','AR']){j=await cit(()=>fetch('https://itunes.apple.com/search?'+new URLSearchParams({term:N(a+' '+t),entity:'album',limit:'10',country:c}),{signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw Error('http '+r.status);return r.json()}));if(j.results?.length)break}
 return(j.results||[]).filter(x=>near(x.collectionName?.replace(/\s*[([].*$/,''),t)&&near(x.artistName,a)&&x.artworkUrl100).map(x=>({titulo:x.collectionName,artista:x.artistName,anio:null,tapaUrl:x.artworkUrl100.replace(/\d+x\d+bb/,'600x600bb')}))}
// Tapas de Wikipedia en inglés, muchas por consulta. La descripción ("1983 studio album by…") confirma que es ese disco.
// Si Wikipedia está saturada, se la deja descansar un minuto y se usan las otras fuentes.
let pausa=0;
async function wikiTapas(l){if(Date.now()<pausa)throw Error('pausa');try{return await wikiT(l)}catch(e){pausa=Date.now()+6e4;throw e}}
async function wikiT(l){const out=new Map,mj=t=>t.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' '),P=[];
 for(const d of l){const t=d.titulo.replace(/[|#<>[\]{}]/g,' ').trim();if(!t)continue;const T=t.charAt(0).toUpperCase()+t.slice(1),A=d.artista.replace(/[|#<>[\]{}]/g,' ').trim();for(const c of new Set([T,mj(t),`${T} (album)`,`${T} (${A} album)`]))P.push([d,c])}
 for(let i=0;i<P.length;i+=48){const b=P.slice(i,i+48),q=await cwi(()=>wiki('en',{redirects:'1',prop:'pageimages|description',piprop:'thumbnail',pithumbsize:'500',pilimit:'50',pilicense:'any',titles:b.map(x=>x[1]).join('|')},1));
  const m={};for(const x of[...(q.normalized||[]),...(q.redirects||[])])m[x.from]=x.to;const pg=new Map((q.pages||[]).map(p=>[p.title,p]));
  for(const[d,c]of b){let t=m[c]||c;t=m[t]||t;const p=pg.get(t),de=N(p?.description),an=N(d.artista).replace(/^(the|los|las|el|la) /,'').split(' ').filter(w=>w.length>2);if(!out.has(d)&&p?.thumbnail&&/\b(album|soundtrack|ep)\b/.test(de)&&(an.length?an.some(w=>de.split(' ').includes(w)):de.includes(N(d.artista))))out.set(d,{tapaUrl:p.thumbnail.source.split('?')[0],anio:+(/\b(19|20)\d\d\b/.exec(de)||[])[0]||null})}}
 return out}

// ---- Discogs (necesita el código personal de quien usa la app) ----
const tok=()=>docs.get('ajustes/discogs')?.token||'';
const dg=(p,q={},t)=>cdi(()=>json('https://api.discogs.com/'+p+'?'+new URLSearchParams({...q,token:t||tok()})));
const limpio=s=>String(s||'').replace(/\s\(\d+\)(?=$|,|\s)/g,'').replace(/\*/g,'').trim();
const gen=l=>{for(const[re,g]of GEN)if(l.some(x=>re.test(N(x))))return g;return''};
const forma=(f,q)=>f.some(x=>/box/i.test(x))?'Box set':f.some(x=>/^7"/.test(x))?'Single 7"':f.some(x=>/^12"/.test(x))&&!f.includes('LP')?'Maxi 12"':f.includes('EP')?'EP':q>1?'Doble LP':'LP';
const sinimg=u=>/^https:/.test(u||'')&&!/spacer\.gif/.test(u)?u:'';
const dres=x=>{const i=(x.title||'').indexOf(' - ');return{did:x.type==='release'?x.id:null,artista:limpio(i<0?'':x.title.slice(0,i)),titulo:i<0?x.title:x.title.slice(i+3),anio:+x.year||null,pais:x.country||'',sello:[limpio(x.label?.[0]),x.catno,x.country&&x.type==='release'?'edición '+x.country+(x.year?' '+x.year:''):''].filter(Boolean).join(', ').slice(0,150),genero:gen([...(x.style||[]),...(x.genre||[])]),formato:forma(x.format||[],+x.format_quantity||1),tapaUrl:sinimg(x.cover_image)||sinimg(x.thumb),vin:(x.format||[]).includes('Vinyl')}};
const dbuscar=q=>dg('database/search',{per_page:'30',type:'release',format:'Vinyl',...q}).then(j=>(j.results||[]).map(dres));
async function ediciones(d,n=8){let l=await dbuscar({artist:d.artista,release_title:d.titulo});if(!l.length)l=await dbuscar({q:d.artista+' '+d.titulo});return l.filter(x=>near(x.titulo,d.titulo)&&near(x.artista,d.artista)).slice(0,n)}
async function precios(d,cur){let l=await ediciones(d);if(d.did&&!l.some(x=>x.did===d.did))l=[{did:d.did,sello:d.sello||'',mia:1},...l.slice(0,7)];const o=[];for(const x of l){const s=await dg('marketplace/stats/'+x.did,{curr_abbr:cur});o.push({did:x.did,ed:x.sello||'Edición sin datos',mia:x.did===d.did,n:s.num_for_sale||0,precio:s.lowest_price?.value??null,moneda:s.lowest_price?.currency||cur})}
 return o.sort((a,b)=>(a.precio??1e9)-(b.precio??1e9))}
const EST=[[/^mint/i,'Sellado'],[/near mint/i,'Como nuevo'],[/very good plus/i,'Excelente'],[/very good/i,'Muy bueno'],[/^good/i,'Bueno'],[/fair|poor/i,'Gastado']],est=v=>(EST.find(([r])=>r.test(v||''))||[])[1]||'';
async function conectar(t){const j=await dg('oauth/identity',{},t);if(!j.username)throw Error('usuario');await write('ajustes/discogs',{token:t,user:j.username});return j.username}
// Trae todas las páginas de la colección o de la lista de deseados de Discogs. Solo vinilos.
async function traer(tipo,paso){const u=encodeURIComponent(docs.get('ajustes/discogs').user),out=[];let p=1,n=1,otros=0;do{const j=await dg(tipo==='coleccion'?`users/${u}/collection/folders/0/releases`:`users/${u}/wants`,{per_page:'100',page:String(p)});n=j.pagination?.pages||1;paso?.(p,n);
 for(const x of j.releases||j.wants||[]){const b=x.basic_information||{},f=b.formats||[];if(f.length&&!f.some(y=>/vinyl/i.test(y.name))){otros++;continue}const v=f.find(y=>/vinyl/i.test(y.name))||{},no=Array.isArray(x.notes)?x.notes:[],nv=i=>no.find(y=>y.field_id===i)?.value||'';
  out.push({did:b.id||x.id,artista:limpio((b.artists||[]).map(a=>limpio(a.anv||a.name)+(a.join&&a.join!==','?` ${a.join} `:a.join||'')).join(' ').replace(/\s+/g,' ').replace(/ ,/g,','))||'Varios',titulo:b.title||'Sin título',anio:b.year||null,genero:gen([...(b.styles||[]),...(b.genres||[])]),sello:[limpio(b.labels?.[0]?.name),b.labels?.[0]?.catno].filter(x=>x&&x!=='none').join(', ').slice(0,150),formato:forma(v.descriptions||[],+v.qty||1),tapaUrl:sinimg(b.cover_image)||sinimg(b.thumb),puntaje:x.rating||null,estado:est(nv(1)),tapa:est(nv(2)),notas:typeof x.notes==='string'?x.notes:nv(3),creado:Date.parse(x.date_added)||Date.now()})}p++}while(p<=n);return{discos:out,otros}}
const valor=()=>dg(`users/${encodeURIComponent(docs.get('ajustes/discogs').user)}/collection/value`);
async function creditos(did){const j=await dg('releases/'+did),R=[...(j.extraartists||[]),...(j.tracklist||[]).flatMap(t=>t.extraartists||[])],q=re=>[...new Set(R.filter(x=>re.test(x.role||'')).map(x=>limpio(x.anv||x.name)))].slice(0,8).join(', ');return{trompeta:q(/trumpet|flugelhorn|cornet/i),vientos:q(/saxophone|trombone|horn(?!y)|brass/i),temas:(j.tracklist||[]).filter(t=>t.type_!=='heading').map(t=>[t.position,t.title,t.duration].map(x=>String(x||'').slice(0,150))).slice(0,60)}}

// Opciones de tapa para elegir a mano
async function opciones(a,t){const o=[],d={artista:a,titulo:t},add=l=>{for(const x of l)if(x.tapaUrl&&!o.some(y=>y.tapaUrl===x.tapaUrl))o.push(x)},err=[],p=f=>f.catch(e=>{err.push(e);return null});
 const[w,g,i,c]=await Promise.all([p(wikiTapas([d])),p(buscar(a,t)),a?p(itunes(a,t)):null,tok()?p(ediciones(d,9)):null]);
 if(c)add(c);if(w?.get(d))add([{...d,...w.get(d),anio:g?.anio||w.get(d).anio,genero:g?.genero}]);if(g)add(g.lista.map(x=>({...x,genero:x.genero||g.genero,rg:x.id,tapaUrl:caa(x.id)})));if(i)add(i);if(!o.length&&err.length>=2)throw err[0];return{ops:o.slice(0,12),g}}
// Discos de un artista (o con ese título), para reconocerlos por la tapa
async function catalogo(q){if(tok()){const j=await dg('database/search',{q,type:'master',format:'Vinyl',per_page:'60'});return(j.results||[]).map(dres)}
 const x=lu(q),j=await mb('release-group/?limit=60&query='+encodeURIComponent(`primarytype:album AND (artist:"${x}" OR releasegroup:"${x}")`));
 return(j['release-groups']||[]).map(g=>({rg:g.id,titulo:g.title,artista:cred(g['artist-credit']),anio:+(g['first-release-date']||'').slice(0,4)||null,genero:gen((g.tags||[]).map(t=>t.name)),sec:(g['secondary-types']||[]).length,tapaUrl:caa(g.id,250)})).sort((a,b)=>a.sec-b.sec||(a.anio||9999)-(b.anio||9999))}

const wiki=(l,p,max)=>json(`https://${l}.wikipedia.org/w/api.php?`+new URLSearchParams({action:'query',format:'json',origin:'*',formatversion:'2',...p}),max).then(j=>j.query||{});
const page=async(l,t)=>{const p=(await wiki(l,{prop:'extracts|pageprops',explaintext:'1',redirects:'1',titles:t})).pages?.[0];return p?.extract&&!('disambiguation'in(p.pageprops||{}))?{t:p.title,x:p.extract,l,url:`https://${l}.wikipedia.org/wiki/`+encodeURIComponent(p.title.replace(/ /g,'_'))}:null};
const find=async(l,q,ok,test)=>{const c=((await wiki(l,{list:'search',srsearch:q,srlimit:'8'})).search||[]).map(x=>x.title).filter(ok).sort((a,b)=>/\((álbum|album)/i.test(b)-/\((álbum|album)/i.test(a)).slice(0,3);for(const t of c){const p=await page(l,t);if(p&&test(p))return p}return null};
const bare=t=>t.replace(/\s*\([^)]*\)\s*$/,'');
const secs=x=>{const o=[];let h='',b=[];for(const l of x.split('\n')){const m=/^(=+)\s*(.+?)\s*=+$/.exec(l);if(m){o.push([h,b.join(' ')]);h=m[2];b=[]}else if(l.trim())b.push(l.trim())}o.push([h,b.join(' ')]);return o};
const sent=x=>x.replace(/\[\d+\]/g,'').replace(/\s+/g,' ').split(/(?<=[a-záéíóúñ0-9»”")]{2}[.!?]["»”]?)\s+(?=[A-ZÁÉÍÓÚÑ«“"¿¡])/).map(s=>s.trim()).filter(s=>s.length>30);
const take=(x,n)=>{let o='';for(const s of sent(x)){if(o&&(o+s).length>n)break;o+=(o?' ':'')+s}return o.slice(0,n+300)};
const CUR=/portada|tapa|curios|primera vez|primer |récord|vendi|censur|prohib|título|nombre|inspir|número uno|mejores|cover art|artwork|first time|record|banned|title|inspired|number one|best-selling|greatest/i,VI=/trompet|trombon|trombón|saxo|vientos|metales|trumpet|flugelhorn|brass|horns?\b/i;
const GW={'Rock nacional':'Rock de Argentina','Ska argentino':'Ska','Soul y funk':'Soul','Clásica':'Música clásica','Bandas sonoras':'Banda sonora','Folklore':'Folclore de Argentina','Electrónica':'Música electrónica','Pop':'Música pop','Metal':'Heavy metal','Rock':'Rock','Punk':'Punk rock','Tango':'Tango','Reggae':'Reggae','Jazz':'Jazz','Blues':'Blues','Ska':'Ska','Ska punk':'Ska punk','Bossa nova':'Bossa nova','Cumbia':'Cumbia','Rocksteady':'Rocksteady'};
const BE={'Ska':'Una lager bien fría y fácil de tomar, porque con este ritmo vas a tener una mano ocupada bailando.','Ska argentino':'Un porrón helado para compartir: nadie escucha a los vientos argentinos con la garganta seca.','Ska punk':'Una IPA amarga y rápida, a la velocidad de la batería.','Rock nacional':'Una rubia de litro, en vaso y con amigos, como manda la tradición.','Rock':'Una pale ale: clásica, con cuerpo y sin vueltas.','Pop':'Una blonde liviana y burbujeante, de estribillo pegadizo.','Jazz':'Una stout servida despacio, para tomar al ritmo del solo.','Blues':'Una porter oscura y tostada, para acompañar las penas.','Reggae':'Una lager caribeña, sin ningún apuro.','Rocksteady':'Una amber ale suave, al mismo paso que el bajo.','Tango':'Una negra dulce, con espuma y algo de melancolía.','Folklore':'Una roja artesanal, con empanadas al lado.','Clásica':'Una dubbel belga en copa, para brindar entre movimientos.','Soul y funk':'Una red ale con mucho cuerpo y mucho groove.','Metal':'Una imperial stout: negra, fuerte y sin concesiones.','Punk':'La que haya en la heladera, directo de la lata.','Bossa nova':'Una pilsen liviana, mirando el mar aunque sea en la foto.','Cumbia':'Una rubia helada en vaso de plástico: es parte de la fiesta.','Electrónica':'Una sour, tan ácida como el sintetizador.','Bandas sonoras':'Una de trigo grande, que dure toda la película.'};
async function historia(d){const o={curiosos:[],disco:'',grabacion:'',banda:'',genero:'',trompeta:'',cerveza:BE[d.genero]||'',fuentes:[],fecha:Date.now()},an=N(d.artista).replace(/^(the|los|las|el|la) /,'');let al=null,ar=null;
 for(const l of['es','en']){al=await find(l,`${d.titulo} ${d.artista} ${l==='es'?'álbum':'album'}`,t=>near(bare(t),d.titulo),p=>{const i=N(p.x.slice(0,900));return i.includes(an)&&/\b(album|disco|lp|recopilatorio)\b/.test(i)});if(al)break}
 for(const l of['es','en']){ar=await find(l,`${d.artista} ${l==='es'?'música':'music'}`,t=>N(bare(t)).replace(/^(the|los|las|el|la) /,'')===an&&t!==al?.t,p=>/banda|grupo|cantante|music|orquesta|duo|trio|compositor|band|singer|group/.test(N(p.x.slice(0,500))));if(ar)break}
 if(al){const S=secs(al.x);o.disco=take(S[0][1],650);const g=S.find(([h,b])=>b&&/grabaci|producci|recording|production/i.test(h))||S.find(([h,b])=>b&&/antecedente|composici|historia|background|writing/i.test(h));if(g)o.grabacion=take(g[1],900);
  const rest=S.slice(1).filter(x=>x!==g&&!/referenc|canciones|personal|créditos|posicion|listas|enlaces|bibliogr|track|credits|charts|references|external|notes/i.test(x[0])).flatMap(x=>sent(x[1]));o.curiosos=rest.filter(s=>CUR.test(s)&&s.length<420).slice(0,4);
  o.trompeta=S.flatMap(x=>sent(x[1])).filter(s=>VI.test(s)&&s.length<420).slice(0,3).join(' ');o.fuentes.push({url:al.url,title:'Wikipedia: '+al.t})}
 if(ar){const S=secs(ar.x);o.banda=take(S[0][1],650);if(!o.trompeta)o.trompeta=S.flatMap(x=>sent(x[1])).filter(s=>VI.test(s)&&s.length<420).slice(0,2).join(' ');o.fuentes.push({url:ar.url,title:'Wikipedia: '+ar.t})}
 if(GW[d.genero]){const g=await page('es',GW[d.genero]).catch(()=>null);if(g){o.genero=take(secs(g.x)[0][1],500);o.fuentes.push({url:g.url,title:'Wikipedia: '+g.t})}}
 if(tok()&&d.did){const c=await creditos(d.did).catch(()=>null);if(c){o.temas=c.temas;o.trompeta=[c.trompeta&&'Trompeta: '+c.trompeta+'.',c.vientos&&'Otros vientos: '+c.vientos+'.',o.trompeta].filter(Boolean).join(' ');o.fuentes.push({url:'https://www.discogs.com/release/'+d.did,title:'Discogs'})}}
 o.ingles=!!(al?.l==='en'||ar?.l==='en');return al||ar||o.genero||o.temas?.length?o:null}
return{db,fotos,copia,restaurar,buscar,porCodigo,porTexto,caa,imagen,itunes,wikiTapas,ediciones,precios,conectar,traer,valor,opciones,catalogo,tok,near,historia,load,N}})();
