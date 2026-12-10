(()=>{'use strict';
const search=document.getElementById('refSearch'),category=document.getElementById('refCategory'),cards=document.getElementById('refCards'),message=document.getElementById('refMessage');
const categories=['All Categories','Interior','Background','Lighting & Color','POSM & Display','Key Visual','Graphic Design','Materials','Photography'];
for(const name of categories){const o=document.createElement('option');o.value=name;o.textContent=name;category.append(o)}
let refs=[],fallback=[],token='',expires=0,client=null,epoch=0,busy=false,timer=null;
function element(tag,text,parent,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e}
const imageUrls=new Set();let renderVersion=0;
function render(){renderVersion++;for(const u of imageUrls)URL.revokeObjectURL(u);imageUrls.clear();cards.replaceChildren();const q=search.value.trim().toLowerCase();const matches=refs.filter(r=>(category.value===categories[0]||r.category===category.value)&&[r.id,r.name,r.category,r.lighting,r.mood].join(' ').toLowerCase().includes(q));for(const r of matches){const box=element('article','',cards,'panel');box.style.marginTop='16px';element('h2',r.id+' — '+r.name,box);element('p',r.category+' · '+r.status,box,'muted');if(r.image&&token)showImage(r,box,renderVersion);for(const [label,key] of [['Lighting','lighting'],['Color / Mood','mood'],['Materials','materials'],['Depth of Field','dof'],['Reference Protection','protection']]){element('h3',label,box);element('p',r[key],box)}element('pre',r.command,box);const actions=element('div','',box,'actions');const copyButton=element('button','Copy Command',actions,'primary');copyButton.onclick=()=>copy(r.command,'refMessage');const chat=element('button','Open ChatGPT Project',actions);chat.onclick=()=>window.open(projectLink()||'https://chatgpt.com/','_blank','noopener');}if(!matches.length)element('p','ไม่พบ Reference ในหมวดหมู่นี้',cards,'muted')}
async function showImage(r,box,version){
const note=element('p','กำลังโหลดภาพต้นฉบับ...',box,'muted');
const match=String(r.image).match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)(?:\/|$)/);
if(!match){note.textContent='Image URL ไม่รองรับ';return}
const run=epoch;
try{
const res=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(match[1])+'?alt=media',{headers:{Authorization:'Bearer '+token},cache:'no-store',credentials:'omit'});
if(!res.ok)throw Error('HTTP '+res.status);
const blob=await res.blob();
if(run!==epoch||version!==renderVersion||!token||Date.now()>=expires)return;
if(!['image/png','image/jpeg','image/webp','image/gif'].includes(blob.type))throw Error('Unsupported image format');
const u=URL.createObjectURL(blob);imageUrls.add(u);
const img=document.createElement('img');img.alt=r.filename||r.name;img.style.cssText='display:block;width:100%;max-height:420px;object-fit:contain;border-radius:8px';img.src=u;note.replaceWith(img);
const link=element('button','View Original Image',box);link.onclick=()=>window.open('https://drive.google.com/file/d/'+match[1]+'/view','_blank','noopener');
}catch(e){if(run===epoch&&version===renderVersion)note.textContent='โหลดภาพไม่สำเร็จ — '+e.message}
}
search.addEventListener('input',render);category.addEventListener('change',render);
fetch('./references.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(data=>{if(!Array.isArray(data))throw Error('Invalid data');fallback=data;if(!token){refs=data;render()}}).catch(()=>{message.textContent='โหลด Reference ไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อแล้วเปิดใหม่'});

const controls=element('div','',cards.parentNode,'panel');cards.parentNode.insertBefore(controls,cards);
element('h2','Private Google Sheets Sync',controls);
const status=element('p','ยังไม่ได้เชื่อมต่อ Google',controls,'muted');
const field=element('input','',controls);field.type='text';field.placeholder='Google Sheets URL หรือ Spreadsheet ID';field.setAttribute('aria-label','Google Sheets URL หรือ Spreadsheet ID');field.style.width='100%';
const actions=element('div','',controls,'actions');
const login=element('button','Connect Google',actions,'primary'),sync=element('button','Sync Now',actions),logout=element('button','Disconnect',actions);
sync.disabled=true;logout.disabled=true;
function clearSession(reason){epoch++;token='';expires=0;busy=false;clearTimeout(timer);refs=fallback;render();sync.disabled=true;logout.disabled=true;login.disabled=false;field.disabled=false;status.textContent=reason}
function sheetId(){const s=field.value.trim();const m=s.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]+)(?:\/|$)/);return m?m[1]:/^[\w-]{20,}$/.test(s)?s:null}
async function refresh(){if(busy||!token)return;if(Date.now()>=expires){clearSession('สิทธิ์หมดอายุ กรุณา Connect Google ใหม่');return}if(!navigator.onLine){status.textContent='Offline — ไม่สามารถซิงก์ข้อมูลส่วนตัว';return}const run=epoch;busy=true;sync.disabled=true;status.textContent='กำลังซิงก์...';try{const id=sheetId();const res=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(id)+'/values/REFERENCE_DB!A1:L',{headers:{Authorization:'Bearer '+token},cache:'no-store',credentials:'omit'});if(run!==epoch)return;if(res.status===401||res.status===403){clearSession('ไม่มีสิทธิ์หรือสิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่');return}if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();if(run!==epoch)return;const rows=data.values||[];const headers=['Preset ID','Preset Name','Category','File Name','Image URL','Lighting','Color / Mood','Prompt','Slash Command','Status','Asset Status','Notes'];if(!headers.every((h,i)=>rows[0]?.[i]===h))throw Error('Invalid headers');refs=rows.slice(1).filter(r=>r[0]&&r[9]==='Approved'&&r[10]==='Ready').map(r=>({id:r[0],name:r[1],category:r[2],lighting:r[5],mood:r[6],protection:r[7],command:r[8],status:r[9],materials:'—',dof:'—',image:r[4],filename:r[3]}));render();status.textContent='Last Synced: '+new Date().toLocaleString()+' · '+refs.length+' references'}catch(e){if(run===epoch){refs=fallback;render();status.textContent='Sync failed — ตรวจสอบ URL และการเชื่อมต่อ'}}finally{if(run===epoch){busy=false;sync.disabled=!token}}}
login.onclick=()=>{if(!sheetId()){status.textContent='กรุณาใส่ Google Sheets URL ที่ถูกต้อง';return}if(!window.google?.accounts?.oauth2){status.textContent='Google Identity Services ยังไม่พร้อม กรุณาเปิดใหม่ขณะออนไลน์';return}status.textContent='กำลังเชื่อมต่อ Google...';const run=++epoch;client=google.accounts.oauth2.initTokenClient({client_id:'12256806071-ogilvln4ndg604djenlpev5h7sqsekv6.apps.googleusercontent.com',scope:'https://www.googleapis.com/auth/spreadsheets.readonly https://www.googleapis.com/auth/drive.readonly',include_granted_scopes:false,callback:r=>{if(run!==epoch)return;if(r.error||!r.access_token){clearSession('Google authorization failed');return}token=r.access_token;expires=Date.now()+Math.max(0,Number(r.expires_in||3600)-30)*1000;login.disabled=true;field.disabled=true;logout.disabled=false;sync.disabled=false;clearTimeout(timer);timer=setTimeout(()=>clearSession('สิทธิ์หมดอายุ กรุณาเชื่อมต่อใหม่'),Math.max(0,expires-Date.now()));refresh()},error_callback:e=>{if(run===epoch)clearSession('Google authorization: '+(e.type||'unknown'))}});client.requestAccessToken({prompt:'consent'})};
sync.onclick=refresh;logout.onclick=()=>{const t=token;clearSession('Disconnected');if(t&&window.google?.accounts?.oauth2)google.accounts.oauth2.revoke(t,()=>{})};
setInterval(refresh,300000);window.addEventListener('online',refresh);window.addEventListener('offline',()=>{if(token){epoch++;busy=false;refs=fallback;render();sync.disabled=false;status.textContent='Offline — แสดงเฉพาะ Reference สาธารณะ'}});
const gis=document.createElement('script');gis.src='https://accounts.google.com/gsi/client';gis.async=true;gis.onerror=()=>{status.textContent='Google authorization unavailable'};document.head.append(gis);
})();
