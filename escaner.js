// Escáner: código de barras (detector del navegador o ZXing) y texto de la tapa (Tesseract). Todo se lee en el teléfono.
const Escaner=(()=>{
const D='lib/lectores/',sc={};
const script=n=>sc[n]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=D+n;s.onload=ok;s.onerror=()=>{delete sc[n];s.remove();no(Error('carga'))};document.head.append(s)});
const FM=['ean_13','upc_a','ean_8','upc_e'];
const valido=c=>{if(!/^(\d{8}|\d{12,13})$/.test(c))return false;const n=[...c].map(Number),k=n.pop();return(10-n.reverse().reduce((s,x,i)=>s+x*(i%2?1:3),0)%10)%10===k};
let lector;
async function crear(){try{if('BarcodeDetector'in self){const s=await BarcodeDetector.getSupportedFormats();if(s.includes('ean_13')){const b=new BarcodeDetector({formats:FM.filter(f=>s.includes(f))});return async c=>(await b.detect(c)).map(x=>x.rawValue)}}}catch{}
 await script('zxing.min.js');const Z=ZXing,h=new Map([[Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.EAN_8]],[Z.DecodeHintType.TRY_HARDER,true]]),r=new Z.MultiFormatReader;r.setHints(h);
 return async c=>{try{return[r.decodeWithState(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)))).getText()]}catch{return[]}}}
async function codigo(c){lector??=crear().catch(e=>{lector=null;throw e});return(await(await lector)(c)).find(valido)||null}
function cuadro(src,max){const w=src.videoWidth||src.width,h=src.videoHeight||src.height,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d',{willReadFrequently:true}).drawImage(src,0,0,c.width,c.height);return c}
let ocr;
async function texto(c,paso){await script('tesseract.min.js');ocr??=(async()=>{const u=new URL(D,location.href).href,w=await Tesseract.createWorker(['spa','eng'],1,{workerPath:u+'worker.min.js',corePath:u,langPath:u,workerBlobURL:false,logger:m=>paso?.(m)});await w.setParameters({tessedit_pageseg_mode:'11'});return w})().catch(e=>{ocr=null;throw e});
 const r=await(await ocr).recognize(c);return(r.data.words||[]).filter(w=>w.confidence>55).map(w=>w.text.replace(/[^\p{L}\p{N}'&]/gu,'')).filter(t=>t.length>2||/^\d{2}$/.test(t))}
const cerrar=()=>{const w=ocr;ocr=null;w?.then(x=>x.terminate()).catch(()=>{})};
return{valido,codigo,cuadro,texto,cerrar}})();
