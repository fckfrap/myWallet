const VERSION="1.0.0-beta.15";
const STORAGE_KEY="myWalletData";
const BACKUP_KEY="myWalletBackups";
const OLD_KEY="expenseAppData";

const MW_ICONS={"wallet":["Portafoglio","M3 6h17v14H3z M3 6l14-3v3 M15 12h6v4h-6z"],"bank":["Banca","M3 8l9-5 9 5M3 9h18M5 10v8m5-8v8m4-8v8m5-8v8M3 21h18"],"card":["Carta","M3 5h18v14H3z M3 10h18M6 15h4"],"cash":["Contanti","M2 5h20v14H2z M5 9l2-2m10 10 2-2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"],"coins":["Monete","M3 7c0-5 14-5 14 0s-14 5-14 0zm0 0v5c0 5 14 5 14 0V7M3 12v5c0 5 14 5 14 0v-5M19 11c4 1 4 5 0 6"],"food":["Cibo","M4 3v6q0 4 4 4t4-4V3M8 3v18M19 3q-4 4-4 10h4v8z"],"home":["Casa","M3 10l9-7 9 7v11h-7v-7h-4v7H3z"],"car":["Auto","M3 16v-5l3-6h12l3 6v5M3 11h18M5 16v3m14-3v3M6 14h2m8 0h2"],"phone":["Telefono","M6 2h12v20H6z M10 18h4"],"game":["Svago","M7 6h10q4 0 5 10 0 4-4 1l-3-3H9l-3 3q-4 3-4-1Q3 6 7 6z M6 10h4m-2-2v4m8-1h.1m3-2h.1"],"shirt":["Abbigliamento","M8 3l4 3 4-3 6 4-3 5-3-2v11H8V10l-3 2-3-5z"],"book":["Studio","M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15"],"laptop":["Tecnologia","M5 4h14v12H5z M5 16l-3 4h20l-3-4"],"health":["Salute","M12 21S2 14 2 8q0-7 10-3 10-4 10 3c0 6-10 13-10 13z M4 12h4l2-4 3 7 2-3h5"],"box":["Altro","M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10"],"work":["Lavoro","M3 7h18v14H3z M8 7V3h8v4M3 12h18m-11 0v3h4v-3"],"refund":["Rimborso","M9 4L3 10l6 6M3 10h11q7 0 7 7"],"gift":["Regalo","M3 8h18v5H3z M5 13v8h14v-8M12 8v13M12 8C1 8 6-3 12 8C18-3 23 8 12 8"],"income":["Entrata","M5 19L19 5M5 8v11h11"],"expense":["Spesa","M5 5l14 14M8 19h11V8"],"target":["Obiettivo","M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 5h.01"],"repeat":["Ricorrente","M3 8h17l-4-4m4 12H3l4 4"],"file":["Documento","M5 2h10l4 4v16H5z M14 2v5h5M8 12h8m-8 4h8"],"pin":["Categoria","M5 3h10l6 6-10 10-8-8z M8 7h.01"],"music":["Musica","M9 18V5l12-3v13M9 18a3 3 0 1 1-3-3h3m12 0a3 3 0 1 1-3-3h3"],"plane":["Viaggio","M2 12l20-9-9 19-2-9z"],"bag":["Shopping","M4 7h16l1 14H3z M8 8V5a4 4 0 0 1 8 0v3"],"pig":["Risparmio","M5 10q0-7 10-6l3-2v5l3 3v6h-3l-2 5h-3v-4H8v4H5l-2-6H1v-5z M15 9h.01"],"tool":["Manutenzione","M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-3 3-4-4z"],"alert":["Attenzione","M12 3L2 21h20z M12 9v5m0 3h.01"],"bulb":["Suggerimento","M8 17v-3a7 7 0 1 1 8 0v3z M9 21h6"],"check":["Conferma","M4 12l5 5L20 6"],"info":["Informazioni","M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 9v6m0-10h.01"],"edit":["Modifica","M4 16L16 4l4 4L8 20H4z M14 6l4 4"],"trash":["Elimina","M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"],"eye":["Visualizza","M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"],"camera":["Archivio","M3 7h4l2-3h6l2 3h4v14H3z M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8"],"print":["Stampa","M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z M17 11h1"],"share":["Condividi","M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2"],"pumpkin":["Halloween","M12 5V2m0 3C-1 0-1 22 12 21 25 22 25 0 12 5z M12 5c-6 2-6 14 0 16m0-16c6 2 6 14 0 16"],"egg":["Pasqua","M12 2C7 2 3 12 3 16a9 6 0 0 0 18 0c0-4-4-14-9-14z"],"spark":["Capodanno","M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"],"snow":["Natale","M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7M9 5l3 3 3-3M9 19l3-3 3 3M4.6 10.6l4.1-1.1-1.1-4.1M19.4 13.4l-4.1 1.1 1.1 4.1M4.6 13.4l4.1 1.1-1.1 4.1M19.4 10.6l-4.1-1.1 1.1-4.1"],"pause":["Sospendi","M8 4h3v16H8z M14 4h3v16h-3z"],"play":["Riattiva","M7 4l14 8-14 8z"],"refresh":["Aggiorna","M20 7a9 9 0 1 0 1 10M20 2v5h-5"],"calendar":["Calendario","M3 5h18v16H3z M7 2v6m10-6v6M3 10h18"],"settings":["Impostazioni","M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4"],"bell":["Avvisi","M5 17h14l-2-4V9a5 5 0 0 0-10 0v4z M10 20h4"],"plus":["Aggiungi","M12 4v16M4 12h16"],"arrows":["Movimenti","M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"],"gauge":["Budget","M3 18a9 9 0 1 1 18 0M12 15l5-6M3 18h18"],"chart":["Analisi","M3 3v18h18M7 16l5-6 4 3 5-7"],"report":["Report","M5 2h10l4 4v16H5z M14 2v5h5M8 18v-3m4 3v-6m4 6v-8"],"grid":["Categorie","M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],"history":["Cronologia","M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5m4-1v6l4 2"],"shield":["Sicurezza","M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 12l3 3 5-6"],"sun":["Aspetto","M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"],"left":["Indietro","M15 5l-7 7 7 7"],"right":["Avanti","M9 5l7 7-7 7"],"close":["Chiudi","M6 6l12 12M18 6L6 18"]};
const MW_LEGACY_ICONS={"🍔":"food","🏠":"home","🚗":"car","📱":"phone","🎮":"game","👕":"shirt","📚":"book","💻":"laptop","💊":"health","📦":"box","💼":"work","↩️":"refund","🎁":"gift","💰":"coins","📥":"income","🏦":"bank","💳":"card","🎯":"target","📌":"pin","◉":"repeat"};
const MW_PICKABLE=["wallet","bank","card","cash","coins","food","home","car","phone","game","shirt","book","laptop","health","box","work","refund","gift","income","expense","target","repeat","file","pin","music","plane","bag","pig"];
function mwIconKey(value,fallback="box"){const k=String(value??"");return Object.hasOwn(MW_ICONS,k)?k:Object.hasOwn(MW_LEGACY_ICONS,k)?MW_LEGACY_ICONS[k]:Object.hasOwn(MW_ICONS,fallback)?fallback:"box"}
function mwIcon(value,fallback="box"){const k=mwIconKey(value,fallback),d=MW_ICONS[k]||MW_ICONS.box;return '<svg class="mw-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d[1]+'"/></svg>'}
function mwIconPicker(id,value,fallback){const k=mwIconKey(value,fallback);return '<fieldset class="mw-icon-picker wide" data-icon-picker><legend>Icona</legend><input type="hidden" id="'+id+'" value="'+k+'"><div class="mw-icon-preview">'+mwIcon(k)+'</div><div class="mw-icon-grid">'+MW_PICKABLE.map(key=>'<button type="button" data-icon-key="'+key+'" title="'+MW_ICONS[key][0]+'" aria-label="'+MW_ICONS[key][0]+'" aria-pressed="'+(key===k)+'">'+mwIcon(key)+'</button>').join("")+'</div></fieldset>'}
function mwBindIcons(root){root.querySelectorAll("[data-icon-picker]").forEach(p=>{p.querySelectorAll("[data-icon-key]").forEach(b=>b.onclick=()=>{const key=b.dataset.iconKey;p.querySelector("input").value=key;p.querySelector(".mw-icon-preview").innerHTML=mwIcon(key);p.querySelectorAll("[data-icon-key]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))})})}

const DEFAULT_CATEGORIES={
  expense:[["Cibo","food"],["Casa","home"],["Auto","car"],["Telefonia","phone"],["Svago","game"],["Abbigliamento","shirt"],["Studio","book"],["Tecnologia","laptop"],["Salute","health"],["Altro","box"]],
  income:[["Stipendio","work"],["Rimborso","refund"],["Regalo","gift"],["Extra","coins"],["Altro","income"]]
};
const COLORS=["#3568d4","#16a47a","#e05260","#e2a52e","#5b78df","#8c67d9","#d26a9b","#28a69a","#df8140","#72809a"];

const $=id=>document.getElementById(id);
const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const today=()=>dateKey(new Date());
const monthKey=d=>d.slice(0,7);
const money=n=>new Intl.NumberFormat("it-IT",{style:"currency",currency:"EUR"}).format(Number(n)||0);
const fmtDate=d=>new Intl.DateTimeFormat("it-IT",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(d+"T00:00:00"));
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

function defaultState(){
  return {
    version:VERSION,
    transactions:[],
    budgets:{},
    recurring:[],
    accounts:[{id:"main",name:"Conto principale",type:"Conto corrente",initial:0,icon:"bank"}],
    goals:[],
    subscriptions:[],
    debts:[],
    receipts:[],
    netWorthHistory:[],
    categories:JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)),
    settings:{dark:true,profileName:"",season:true,palette:"emerald",pinHash:"",autoLock:0},
    meta:{lastGenerated:{}}
  };
}
function normalize(raw){
  const s=raw&&typeof raw==="object"?raw:defaultState();
  const d=defaultState();
  s.transactions=Array.isArray(s.transactions)?s.transactions:[];
  s.budgets=s.budgets&&typeof s.budgets==="object"?s.budgets:{};
  s.recurring=Array.isArray(s.recurring)?s.recurring:[];
  s.accounts=Array.isArray(s.accounts)&&s.accounts.length?s.accounts:d.accounts;
  s.goals=Array.isArray(s.goals)?s.goals:[];
  s.subscriptions=Array.isArray(s.subscriptions)?s.subscriptions:[];
  s.debts=Array.isArray(s.debts)?s.debts:[];
  s.receipts=Array.isArray(s.receipts)?s.receipts:[];
  s.netWorthHistory=Array.isArray(s.netWorthHistory)?s.netWorthHistory:[];
  s.categories=s.categories&&typeof s.categories==="object"?s.categories:d.categories;
  s.categories.expense=Array.isArray(s.categories.expense)?s.categories.expense:d.categories.expense;
  s.categories.income=Array.isArray(s.categories.income)?s.categories.income:d.categories.income;
  s.settings={...d.settings,...(s.settings||{})};
  s.meta={...d.meta,...(s.meta||{})};
  if(!s.meta.lastGenerated||typeof s.meta.lastGenerated!=="object")s.meta.lastGenerated={};
  // Compatibility with old v3/v4/v5 records.
  s.transactions=s.transactions.map(t=>({...t,id:t.id||uid(),accountId:t.accountId||"main",note:t.note||"",method:t.method||"Altro",category:t.category||"Altro",description:t.description||"Movimento"}));
  s.recurring=s.recurring.map(r=>({...r,id:r.id||uid(),type:r.type||"income",frequency:r.frequency||"monthly",day:Number(r.day)||1,startDate:r.startDate||r.start_date||today(),active:r.active!==false,category:r.category||"Altro",method:r.method||"Bonifico",accountId:r.accountId||"main"}));
  if(!["1.0.0-beta.3","1.0.0-beta.4","1.0.0-beta.5","1.0.0-beta.6","1.0.0-beta.7","1.0.0-beta.8","1.0.0-beta.9","1.0.0-beta.10","1.0.0-beta.11","1.0.0-beta.12","1.0.0-beta.13","1.0.0-beta.14",VERSION].includes(s.version)){const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);for(const r of s.recurring)if(!r.scheduleFrom)r.scheduleFrom=dateKey(tomorrow)}
  return s;
}
const savedWallet=localStorage.getItem(STORAGE_KEY);
const legacyWallet=savedWallet===null?localStorage.getItem(OLD_KEY):null;
let state;
try{state=normalize(JSON.parse(savedWallet??legacyWallet??"null"));}catch(error){alert("Archivio locale non leggibile. Nessun dato è stato sovrascritto.");throw error;}
let calendarDate=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let lastActivity=Date.now();
let currentSection="dashboard";

function save(){
  const old=state.version;state.version=VERSION;
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(e){state.version=old;const raw=localStorage.getItem(STORAGE_KEY);if(raw)state=normalize(JSON.parse(raw));alert("Spazio locale insufficiente o salvataggio non disponibile. La modifica non è stata salvata.");throw e;}

}
function backup(){
  let arr=[];try{const raw=JSON.parse(localStorage.getItem(BACKUP_KEY)||"[]");if(Array.isArray(raw))arr=raw}catch(e){console.warn("Cronologia backup non leggibile",e)}
  const persisted=localStorage.getItem(STORAGE_KEY)??localStorage.getItem(OLD_KEY);
  arr.unshift({at:new Date().toISOString(),data:persisted?JSON.parse(persisted):state});
  try{localStorage.setItem(BACKUP_KEY,JSON.stringify(arr.slice(0,5)));}catch(e){console.warn("Backup automatico non disponibile",e);toast("Spazio insufficiente per un backup automatico: esporta un file JSON.","error");}
}
function commit(backupFirst=false){
  if(backupFirst) backup();
  save();
  renderAll();
}
let mwToastTimer;
function toast(msg,type=""){
  const el=$("toast");el.textContent=msg;el.className="toast "+type;
  clearTimeout(mwToastTimer);mwToastTimer=setTimeout(()=>el.classList.add("hidden"),2600);
}
function hashPin(pin){
  // Lightweight local hash. This is an app lock, not encryption.
  let h=2166136261;
  for(const c of pin){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  return (h>>>0).toString(16);
}
function isLocked(){return !!state.settings.pinHash && $("lockScreen").classList.contains("hidden")===false}
function showLock(){
  if(!state.settings.pinHash)return;
  $("modal").classList.add("hidden");
  $("lockScreen").classList.remove("hidden");$("app").classList.add("hidden");$("lockPin").value="";$("lockError").textContent="";
}
function unlock(){
  if(hashPin($("lockPin").value)===state.settings.pinHash){
    $("lockScreen").classList.add("hidden");$("app").classList.remove("hidden");lastActivity=Date.now();renderAll();
  }else $("lockError").textContent="PIN non corretto.";
}
function touch(){lastActivity=Date.now()}
document.addEventListener("click",touch);document.addEventListener("keydown",touch);
setInterval(()=>{if(state.settings.autoLock&&Date.now()-lastActivity>state.settings.autoLock*60000&&$("lockScreen").classList.contains("hidden"))showLock()},30000);

function monthTransactions(offset=0){
  const now=new Date(),d=new Date(now.getFullYear(),now.getMonth()+offset,1);const k=dateKey(d).slice(0,7);
  return state.transactions.filter(t=>t.date.startsWith(k));
}
function sum(a,fn){return a.reduce((x,v)=>x+(fn?fn(v):Number(v.amount)||0),0)}
function income(a){return sum(a,t=>t.type==="income"?Number(t.amount):0)}
function expense(a){return sum(a,t=>t.type==="expense"?Number(t.amount):0)}
function accountBalance(id){
  const a=state.accounts.find(x=>x.id===id);let b=Number(a?.initial)||0;
  for(const t of state.transactions)if(t.accountId===id)b+=t.type==="income"?Number(t.amount):-Number(t.amount);
  return b;
}
function totalBalance(){return state.accounts.reduce((x,a)=>x+accountBalance(a.id),0)}
function catList(type){return state.categories[type]||[]}
function catIcon(type,cat){return (catList(type).find(x=>x[0]===cat)||["","•"])[1]}
function prevMonthDate(d){const x=new Date(d.getFullYear(),d.getMonth()-1,1);return x}
function monthLabel(d){return new Intl.DateTimeFormat("it-IT",{month:"long",year:"numeric"}).format(d)}
function percent(n,d){return d?Math.round(n/d*100):0}
function clamp(n,a=0,b=100){return Math.max(a,Math.min(b,n))}

function scheduleDate(r,y,m){const start=new Date((r.startDate||today())+"T00:00:00");const day=r.frequency==="yearly"?start.getDate():Math.max(1,Math.min(31,Number(r.day)||1));return new Date(y,m,Math.min(day,new Date(y,m+1,0).getDate()))}
function occurrenceDates(r,from,to){const start=new Date((r.startDate||today())+"T00:00:00");if(!Number.isFinite(+start))return [];const floor=new Date(Math.max(+from,+start,r.scheduleFrom?+new Date(r.scheduleFrom+"T00:00:00"):0));if(!Number.isFinite(+floor)||floor>to)return [];const out=[];if(r.frequency==="weekly"){const weekday=Number.isInteger(r.weekday)&&r.weekday>=0&&r.weekday<=6?r.weekday:start.getDay();let d=new Date(floor);d.setDate(d.getDate()+(weekday-d.getDay()+7)%7);for(;d<=to;d.setDate(d.getDate()+7))out.push(new Date(d))}else{for(let m=new Date(floor.getFullYear(),floor.getMonth(),1);m<=to;m.setMonth(m.getMonth()+1)){if(r.frequency==="yearly"&&m.getMonth()!==start.getMonth())continue;const d=scheduleDate(r,m.getFullYear(),m.getMonth());if(d>=floor&&d<=to)out.push(d)}}return out}
function generateRecurring(){let changed=false;const now=new Date(today()+"T00:00:00");for(const r of state.recurring.filter(x=>x.active!==false)){if(!state.accounts.some(a=>a.id===r.accountId)||!Number.isFinite(Number(r.amount))||Number(r.amount)<=0)continue;for(const due of occurrenceDates(r,new Date((r.startDate||today())+"T00:00:00"),now)){const date=dateKey(due),key=r.id+"_"+date;if(!state.meta.lastGenerated[key]&&!state.transactions.some(t=>t.occurrence===key)){state.transactions.push({id:uid(),type:r.type,amount:Number(r.amount),date,category:r.category,method:r.method||"Altro",description:r.description,note:"Generato da ricorrenza",accountId:r.accountId,recurringId:r.id,occurrence:key});state.meta.lastGenerated[key]=true;changed=true}}}if(changed)save()}

function renderAll(){
  generateRecurring();
  renderDashboard();renderTransactions();renderAccounts();renderBudgets();renderGoals();renderRecurring();renderAnalytics();renderCalendar();renderAlerts();renderCategories();recordNetWorthSnapshot();renderNetWorth();renderSubscriptions();renderDebts();renderReceipts();renderReport();renderChangelog();renderSettings();
  updateBadge();
}
const TITLES={
  dashboard:["Home","Una panoramica chiara delle tue finanze."],
  wallet:["Il mio wallet","Tutti gli strumenti per gestire le tue finanze."],
  transactions:["Transazioni","Controlla, modifica e filtra tutti i movimenti."],
  accounts:["Conti","Separali per sapere esattamente dove sono i tuoi soldi."],
  budgets:["Budget","Limiti mensili per categoria con indicatori automatici."],
  goals:["Obiettivi","Trasforma un obiettivo in un percorso misurabile."],
  recurring:["Ricorrenti","Gestisci entrate e spese automatiche."],
  analytics:["Analisi","Confronti, medie e andamento delle tue abitudini."],
  networth:["Patrimonio","Disponibilità, risparmi e debiti."],
  subscriptions:["Abbonamenti","Controlla rinnovi e costi ricorrenti."],
  debts:["Debiti","Rate, residuo e scadenze."],
  receipts:["Ricevute","Documenti associati alle tue spese."],
  report:["Report","Riepilogo finanziario mensile."],
  calendar:["Calendario","Movimenti e scadenze"],
  alerts:["Avvisi","Segnalazioni basate sui tuoi budget e sulle tue spese."],
  categories:["Categorie","Personalizza le categorie che usi nelle transazioni."],
  changelog:["Changelog","Cronologia delle versioni, direttamente nell'app."],
  settings:["Impostazioni","Privacy, backup, tema e sicurezza."]
};
const WALLET_SECTIONS=new Set(["wallet","transactions","accounts","budgets","goals","recurring","analytics","networth","subscriptions","debts","receipts","report","categories"]);
function showSection(id){
  if(!TITLES[id]||!$(id))return;
  currentSection=id;
  if(id==="settings")mwSettingsTab="root";
  $("mwSectionHeading").hidden=id==="dashboard";
  $("mwBack")?.classList.toggle("hidden",["dashboard","wallet","calendar"].includes(id));
  $("mwBackLabel").textContent=WALLET_SECTIONS.has(id)?"Il mio wallet":id==="changelog"?"Impostazioni":"Home";
  $("mwSettings").hidden=false;$("mwSearch").hidden=false;$("mwSettings").classList.toggle("active",id==="settings");
  const screen=$(id);screen.classList.remove("mw-enter");
  $("mwScroll").scrollTop=0;
  document.querySelectorAll(".section").forEach(s=>s.classList.toggle("active",s.id===id));
  if(state.settings.motion!==false&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){void screen.offsetWidth;screen.classList.add("mw-enter")}

  document.querySelectorAll(".mobile-nav-item").forEach(b=>{const active=b.dataset.mobileTarget===(WALLET_SECTIONS.has(id)?"wallet":id==="calendar"?"calendar":"dashboard");b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  $("mwHeadingIcon").innerHTML=mwIcon(({"dashboard":"home","wallet":"wallet","transactions":"arrows","accounts":"bank","budgets":"gauge","goals":"target","recurring":"repeat","analytics":"chart","networth":"coins","subscriptions":"refresh","debts":"card","receipts":"file","report":"report","calendar":"calendar","alerts":"bell","categories":"grid","changelog":"history","settings":"settings"})[id]||"wallet");
  $("pageTitle").textContent=TITLES[id][0];$("pageSubtitle").textContent=TITLES[id][1];
  if(id==="calendar")renderCalendar();if(id==="settings")renderSettings();
}
document.querySelectorAll(".mobile-nav-item").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.mobileTarget)));
$("mwBack").onclick=()=>{if(currentSection==="settings"&&mwSettingsTab!=="root"){mwSettingsTab="root";renderSettings();$("mwScroll").scrollTop=0;return}showSection(WALLET_SECTIONS.has(currentSection)?"wallet":currentSection==="changelog"?"settings":"dashboard")};
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.go)));




function monthForecast(){
  const now=new Date(), days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(), day=now.getDate();
  const mt=monthTransactions(), inc=income(mt), exp=expense(mt), futureRec=state.recurring.filter(r=>r.active!==false).reduce((s,r)=>{
    const from=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),to=new Date(now.getFullYear(),now.getMonth()+1,0);return s+occurrenceDates(r,from,to).length*(r.type==="income"?Number(r.amount):-Number(r.amount));
  },0);
  const avgDaily=day?exp/day:0, projected=exp+avgDaily*Math.max(0,days-day);
  return {projected,forecastBalance:totalBalance()+futureRec-(projected-exp),inc,exp,daysLeft:days-day};
}
function mwUpdateGreeting(){const hour=new Date().getHours(),morning=hour>=6&&hour<12,afternoon=hour>=12&&hour<18;const greeting=morning?"Buongiorno":afternoon?"Buon pomeriggio":"Buonasera";$("mwGreeting").textContent=greeting+(state.settings.profileName?", "+state.settings.profileName:"");const shape=morning?'<path d="M3 18h18M6 15a6 6 0 0 1 12 0M12 3v3M4.2 8.2l2 2M19.8 8.2l-2 2"/>':afternoon?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>':'<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/>';$("mwGreetingIcon").innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg>'}
function renderDashboard(){
  mwUpdateGreeting();$("mwAccountSummary").textContent=state.accounts.length===1?state.accounts[0].name:state.accounts.length+" conti e portafogli";
  const mt=monthTransactions(), pm=monthTransactions(-1), inc=income(mt), exp=expense(mt), sav=inc-exp;

  $("totalBalance").textContent=money(totalBalance());
  $("monthIncome").textContent=money(inc);$("monthExpense").textContent=money(exp);$("monthSaving").textContent=money(sav);
  $("savingRate").textContent=(inc?Math.round(sav/inc*100):0)+"% del reddito";
  const pi=income(pm),pe=expense(pm);
  $("incomeCompare").textContent=compareText(inc,pi);
  $("expenseCompare").textContent=compareText(exp,pe);
  $("balanceTrend").textContent=sav>0?"Risparmio positivo":sav===0?"Saldo mensile in pareggio":"Mese in negativo";
  $("balanceTrend").className=sav>0?"positive":sav===0?"muted":"negative";
  $("balanceMonth").textContent=monthLabel(new Date());
  $("miniAccounts").innerHTML=state.accounts.slice(0,3).map(a=>`<span>${mwIcon(a.icon,"card")} ${esc(a.name)} <b>${money(accountBalance(a.id))}</b></span>`).join("");
  renderMonthlyChart();renderDonut();renderUpcoming();renderRecent();renderInsight();renderForecast();renderSubscriptionSummary();
}
function compareText(v,p){if(!p)return"Nuovo dato";const d=percent(Math.abs(v-p),Math.abs(p));return (v>=p?"▲ ":"▼ ")+d+"% vs mese scorso"}
function renderMonthlyChart(){
  const months=[];for(let i=5;i>=0;i--){const now=new Date(),d=new Date(now.getFullYear(),now.getMonth()-i,1);months.push(d)}
  const vals=months.map(d=>{const k=dateKey(d).slice(0,7);let ts=state.transactions.filter(t=>t.date.startsWith(k));return {d,inc:income(ts),exp:expense(ts),net:income(ts)-expense(ts)}});
  const max=Math.max(1,...vals.flatMap(x=>[x.inc,x.exp,Math.abs(x.net)]));
  $("monthlyChart").innerHTML=vals.map(x=>`<div class="month-col"><div class="bars"><i class="bar-income" style="height:${clamp(x.inc/max*100,3,100)}%"></i><i class="bar-expense" style="height:${clamp(x.exp/max*100,3,100)}%"></i></div><b>${new Intl.DateTimeFormat("it-IT",{month:"short"}).format(x.d)}</b><small>${money(x.net)}</small></div>`).join("");
}
function renderDonut(){
  const mt=monthTransactions(), total=expense(mt);$("donutTotal").textContent=money(total).replace(",00","");
  const by={};mt.filter(t=>t.type==="expense").forEach(t=>by[t.category]=(by[t.category]||0)+Number(t.amount));
  const entries=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  let start=0;const parts=entries.map(([c,v],i)=>{const p=total?v/total*100:0;const s=`${COLORS[i%COLORS.length]} ${start}% ${start+p}%`;start+=p;return s});
  $("donut").style.background=`conic-gradient(${parts.join(",")||"#e8edf5 0 100%"})`;
  $("categoryLegend").innerHTML=entries.length?entries.map(([c,v],i)=>`<div class="legend-row"><span><i style="background:${COLORS[i%COLORS.length]}"></i>${esc(c)}</span><b>${money(v)}</b></div>`).join(""):"<p class='empty'>Nessuna spesa questo mese.</p>";
}
function txRow(t,compact=false){
  const cls=t.type==="income"?"income":"expense", sign=t.type==="income"?"+":"−";
  return `<div class="tx-row ${compact?"compact":""}">
    <div class="tx-icon ${cls}">${mwIcon(catIcon(t.type,t.category))}</div>
    <div class="tx-main"><strong>${esc(t.description)}</strong><small>${esc(t.category)} · ${fmtDate(t.date)} · ${esc((state.accounts.find(a=>a.id===t.accountId)||{}).name||"Conto")}</small></div>
    <b class="tx-value ${cls}">${sign}${money(t.amount)}</b>
    ${compact?"":`<div class="row-actions"><button class="mini-btn" data-edit-tx="${esc(t.id)}" aria-label="Modifica movimento">Modifica</button><button class="mini-btn" data-del-tx="${esc(t.id)}" aria-label="Elimina movimento">Elimina</button></div>`}
  </div>`;
}
function bindTxActions(root=document){
  root.querySelectorAll("[data-edit-tx]").forEach(b=>b.onclick=()=>openTransaction(b.dataset.editTx));
  root.querySelectorAll("[data-del-tx]").forEach(b=>b.onclick=()=>deleteTransaction(b.dataset.delTx));
}
function renderRecent(){
  const a=[...state.transactions].sort((x,y)=>y.date.localeCompare(x.date)).slice(0,6);
  $("recent").innerHTML=a.length?a.map(t=>txRow(t,true)).join(""):"<div class='empty'>Nessuna transazione.</div>";
}
function renderUpcoming(){
  const future=state.recurring.filter(r=>r.active!==false).map(r=>{
    const next=nextRecurring(r);return {...r,next}
  }).sort((a,b)=>a.next.localeCompare(b.next)).slice(0,6);
  $("upcoming").innerHTML=future.length?future.map(r=>`<div class="upcoming-row"><div class="rec-icon ${r.type}">${mwIcon(r.type==="income"?"income":"expense")}</div><div class="tx-main"><strong>${esc(r.description)}</strong><small>${fmtDate(r.next)} · ${esc(r.category)}</small></div><b class="${r.type==="income"?"tx-value income":"tx-value expense"}">${r.type==="income"?"+":"−"}${money(r.amount)}</b></div>`).join(""):"<div class='empty'>Nessuna ricorrenza attiva.</div>";
}
function renderInsight(){
  const mt=monthTransactions(),exp=expense(mt),budgets=Object.entries(state.budgets);
  let html="";
  const over=budgets.map(([c,b])=>({c,b,u:sum(mt.filter(t=>t.type==="expense"&&t.category===c))})).find(x=>x.u>=x.b);
  if(over)html=`<div class="insight-icon">${mwIcon("alert")}</div><div><strong>Budget ${esc(over.c)} superato</strong><p>Hai speso ${money(over.u)} su ${money(over.b)}.</p></div>`;
  else if(exp===0)html=`<div class="insight-icon">${mwIcon("bulb")}</div><div><strong>Inizia a registrare i movimenti</strong><p>Con più dati potremo generare analisi e previsioni più precise.</p></div>`;
  else html=`<div class="insight-icon">${mwIcon("check")}</div><div><strong>${monthTransactions().filter(t=>t.type==="expense").length} spese registrate questo mese</strong><p>La tua percentuale di risparmio è ${income(mt)?Math.round((income(mt)-exp)/income(mt)*100):0}%.</p></div>`;
  $("smartInsight").innerHTML=html;
}


function renderForecast(){const f=monthForecast(),rate=f.inc?Math.round((f.inc-f.projected)/f.inc*100):null;$("forecastBox").innerHTML='<div class="forecast-number">'+money(f.forecastBalance)+'</div><div class="forecast-grid"><span>Spese previste<strong>'+money(f.projected)+'</strong></span><span>Risparmio stimato<strong class="'+(rate===null?"":rate>=0?"positive":"negative")+'">'+(rate===null?"—":rate+"%")+'</strong></span><span>Giorni rimanenti<strong>'+f.daysLeft+'</strong></span></div><p class="muted-line">Stima indicativa basata su ricorrenze e media delle spese.</p>'}
function subscriptionTotal(){
  return state.subscriptions.reduce((s,x)=>s+(x.frequency==="yearly"?Number(x.amount)/12:Number(x.amount)),0);
}
function renderSubscriptionSummary(){
  $("subscriptionSummary").innerHTML=state.subscriptions.length?`<div class="summary-big">${money(subscriptionTotal())}<small>/ mese</small></div><div class="muted-line">${state.subscriptions.length} abbonamenti · ${money(subscriptionTotal()*12)} stimati all'anno</div>`:'<div class="mw-home-empty">'+mwIcon("repeat")+'<div><b>Nessun abbonamento</b><small>Aggiungi i tuoi servizi ricorrenti.</small></div></div>';
}
function renderSubscriptions(){
  const total=subscriptionTotal();$("subscriptionTotal").innerHTML=`<div><span>Costo ricorrente stimato</span><strong>${money(total)}<small>/ mese</small></strong></div><div><span>Proiezione annuale</span><strong>${money(total*12)}</strong></div><div><span>Abbonamenti</span><strong>${state.subscriptions.length}</strong></div>`;
  $("subscriptionsGrid").innerHTML=state.subscriptions.length?state.subscriptions.map(s=>`<div class="subscription-card"><div class="sub-icon">${mwIcon(s.icon,"repeat")}</div><div class="grow"><h3>${esc(s.name)}</h3><small>${frequencyLabel(s)} · prossimo ${fmtDate(nextSub(s))}</small></div><strong>${money(s.amount)}<small>${s.frequency==="yearly"?"/ anno":"/ mese"}</small></strong><div class="row-actions"><button class="mini-btn" data-edit-sub="${s.id}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-sub="${s.id}" aria-label="Elimina">${mwIcon("trash")}</button></div></div>`).join(""):"<div class='empty large'>Nessun abbonamento. Aggiungi Netflix, Spotify, assicurazioni o altri costi ricorrenti.</div>";
  $("subscriptionsGrid").querySelectorAll("[data-edit-sub]").forEach(b=>b.onclick=()=>openSubscription(b.dataset.editSub));
  $("subscriptionsGrid").querySelectorAll("[data-del-sub]").forEach(b=>b.onclick=()=>deleteSubscription(b.dataset.delSub));
}
function nextSub(s){const base=new Date(today()+"T00:00:00"),start=new Date((s.startDate||today())+"T00:00:00"),floor=new Date(Math.max(+base,+start));return dateKey(occurrenceDates(s,floor,new Date(floor.getFullYear()+2,floor.getMonth(),floor.getDate()))[0]||floor)}
function openSubscription(id=null){
  const s=id?state.subscriptions.find(x=>x.id===id):null;
  openModal(`<h2>${s?"Modifica abbonamento":"Nuovo abbonamento"}</h2><form id="subForm" class="form-grid"><label>Servizio<input id="sName" class="input" required value="${esc(s?.name||"")}"></label><label>Costo<input id="sAmount" class="input" type="number" min=".01" step=".01" required value="${s?.amount||""}"></label><label>Frequenza<select id="sFreq" class="input"><option value="monthly">Mensile</option><option value="yearly">Annuale</option></select></label><label>Giorno<input id="sDay" class="input" type="number" min="1" max="31" value="${s?.day||1}"></label><label>Prossima/data di riferimento<input id="sStart" class="input" type="date" value="${s?.startDate||today()}"></label>${mwIconPicker("sIcon",s?.icon,"repeat")}<div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("sFreq").value=s?.frequency||"monthly";$("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("subForm").onsubmit=e=>{e.preventDefault();const row={id:s?.id||uid(),name:$("sName").value,amount:Number($("sAmount").value),frequency:$("sFreq").value,day:Number($("sDay").value)||1,startDate:$("sStart").value,icon:$("sIcon").value||"repeat"};if(s)state.subscriptions[state.subscriptions.findIndex(x=>x.id===s.id)]=row;else state.subscriptions.push(row);$("modal").classList.add("hidden");commit(true);toast("Abbonamento salvato","success")};
}
function deleteSubscription(id){if(confirm("Eliminare l'abbonamento?")){backup();state.subscriptions=state.subscriptions.filter(s=>s.id!==id);commit()}}
function renderDebts(){
  $("debtsGrid").innerHTML=state.debts.length?state.debts.map(d=>{const paid=Math.min(Number(d.total)-Number(d.remaining),Number(d.total)),p=percent(paid,d.total);return `<div class="debt-card"><div class="debt-head"><div class="debt-icon">${mwIcon(d.icon,"card")}</div><div class="grow"><h3>${esc(d.name)}</h3><small>Rata ${money(d.installment)} · prossima ${d.nextDate?fmtDate(d.nextDate):"—"}</small></div><div class="row-actions"><button class="mini-btn" data-edit-debt="${d.id}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-debt="${d.id}" aria-label="Elimina">${mwIcon("trash")}</button></div></div><div class="debt-numbers"><span>Pagato <b>${money(paid)}</b></span><span>Restante <b>${money(Math.max(0,d.remaining))}</b></span></div><div class="progress"><i style="width:${p}%"></i></div><div class="budget-foot"><span>${p}% rimborsato</span><b>${d.total?Math.ceil(Math.max(0,d.remaining)/Math.max(1,d.installment))+" rate circa":"—"}</b></div></div>`}).join(""):"<div class='empty large'>Nessun debito o finanziamento registrato.</div>";
  $("debtsGrid").querySelectorAll("[data-edit-debt]").forEach(b=>b.onclick=()=>openDebt(b.dataset.editDebt));$("debtsGrid").querySelectorAll("[data-del-debt]").forEach(b=>b.onclick=()=>deleteDebt(b.dataset.delDebt));
}
function openDebt(id=null){
  const d=id?state.debts.find(x=>x.id===id):null;
  openModal(`<h2>${d?"Modifica debito":"Nuovo debito"}</h2><form id="debtForm" class="form-grid"><label>Nome<input id="dName" class="input" required value="${esc(d?.name||"")}"></label><label>Importo totale<input id="dTotal" class="input" type="number" min=".01" step=".01" required value="${d?.total||""}"></label><label>Residuo<input id="dRemain" class="input" type="number" min="0" step=".01" required value="${d?.remaining??""}"></label><label>Rata<input id="dInstall" class="input" type="number" min=".01" step=".01" required value="${d?.installment||""}"></label><label>Prossima rata<input id="dDate" class="input" type="date" value="${d?.nextDate||today()}"></label>${mwIconPicker("dIcon",d?.icon,"card")}<div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");$("debtForm").onsubmit=e=>{e.preventDefault();const row={id:d?.id||uid(),name:$("dName").value,total:Number($("dTotal").value),remaining:Number($("dRemain").value),installment:Number($("dInstall").value),nextDate:$("dDate").value,icon:$("dIcon").value||"card"};if(d)state.debts[state.debts.findIndex(x=>x.id===d.id)]=row;else state.debts.push(row);$("modal").classList.add("hidden");commit(true);toast("Debito salvato","success")};
}
function deleteDebt(id){if(confirm("Eliminare questo debito?")){backup();state.debts=state.debts.filter(d=>d.id!==id);commit()}}
function renderReceipts(){
  $("receiptsGrid").innerHTML=state.receipts.length?state.receipts.slice().reverse().map(r=>`<div class="receipt-card"><div class="receipt-preview">${/^data:image\/(png|jpeg|webp|gif);base64,/i.test(r.data||"")?`<img src="${esc(r.data)}" alt="">`:mwIcon("file")}</div><div class="grow"><h3>${esc(r.title||"Ricevuta")}</h3><small>${r.date?fmtDate(r.date):"—"} · ${money(r.amount||0)} · ${esc(r.description||"")}</small></div><div class="row-actions"><button class="mini-btn" data-view-receipt="${r.id}" aria-label="Visualizza ricevuta">${mwIcon("eye")}</button><button class="mini-btn" data-del-receipt="${r.id}" aria-label="Elimina">${mwIcon("trash")}</button></div></div>`).join(""):"<div class='empty large'>Nessuna ricevuta archiviata.</div>";
  $("receiptsGrid").querySelectorAll("[data-view-receipt]").forEach(b=>b.onclick=()=>viewReceipt(b.dataset.viewReceipt));$("receiptsGrid").querySelectorAll("[data-del-receipt]").forEach(b=>b.onclick=()=>deleteReceipt(b.dataset.delReceipt));
}
function openReceipt(id=null){
  const r=id?state.receipts.find(x=>x.id===id):null;
  openModal(`<h2>${r?"Modifica ricevuta":"Aggiungi ricevuta"}</h2><form id="receiptForm" class="form-grid"><label>Titolo<input id="rcTitle" class="input" value="${esc(r?.title||"")}"></label><label>Importo<input id="rcAmount" class="input" type="number" step=".01" value="${r?.amount||""}"></label><label>Data<input id="rcDate" class="input" type="date" value="${r?.date||today()}"></label><label>Descrizione<input id="rcDesc" class="input" value="${esc(r?.description||"")}"></label><label class="wide">Foto/documento<input id="rcFile" class="input" type="file" accept="image/*,.pdf"></label><div id="receiptHint" class="wide muted-line">Per immagini, il file viene salvato localmente nel browser.</div><div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("receiptForm").onsubmit=async e=>{e.preventDefault();let data=r?.data||"";const file=$("rcFile").files[0];if(file){if(!/^(image\/(png|jpeg|webp|gif)|application\/pdf)$/i.test(file.type))return alert("Formato non supportato.");if(file.size>3_500_000)return alert("Per mantenere l'app leggera, usa file sotto 3,5 MB.");data=await new Promise((res,rej)=>{const rd=new FileReader();rd.onload=()=>res(rd.result);rd.onerror=rej;rd.readAsDataURL(file)})}const row={id:r?.id||uid(),title:$("rcTitle").value||"Ricevuta",amount:Number($("rcAmount").value)||0,date:$("rcDate").value,description:$("rcDesc").value,data};if(r)state.receipts[state.receipts.findIndex(x=>x.id===r.id)]=row;else state.receipts.push(row);$("modal").classList.add("hidden");commit(true);toast("Ricevuta salvata","success")};
}
function viewReceipt(id){const r=state.receipts.find(x=>x.id===id);if(!r)return;openModal(`<h2>${esc(r.title)}</h2><p class="modal-sub">${r.date?fmtDate(r.date):""} · ${money(r.amount||0)}</p>${/^data:image\/(png|jpeg|webp|gif);base64,/i.test(r.data||"")?`<img class="receipt-full" src="${esc(r.data)}" alt="Ricevuta">`:/^data:application\/pdf;base64,/i.test(r.data||"")?`<button id="mwPdfDownload" class="btn primary full">Scarica PDF</button>`:"<div class='empty'>Documento archiviato.</div>"}`);const b=$("mwPdfDownload");if(b)b.onclick=()=>{const a=document.createElement("a");a.href=r.data;a.download="ricevuta.pdf";a.click()}}
function deleteReceipt(id){if(confirm("Eliminare la ricevuta?")){backup();state.receipts=state.receipts.filter(r=>r.id!==id);commit()}}
function netWorth(){const assets=totalBalance(),debts=state.debts.reduce((s,d)=>s+Math.max(0,Number(d.remaining)||0),0);return {assets,debts,total:assets-debts}}
function recordNetWorthSnapshot(){const k=today().slice(0,7),nw=netWorth();const entry=state.netWorthHistory.find(x=>x.month===k);if(!entry||entry.value!==nw.total){if(entry)entry.value=nw.total;else state.netWorthHistory.push({month:k,value:nw.total});state.netWorthHistory=state.netWorthHistory.slice(-24);save()}}
function renderNetWorth(){
  const n=netWorth();$("netWorthValue").textContent=money(n.total);$("netWorthTrend").textContent=n.total>=0?"Patrimonio positivo":"Patrimonio negativo";
  $("netWorthBreakdown").innerHTML=`<div><span>Disponibilità</span><b>${money(totalBalance())}</b></div><div><span>Obiettivi (informativi)</span><b>${money(state.goals.reduce((s,g)=>s+Number(g.saved||0),0))}</b></div><div><span>Debiti</span><b class="negative">−${money(n.debts)}</b></div>`;
  const vals=[["Conti",totalBalance()],["Debiti",-n.debts]],mx=Math.max(1,...vals.map(x=>Math.abs(x[1])));$("netWorthBars").innerHTML=vals.map(x=>`<div class="net-bar"><div><span>${x[0]}</span><b class="${x[1]<0?"negative":""}">${money(x[1])}</b></div><div class="progress"><i style="width:${Math.abs(x[1])/mx*100}%;background:${x[1]<0?"var(--red)":"var(--primary)"}"></i></div></div>`).join("");
  const hist=state.netWorthHistory.slice(-8),hm=Math.max(1,...hist.map(x=>Math.abs(x.value)));$("netWorthHistory").innerHTML=hist.length?hist.map(x=>`<div class="history-col"><i style="height:${clamp(Math.abs(x.value)/hm*100,4,100)}%"></i><small>${x.month.slice(5)}</small><b>${money(x.value)}</b></div>`).join(""):"<div class='empty'>Servono alcuni mesi di dati per vedere l'andamento.</div>";
}
function reportMonthValue(){return $("reportMonth").value||today().slice(0,7)}
function renderReport(){
  if(!$("reportMonth"))return;if(!$("reportMonth").value)$("reportMonth").value=today().slice(0,7);const k=reportMonthValue(),ts=state.transactions.filter(t=>t.date.startsWith(k)),inc=income(ts),exp=expense(ts),sav=inc-exp;
  const by={};ts.filter(t=>t.type==="expense").forEach(t=>by[t.category]=(by[t.category]||0)+Number(t.amount));const cats=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  $("reportPreview").innerHTML=`<div class="report-brand"><img src="logo.svg"><div><strong>myWallet</strong><span>Report finanziario · ${esc(k)}</span></div></div><div class="report-title"><h1>${monthLabel(new Date(k+"-01T00:00:00"))}</h1><p>Riepilogo delle tue finanze personali</p></div><div class="report-metrics"><div><span>Entrate</span><b class="positive">${money(inc)}</b></div><div><span>Spese</span><b class="negative">${money(exp)}</b></div><div><span>Risparmio</span><b>${money(sav)}</b></div><div><span>Tasso</span><b>${inc?Math.round(sav/inc*100):0}%</b></div></div><div class="report-cols"><div><h3>Spese per categoria</h3>${cats.length?cats.map(([c,v])=>`<div class="report-line"><span>${esc(c)}</span><b>${money(v)}</b></div>`).join(""):"<p class='muted-line'>Nessuna spesa.</p>"}</div><div><h3>Indicatori</h3><div class="report-line"><span>Transazioni</span><b>${ts.length}</b></div><div class="report-line"><span>Spesa media</span><b>${money(ts.filter(t=>t.type==="expense").length?exp/ts.filter(t=>t.type==="expense").length:0)}</b></div><div class="report-line"><span>Abbonamenti mensili</span><b>${money(subscriptionTotal())}</b></div><div class="report-line"><span>Patrimonio netto attuale</span><b>${money(netWorth().total)}</b></div></div></div><div class="report-note"><strong>Analisi</strong><p>${sav>=0?`Hai chiuso il mese con un risparmio di ${money(sav)}.`:`Hai chiuso il mese in negativo di ${money(Math.abs(sav))}.`} ${cats[0]?`La categoria con più spesa è ${esc(cats[0][0])}.`:""}</p></div>`;
}
if($("reportMonth"))$("reportMonth").addEventListener("change",renderReport);
if($("printReport"))$("printReport").onclick=()=>window.print();

function renderTransactions(){
  const opts=(sel,arr)=>{const v=$(sel).value;$(sel).innerHTML=arr;$(sel).value=[...$(sel).options].some(o=>o.value===v)?v:"all"};
  opts("txAccount",'<option value="all">Tutti i conti</option>'+state.accounts.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join(""));
  opts("txCategory",'<option value="all">Tutte le categorie</option>'+[...new Set([...state.categories.expense,...state.categories.income].map(x=>x[0]))].map(c=>`<option>${esc(c)}</option>`).join(""));
  const q=$("txSearch").value.trim().toLowerCase(),type=$("txType").value,acc=$("txAccount").value,cat=$("txCategory").value,from=$("txFrom").value,to=$("txTo").value;
  let a=state.transactions.filter(t=>(!q||`${t.description} ${t.note} ${t.category}`.toLowerCase().includes(q))&&(type==="all"||t.type===type)&&(acc==="all"||t.accountId===acc)&&(cat==="all"||t.category===cat)&&(!from||t.date>=from)&&(!to||t.date<=to)).sort((x,y)=>y.date.localeCompare(x.date));
  $("mwTxSummary").innerHTML='<div><small>Entrate</small><b class="positive">'+money(income(a))+'</b></div><div><small>Spese</small><b class="negative">'+money(expense(a))+'</b></div><div><small>Movimenti</small><b>'+a.length+'</b></div>';
  $("transactionsList").innerHTML=a.length?a.map(t=>txRow(t)).join(""):"<div class='empty large'>Nessuna transazione corrisponde ai filtri.</div>";
  bindTxActions($("transactionsList"));
}
["txSearch","txType","txAccount","txCategory","txFrom","txTo"].forEach(id=>$(id).addEventListener("input",renderTransactions));

function renderAccounts(){
  $("accountsGrid").innerHTML=state.accounts.map(a=>{
    const bal=accountBalance(a.id),count=state.transactions.filter(t=>t.accountId===a.id).length;
    return `<div class="account-card"><div class="account-top"><div class="account-icon">${mwIcon(a.icon,"card")}</div><div class="row-actions"><button class="mini-btn" data-edit-account="${a.id}" aria-label="Modifica">${mwIcon("edit")}</button>${state.accounts.length>1?`<button class="mini-btn" data-del-account="${a.id}" aria-label="Elimina">${mwIcon("trash")}</button>`:""}</div></div><h3>${esc(a.name)}</h3><small>${esc(a.type)} · ${count} movimenti</small><strong class="${bal>=0?"positive":"negative"}">${money(bal)}</strong></div>`;
  }).join("");
  $("accountsGrid").querySelectorAll("[data-edit-account]").forEach(b=>b.onclick=()=>openAccount(b.dataset.editAccount));
  $("accountsGrid").querySelectorAll("[data-del-account]").forEach(b=>b.onclick=()=>deleteAccount(b.dataset.delAccount));
}

function renderBudgets(){
  const mt=monthTransactions();
  const entries=Object.entries(state.budgets);
  $("budgetGrid").innerHTML=entries.length?entries.map(([cat,limit])=>{
    const used=sum(mt.filter(t=>t.type==="expense"&&t.category===cat)),p=percent(used,limit),over=used>limit;
    return `<div class="budget-card"><div class="budget-head"><div><span class="cat-badge">${mwIcon(catIcon("expense",cat))}</span><strong>${esc(cat)}</strong></div><div class="row-actions"><button class="mini-btn" data-edit-budget="${esc(cat)}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-budget="${esc(cat)}" aria-label="Elimina">${mwIcon("trash")}</button></div></div><div class="budget-numbers"><strong>${money(used)}</strong><span>di ${money(limit)}</span></div><div class="progress"><i class="${over?"over":""}" style="width:${clamp(p)}%"></i></div><div class="budget-foot"><span>${p}% utilizzato</span><b class="${over?"negative":"positive"}">${over?"Superato":"Disponibile "+money(Math.max(0,limit-used))}</b></div></div>`;
  }).join(""):"<div class='empty large'>Nessun budget configurato.</div>";
  $("budgetGrid").querySelectorAll("[data-edit-budget]").forEach(b=>b.onclick=()=>openBudget(b.dataset.editBudget));
  $("budgetGrid").querySelectorAll("[data-del-budget]").forEach(b=>b.onclick=()=>deleteBudget(b.dataset.delBudget));
}

function renderGoals(){
  $("goalsGrid").innerHTML=state.goals.length?state.goals.map(g=>{
    const p=clamp(percent(g.saved,g.target)),remaining=Math.max(0,g.target-g.saved);
    return `<div class="goal-card"><div class="goal-head"><div class="goal-icon">${mwIcon(g.icon,"target")}</div><div class="grow"><h3>${esc(g.name)}</h3><small>${g.deadline?`Scadenza ${fmtDate(g.deadline)}`:"Nessuna scadenza"}</small></div><div class="row-actions"><button class="mini-btn" data-edit-goal="${g.id}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-goal="${g.id}" aria-label="Elimina">${mwIcon("trash")}</button></div></div><div class="goal-value">${money(g.saved)} <span>/ ${money(g.target)}</span></div><div class="progress goal-progress"><i style="width:${p}%"></i></div><div class="budget-foot"><span>${p}% completato</span><b>${remaining?`Mancano ${money(remaining)}`:"Obiettivo raggiunto"}</b></div></div>`;
  }).join(""):"<div class='empty large'>Crea il tuo primo obiettivo di risparmio.</div>";
  $("goalsGrid").querySelectorAll("[data-edit-goal]").forEach(b=>b.onclick=()=>openGoal(b.dataset.editGoal));
  $("goalsGrid").querySelectorAll("[data-del-goal]").forEach(b=>b.onclick=()=>deleteGoal(b.dataset.delGoal));
}

function nextRecurring(r){const base=new Date(today()+"T00:00:00");const start=new Date((r.startDate||today())+"T00:00:00");const floor=new Date(Math.max(+base,+start,r.scheduleFrom?+new Date(r.scheduleFrom+"T00:00:00"):0));const end=new Date(floor.getFullYear()+2,floor.getMonth(),floor.getDate());return dateKey(occurrenceDates(r,floor,end).find(d=>!state.meta.lastGenerated[r.id+"_"+dateKey(d)]&&!state.transactions.some(t=>t.occurrence===r.id+"_"+dateKey(d)))||floor)}
function renderRecurring(){
  $("recurringGrid").innerHTML=state.recurring.length?state.recurring.map(r=>`<div class="rec-card ${r.active===false?"paused":""}"><div class="rec-head"><div class="rec-icon ${r.type}">${mwIcon(r.type==="income"?"income":"expense")}</div><div class="grow"><h3>${esc(r.description)}</h3><small>${esc(r.category)} · ${frequencyLabel(r)}</small></div><span class="status ${r.active===false?"paused":""}">${r.active===false?"In pausa":"Attiva"}</span></div><div class="rec-middle"><strong class="${r.type==="income"?"positive":"negative"}">${r.type==="income"?"+":"−"}${money(r.amount)}</strong><span>Prossima: ${fmtDate(nextRecurring(r))}</span></div><div class="rec-foot"><button class="btn tiny secondary" data-toggle-rec="${r.id}">${r.active===false?"Riattiva":"Sospendi"}</button><div class="row-actions"><button class="mini-btn" data-edit-rec="${r.id}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-rec="${r.id}" aria-label="Elimina">${mwIcon("trash")}</button></div></div></div>`).join(""):"<div class='empty large'>Nessuna entrata o spesa ricorrente.</div>";
  $("recurringGrid").querySelectorAll("[data-toggle-rec]").forEach(b=>b.onclick=()=>{const r=state.recurring.find(x=>x.id===b.dataset.toggleRec);r.active=r.active===false;if(r.active)r.scheduleFrom=today();commit(true);});
  $("recurringGrid").querySelectorAll("[data-edit-rec]").forEach(b=>b.onclick=()=>openRecurring(b.dataset.editRec));
  $("recurringGrid").querySelectorAll("[data-del-rec]").forEach(b=>b.onclick=()=>deleteRecurring(b.dataset.delRec));
}
function frequencyLabel(r){if(r.frequency==="weekly")return"Ogni settimana";if(r.frequency==="yearly")return"Ogni anno";return"Ogni mese";}

function renderAnalytics(){
  const n=Number($("analyticsPeriod")?.value||6), months=[];for(let i=n-1;i>=0;i--){const now=new Date(),d=new Date(now.getFullYear(),now.getMonth()-i,1);months.push(d)}
  const vals=months.map(d=>{const k=dateKey(d).slice(0,7),ts=state.transactions.filter(t=>t.date.startsWith(k));return{d,inc:income(ts),exp:expense(ts),net:income(ts)-expense(ts)}});
  const totalI=sum(vals,x=>x.inc),totalE=sum(vals,x=>x.exp),avgE=totalE/n,rate=totalI?Math.round((totalI-totalE)/totalI*100):0;
  const best=vals.reduce((a,b)=>b.net>a.net?b:a,vals[0]||{net:0});
  $("analyticsCards").innerHTML=`<div class="analytics-card"><span>Entrate totali</span><strong class="positive">${money(totalI)}</strong><small>ultimi ${n} mesi</small></div><div class="analytics-card"><span>Spese totali</span><strong class="negative">${money(totalE)}</strong><small>ultimi ${n} mesi</small></div><div class="analytics-card"><span>Media spese/mese</span><strong>${money(avgE)}</strong><small>media del periodo</small></div><div class="analytics-card"><span>Tasso risparmio</span><strong>${rate}%</strong><small>del reddito</small></div><div class="analytics-card"><span>Mese migliore</span><strong>${money(best.net||0)}</strong><small>${best.d?monthLabel(best.d):"—"}</small></div>`;
  const max=Math.max(1,...vals.flatMap(x=>[x.inc,x.exp]));
  $("incomeExpenseChart").innerHTML=vals.map(x=>`<div class="compare-col"><div class="compare-bars"><i class="bar-income" style="height:${clamp(x.inc/max*100,2,100)}%"></i><i class="bar-expense" style="height:${clamp(x.exp/max*100,2,100)}%"></i></div><small>${new Intl.DateTimeFormat("it-IT",{month:"short"}).format(x.d)}</small></div>`).join("");
  const mt=monthTransactions(),by={};mt.filter(t=>t.type==="expense").forEach(t=>by[t.category]=(by[t.category]||0)+Number(t.amount));const cats=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,8),mx=cats[0]?.[1]||1;
  $("categoryBars").innerHTML=cats.length?cats.map(([c,v],i)=>`<div class="cat-bar-row"><div><span>${mwIcon(catIcon("expense",c))} ${esc(c)}</span><b>${money(v)}</b></div><div class="progress"><i style="width:${v/mx*100}%;background:${COLORS[i%COLORS.length]}"></i></div></div>`).join(""):"<div class='empty'>Nessuna spesa questo mese.</div>";
}
$("analyticsPeriod").addEventListener("change",renderAnalytics);

let mwSelectedDate=today(),mwCalWeek=false;
function mwCalEvents(from,to){const a=state.transactions.filter(t=>t.date>=dateKey(from)&&t.date<=dateKey(to)).map(t=>({...t,planned:false}));for(const r of state.recurring.filter(x=>x.active!==false))for(const d of occurrenceDates(r,from,to)){const date=dateKey(d);if(date>=today()&&!state.meta.lastGenerated[r.id+"_"+date]&&!state.transactions.some(t=>t.occurrence===r.id+"_"+date))a.push({...r,date,planned:true})}return a.sort((a,b)=>a.date.localeCompare(b.date))}
function renderCalendar(){const y=calendarDate.getFullYear(),m=calendarDate.getMonth(),first=new Date(y,m,1),last=new Date(y,m+1,0);const selected=new Date(mwSelectedDate+"T00:00:00"),weekStart=new Date(selected);weekStart.setDate(selected.getDate()-(selected.getDay()+6)%7);const weekEnd=new Date(weekStart);weekEnd.setDate(weekEnd.getDate()+6);const from=mwCalWeek?weekStart:first,to=mwCalWeek?weekEnd:last,events=mwCalEvents(from,to);$("calendarTitle").textContent=first.toLocaleDateString("it-IT",{month:"long",year:"numeric"});$("mwCalToggle").textContent=mwCalWeek?"Settimana · passa al mese":"Mese · passa alla settimana";$("mwCalTotal").textContent=events.length;$("mwCalFuture").textContent=events.filter(t=>t.planned||t.date>today()).length;$("mwCalRecorded").textContent=events.filter(t=>!t.planned&&t.date<=today()).length;let out=["Lu","Ma","Me","Gi","Ve","Sa","Do"].map(x=>"<small>"+x+"</small>").join("");if(!mwCalWeek)out+="<span></span>".repeat((first.getDay()+6)%7);for(let d=new Date(from);d<=to;d.setDate(d.getDate()+1)){const k=dateKey(d),rows=events.filter(t=>t.date===k),colors=[...new Set(rows.map(t=>t.planned?"#f0a3ce":t.type==="income"?"#4ade80":"#f87171"))];out+='<button type="button" class="'+(rows.length?"cal-has ":"")+(k===today()?"cal-today":"")+'" aria-pressed="'+(k===mwSelectedDate)+'" data-cal-date="'+k+'" aria-label="'+esc(d.toLocaleDateString("it-IT",{dateStyle:"full"})+" · "+rows.length+" movimenti")+'">'+d.getDate()+'<span class="cal-dots">'+colors.map(color=>'<i style="background:'+color+'"></i>').join("")+'</span></button>'}$("calendarGrid").innerHTML=out;$("calendarGrid").querySelectorAll("[data-cal-date]").forEach(b=>b.onclick=()=>{mwSelectedDate=b.dataset.calDate;const d=new Date(mwSelectedDate+"T00:00:00");calendarDate=new Date(d.getFullYear(),d.getMonth(),1);renderCalendar()});const rows=mwCalEvents(selected,selected);$("mwCalendarDay").innerHTML='<span class="cal-kicker">Agenda del giorno · '+rows.length+' movimenti</span><h2>'+esc(selected.toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}))+'</h2>'+(rows.length?rows.map(t=>'<div class="cal-event" style="--event-color:'+(t.planned?"#f0a3ce":t.type==="income"?"#4ade80":"#f87171")+'"><div class="cal-event-meta"><span>'+(t.planned?"Programmato":"Registrato")+'</span><span>'+(t.type==="income"?"+":"−")+money(t.amount)+'</span></div><h3>'+esc(t.description)+'</h3><p>'+esc(t.category||"")+'</p></div>').join(""):'<div class="cal-empty"><b>Nessun movimento</b>Nessuna entrata, spesa o scadenza per questo giorno.</div>')}
function mwMoveCal(n){if(mwCalWeek){const d=new Date(mwSelectedDate+"T00:00:00");d.setDate(d.getDate()+n*7);mwSelectedDate=dateKey(d);calendarDate=new Date(d.getFullYear(),d.getMonth(),1)}else{calendarDate=new Date(calendarDate.getFullYear(),calendarDate.getMonth()+n,1);mwSelectedDate=dateKey(calendarDate)}renderCalendar()}
$("prevMonth").onclick=()=>mwMoveCal(-1);$("nextMonth").onclick=()=>mwMoveCal(1);$("mwCalToggle").onclick=()=>{mwCalWeek=!mwCalWeek;renderCalendar()};$("mwCalToday").onclick=()=>{const d=new Date();mwSelectedDate=today();calendarDate=new Date(d.getFullYear(),d.getMonth(),1);renderCalendar()};$("mwCalAdd").onclick=()=>{openTransaction(null,"expense");$("fDate").value=mwSelectedDate};let mwCalTouch=null;$("calendarGrid").addEventListener("touchstart",e=>{mwCalTouch=[e.changedTouches[0].clientX,e.changedTouches[0].clientY]},{passive:true});$("calendarGrid").addEventListener("touchend",e=>{if(!mwCalTouch)return;const dx=e.changedTouches[0].clientX-mwCalTouch[0],dy=e.changedTouches[0].clientY-mwCalTouch[1];mwCalTouch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)mwMoveCal(dx<0?1:-1)},{passive:true});

function buildAlerts(){
  const a=[],mt=monthTransactions();
  Object.entries(state.budgets).forEach(([c,l])=>{const u=sum(mt.filter(t=>t.type==="expense"&&t.category===c));const p=percent(u,l);if(p>=100)a.push({level:"danger",title:`Budget ${c} superato`,text:`Hai speso ${money(u)} su ${money(l)}.`});else if(p>=80)a.push({level:"warn",title:`Budget ${c} quasi esaurito`,text:`Hai utilizzato il ${p}% del limite.`})});
  const sav=income(mt)-expense(mt);if(sav<0)a.push({level:"danger",title:"Mese in negativo",text:`Le spese superano le entrate di ${money(Math.abs(sav))}.`});
  const upcoming=state.recurring.filter(r=>r.active!==false).map(r=>({r,d:new Date(nextRecurring(r)+"T00:00:00")})).filter(x=>(x.d-new Date(today()+"T00:00:00"))<8*864e5&&x.d>=new Date(today()+"T00:00:00"));
  if(upcoming.length)a.push({level:"info",title:`${upcoming.length} ricorrenze nei prossimi 7 giorni`,text:upcoming.map(x=>x.r.description).join(", ")});
  return a;
}
function renderAlerts(){
  const a=buildAlerts();$("alertsList").innerHTML=a.length?a.map(x=>`<div class="alert-card ${x.level}"><div class="alert-icon">${mwIcon(x.level==="info"?"info":"alert")}</div><div><strong>${esc(x.title)}</strong><p>${esc(x.text)}</p></div></div>`).join(""):"<div class='empty large'>Nessun avviso. La situazione sembra sotto controllo.</div>";
}
function updateBadge(){const n=buildAlerts().length;$("mwAlertNumber").textContent=n;$("mwAlertNumber").hidden=!n;if($("mwAlertCount"))$("mwAlertCount").textContent=n?`${n} avvisi da controllare`:"Nessun avviso"}

function renderCategories(){
  const rows=[...state.categories.expense.map(x=>({type:"expense",name:x[0],icon:x[1]})),...state.categories.income.map(x=>({type:"income",name:x[0],icon:x[1]}))];
  $("categoriesGrid").innerHTML=rows.map(c=>`<div class="category-card"><span class="category-icon">${mwIcon(c.icon,"pin")}</span><div class="grow"><strong>${esc(c.name)}</strong><small>${c.type==="income"?"Entrata":"Spesa"}</small></div><button class="mini-btn" data-edit-cat="${c.type}|${encodeURIComponent(c.name)}" aria-label="Modifica">${mwIcon("edit")}</button><button class="mini-btn" data-del-cat="${c.type}|${encodeURIComponent(c.name)}" aria-label="Elimina">${mwIcon("trash")}</button></div>`).join("");
  $("categoriesGrid").querySelectorAll("[data-edit-cat]").forEach(b=>b.onclick=()=>openCategory(b.dataset.editCat));
  $("categoriesGrid").querySelectorAll("[data-del-cat]").forEach(b=>b.onclick=()=>deleteCategory(b.dataset.delCat));
}
function renderChangelog(){
  $("changelogContent").innerHTML=[
    ["1.0.0 Beta 15","Rifinitura grafica",["Font di sistema uniforme anche negli importi","Previsione mensile compatta e stati vuoti coerenti","Fiocchi vettoriali più dettagliati"]],
    ["1.0.0 Beta 14","Revisione interfaccia e stabilità",["Icone dedicate e componenti coerenti in tutti i menu","Animazioni configurabili, calendario e accessibilità","Correzione migrazione ricorrenze, backup e avvisi"]],
    ["1.0.0 Beta 13","Icone SVG",["Libreria vettoriale centralizzata","Selettore grafico per conti, categorie, debiti, obiettivi e abbonamenti","Compatibilità con le icone precedenti"]],
    ["1.0.0 Beta 12","Home coordinata con myGarage",["Conti, avvisi e nuovo movimento in primo piano","Riepilogo finanziario unificato nella scheda principale","Saluto dinamico e decorazioni stagionali"]],
    ["1.0.0 Beta 11","Layout e aree sicure",["Intestazione fissa, scorrimento interno e barra inferiore indipendenti","Footer separato e ritorno all’inizio dei menu"]],
    ["1.0.0 Beta 10","Calendario condiviso",["Layout e componenti calendario ripresi da myGarage","Vista mensile e settimanale, legenda e movimenti"]],
    ["1.0.0 Beta 9","Aggiornamenti PWA",["Verifica manuale degli aggiornamenti dalle informazioni","Ricarica della versione online senza cancellare i dati locali"]],
    ["1.0.0 Beta 8","Layout condiviso",["Intestazione, saluto, barra inferiore e impostazioni allineati a myGarage","Luci nella scheda principale e azioni non flottanti"]],
    ["1.0.0 Beta 7","Navigazione come myGarage",["Tre voci nella barra inferiore","Menu finanziari raccolti in Il mio wallet","Impostazioni dalla Home"]],
    ["1.0.0 Beta 6","Nuova identità visiva",["Logo vettoriale compatto senza deformazioni","Cappellino integrato sulla lettera t","Icona coordinata"]],
    ["1.0.0 Beta 5","Rifinitura grafica e avvio",["Splash screen, neve e luci coordinate con myGarage","Animazioni e navigazione migliorate","Correzioni a ricerca e calendario"]],
    ["1.0.0 Beta 4","Interfaccia coordinata con myGarage",["Logo tipografico, schede, impostazioni e movimenti uniformati","Calendario, backup e gestione categorie migliorati"]],
    ["1.0.0 Beta 3","Consolidamento",["Eliminati i conflitti della vecchia GUI","Calendario e calcolo delle ricorrenze corretti","Backup e navigazione migliorati"]],
    ["1.0.0 Beta 2","Interfaccia coordinata",["Menu, animazioni, logo e temi stagionali ispirati a myGarage"]],
    ["1.0.0 Beta 1","myWallet: architettura locale",["Dati separati dalla versione precedente","Nessun account o sincronizzazione cloud","Interfaccia mobile con tema smeraldo"]]
  ].map((v,i)=>`<article class="timeline-item ${i===0?"current":""}"><div class="timeline-dot"></div><div class="timeline-card"><div class="timeline-head"><span class="version-pill">${v[0]}</span>${i===0?"<b>VERSIONE ATTUALE</b>":""}</div><h3>${v[1]}</h3><ul>${v[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></article>`).join("");
}
let mwSettingsTab="root";
function renderSettings(){
  $("mwProfileName").textContent=state.settings.profileName||"Profilo personale";document.querySelector(".mw-avatar").textContent=String(state.settings.profileName||"").trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join("")||"MW";$("mwMotion").checked=state.settings.motion!==false;document.documentElement.dataset.motion=state.settings.motion===false?"off":"on";
  $("mwProfileCard").hidden=mwSettingsTab!=="root";$("mwSettingsRoot").hidden=mwSettingsTab!=="root";
  if(currentSection==="settings"){$("pageTitle").textContent=({root:"Impostazioni",appearance:"Aspetto e temi",home:"Personalizza Home",data:"Dati e sicurezza",info:"Informazioni",interactions:"Interazioni"})[mwSettingsTab];$("pageSubtitle").textContent=mwSettingsTab==="root"?"Preferenze e sicurezza":"";$("mwBack").classList.toggle("hidden",mwSettingsTab==="root");$("mwBackLabel").textContent="Impostazioni";$("mwHeadingIcon").innerHTML=mwIcon(({root:"settings",appearance:"sun",home:"home",data:"shield",info:"info",interactions:"settings"})[mwSettingsTab]||"settings")}
  for(const [input,section,key] of [["mwShowCharts","mwHomeCharts","showCharts"],["mwShowRecent","mwHomeRecent","showRecent"],["mwShowForecast","mwHomeForecast","showForecast"]]){$(input).checked=state.settings[key]!==false;$(section).hidden=!$(input).checked;}
  document.querySelectorAll("[data-settings-group]").forEach(el=>{el.classList.toggle("mw-group-hidden",el.dataset.settingsGroup!==mwSettingsTab)});
  document.querySelectorAll("[data-settings-tab]").forEach(el=>el.classList.toggle("active",el.dataset.settingsTab===mwSettingsTab));
  document.body.classList.toggle("dark",!!state.settings.dark);
  mwTheme();
  $("pinStatus").textContent=state.settings.pinHash?"PIN attivo":"PIN non attivo";
  $("pinToggle").textContent=state.settings.pinHash?"Cambia/Rimuovi PIN":"Configura PIN";
  $("autoLock").value=String(state.settings.autoLock||0);$("themeSelect").value=state.settings.dark?"dark":"light";
  document.body.classList.toggle("dark",!!state.settings.dark);

}

function openModal(content){$("modalContent").innerHTML=content;mwBindIcons($("modalContent"));$("modal").classList.remove("hidden");const card=$("modalContent").parentElement;if(card){card.scrollTop=0;card.classList.remove("mw-sheet-enter");void card.offsetWidth;card.classList.add("mw-sheet-enter")};$("modalContent").querySelectorAll(".modal-actions .btn").forEach(b=>b.classList.add("mw-action"));}
$("modalClose").onclick=()=>$("modal").classList.add("hidden");$("modal").addEventListener("click",e=>{if(e.target===$("modal"))$("modal").classList.add("hidden")});

function accountOptions(selected="main"){return state.accounts.map(a=>`<option value="${a.id}" ${a.id===selected?"selected":""}>${esc(a.name)}</option>`).join("")}
function categoryOptions(type,selected=""){return catList(type).map(c=>`<option value="${esc(c[0])}" ${c[0]===selected?"selected":""}>${esc(c[0])}</option>`).join("")}

function openTransaction(id=null,type="expense"){
  const t=id?state.transactions.find(x=>x.id===id):null,tt=t?.type||type;
  openModal(`<h2>${t?"Modifica transazione":"Nuova transazione"}</h2><p class="modal-sub">Registra il movimento in modo rapido e preciso.</p>
  <form id="txForm" class="form-grid">
    <label>Tipo<select id="fType" class="input"><option value="expense" ${tt==="expense"?"selected":""}>Spesa</option><option value="income" ${tt==="income"?"selected":""}>Entrata</option></select></label>
    <label>Importo<input id="fAmount" class="input" type="number" min=".01" step=".01" required value="${t?.amount||""}"></label>
    <label>Data<input id="fDate" class="input" type="date" required value="${t?.date||today()}"></label>
    <label>Conto<select id="fAccount" class="input">${accountOptions(t?.accountId||"main")}</select></label>
    <label>Categoria<select id="fCategory" class="input">${categoryOptions(tt,t?.category||"")}</select></label>
    <label>Metodo<input id="fMethod" class="input" value="${esc(t?.method||"Carta")}"></label>
    <label class="wide">Descrizione<input id="fDesc" class="input" required value="${esc(t?.description||"")}"></label>
    <label class="wide">Nota<textarea id="fNote" class="input">${esc(t?.note||"")}</textarea></label>
    <div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div>
  </form>`);
  $("fType").onchange=()=>{$("fCategory").innerHTML=categoryOptions($("fType").value,"")};
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("txForm").onsubmit=e=>{e.preventDefault();const row={...t,id:t?.id||uid(),type:$("fType").value,amount:Number($("fAmount").value),date:$("fDate").value,accountId:$("fAccount").value,category:$("fCategory").value,method:$("fMethod").value,description:$("fDesc").value,note:$("fNote").value};if(t)state.transactions[state.transactions.findIndex(x=>x.id===t.id)]=row;else state.transactions.push(row);$("modal").classList.add("hidden");commit(true);toast(t?"Transazione modificata":"Transazione salvata","success")};
}
function deleteTransaction(id){if(confirm("Eliminare questa transazione?")){backup();state.transactions=state.transactions.filter(t=>t.id!==id);commit();toast("Transazione eliminata")}}

function openAccount(id=null){
  const a=id?state.accounts.find(x=>x.id===id):null;
  openModal(`<h2>${a?"Modifica conto":"Nuovo conto"}</h2><form id="accountForm" class="form-grid">
  <label>Nome<input id="aName" class="input" required value="${esc(a?.name||"")}"></label>
  <label>Tipo<select id="aType" class="input"><option>Conto corrente</option><option>Carta</option><option>Contanti</option><option>Risparmi</option><option>PayPal</option><option>Altro</option></select></label>
  <label>Saldo iniziale<input id="aInitial" class="input" type="number" step=".01" value="${a?.initial??0}"></label>
  ${mwIconPicker("aIcon",a?.icon,"card")}
  <div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  if(a)$("aType").value=a.type;
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("accountForm").onsubmit=e=>{e.preventDefault();const row={id:a?.id||uid(),name:$("aName").value,type:$("aType").value,initial:Number($("aInitial").value)||0,icon:$("aIcon").value||"card"};if(a)state.accounts[state.accounts.findIndex(x=>x.id===a.id)]=row;else state.accounts.push(row);$("modal").classList.add("hidden");commit(true);toast("Conto salvato","success")};
}
function deleteAccount(id){if(state.accounts.length<=1)return;const used=state.transactions.some(t=>t.accountId===id)||state.recurring.some(r=>r.accountId===id);if(used){alert("Questo conto è associato a movimenti o ricorrenze. Spostali prima di eliminarlo.");return}if(confirm("Eliminare il conto?")){backup();state.accounts=state.accounts.filter(a=>a.id!==id);commit()}}

function openBudget(cat=null){
  openModal(`<h2>${cat?"Modifica budget":"Nuovo budget"}</h2><form id="budgetForm" class="form-grid"><label>Categoria<select id="bCat" class="input">${catList("expense").map(x=>`<option value="${esc(x[0])}" ${x[0]===cat?"selected":""}>${esc(x[1])} ${esc(x[0])}</option>`).join("")}</select></label><label>Limite mensile<input id="bAmount" class="input" type="number" min=".01" step=".01" required value="${cat?state.budgets[cat]:""}"></label><div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("budgetForm").onsubmit=e=>{e.preventDefault();const c=$("bCat").value,a=Number($("bAmount").value);if(cat&&cat!==c)delete state.budgets[cat];state.budgets[c]=a;$("modal").classList.add("hidden");commit(true);toast("Budget salvato","success")};
}
function deleteBudget(cat){if(confirm("Eliminare questo budget?")){backup();delete state.budgets[cat];commit()}}

function openGoal(id=null){
  const g=id?state.goals.find(x=>x.id===id):null;
  openModal(`<h2>${g?"Modifica obiettivo":"Nuovo obiettivo"}</h2><form id="goalForm" class="form-grid"><label>Nome obiettivo<input id="gName" class="input" required value="${esc(g?.name||"")}"></label><label>Importo obiettivo<input id="gTarget" class="input" type="number" min=".01" step=".01" required value="${g?.target||""}"></label><label>Risparmi attuali<input id="gSaved" class="input" type="number" min="0" step=".01" value="${g?.saved||0}"></label><label>Scadenza<input id="gDeadline" class="input" type="date" value="${g?.deadline||""}"></label>${mwIconPicker("gIcon",g?.icon,"target")}<div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("goalForm").onsubmit=e=>{e.preventDefault();const row={id:g?.id||uid(),name:$("gName").value,target:Number($("gTarget").value),saved:Number($("gSaved").value)||0,deadline:$("gDeadline").value,icon:$("gIcon").value||"target"};if(g)state.goals[state.goals.findIndex(x=>x.id===g.id)]=row;else state.goals.push(row);$("modal").classList.add("hidden");commit(true);toast("Obiettivo salvato","success")};
}
function deleteGoal(id){if(confirm("Eliminare l'obiettivo?")){backup();state.goals=state.goals.filter(g=>g.id!==id);commit()}}

function openRecurring(id=null){
  const r=id?state.recurring.find(x=>x.id===id):null;
  openModal(`<h2>${r?"Modifica ricorrenza":"Nuova ricorrenza"}</h2><p class="modal-sub">Puoi creare entrate o spese settimanali, mensili o annuali.</p><form id="recForm" class="form-grid">
  <label>Tipo<select id="rType" class="input"><option value="expense" ${r?.type==="expense"?"selected":""}>Spesa</option><option value="income" ${r?.type==="income"?"selected":""}>Entrata</option></select></label>
  <label>Importo<input id="rAmount" class="input" type="number" min=".01" step=".01" required value="${r?.amount||""}"></label>
  <label>Frequenza<select id="rFreq" class="input"><option value="monthly">Mensile</option><option value="weekly">Settimanale</option><option value="yearly">Annuale</option></select></label>
  <label id="rDayLabel">Giorno del mese<input id="rDay" class="input" type="number" min="1" max="31" value="${r?.day||1}"></label>
  <label>Data di inizio<input id="rStart" class="input" type="date" required value="${r?.startDate||today()}"></label>
  <label>Conto<select id="rAccount" class="input">${accountOptions(r?.accountId||"main")}</select></label>
  <label>Categoria<select id="rCategory" class="input">${categoryOptions(r?.type||"expense",r?.category||"")}</select></label>
  <label>Metodo<input id="rMethod" class="input" value="${esc(r?.method||"Bonifico")}"></label>
  <label class="wide">Descrizione<input id="rDesc" class="input" required value="${esc(r?.description||"")}"></label>
  <div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("rFreq").value=r?.frequency||"monthly";
  const update=()=>{$("rDayLabel").style.display=$("rFreq").value==="monthly"?"block":"none";};
  $("rType").onchange=()=>{$("rCategory").innerHTML=categoryOptions($("rType").value,"")};$("rFreq").onchange=update;update();
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("recForm").onsubmit=e=>{e.preventDefault();const row={...r,id:r?.id||uid(),type:$("rType").value,amount:Number($("rAmount").value),frequency:$("rFreq").value,day:Number($("rDay").value)||1,weekday:new Date($("rStart").value+"T00:00:00").getDay(),scheduleFrom:r?today():undefined,startDate:$("rStart").value,accountId:$("rAccount").value,category:$("rCategory").value,method:$("rMethod").value,description:$("rDesc").value,active:r?.active!==false};if(r)state.recurring[state.recurring.findIndex(x=>x.id===r.id)]=row;else state.recurring.push(row);$("modal").classList.add("hidden");commit(true);toast("Ricorrenza salvata","success")};
}
function deleteRecurring(id){if(confirm("Eliminare questa ricorrenza?")){backup();state.recurring=state.recurring.filter(r=>r.id!==id);commit()}}

function openCategory(key=null){
  let type="expense",old="",item=null;if(key){[type,old]=key.split("|");old=decodeURIComponent(old);item=state.categories[type].find(x=>x[0]===old)}
  openModal(`<h2>${item?"Modifica categoria":"Nuova categoria"}</h2><form id="catForm" class="form-grid"><label>Tipo<select id="cType" class="input"><option value="expense" ${type==="expense"?"selected":""}>Spesa</option><option value="income" ${type==="income"?"selected":""}>Entrata</option></select></label><label>Nome<input id="cName" class="input" required value="${esc(item?.[0]||"")}"></label>${mwIconPicker("cIcon",item?.[1],"pin")}<div class="modal-actions wide"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("catForm").onsubmit=e=>{e.preventDefault();const nt=$("cType").value,nn=$("cName").value.trim(),ni=$("cIcon").value||"pin";if(!nn)return;let target=state.categories[nt];if(item){if(nt!==type)return alert("Non puoi cambiare il tipo di una categoria esistente.");if(nn!==old&&target.some(x=>x[0]===nn))return alert("Categoria già esistente.");if(type==="expense"&&nn!==old&&Object.hasOwn(state.budgets,nn))return alert("Esiste già un budget per questa categoria.");if(type==="expense"&&nn!==old&&Object.hasOwn(state.budgets,old)){state.budgets[nn]=state.budgets[old];delete state.budgets[old]}state.recurring.forEach(r=>{if(r.type===type&&r.category===old)r.category=nn});state.categories[type]=state.categories[type].filter(x=>x[0]!==old);state.categories[nt]=state.categories[nt].filter(x=>x[0]!==nn);state.categories[nt].push([nn,ni]);state.transactions.forEach(t=>{if(t.type===type&&t.category===old)t.category=nn})}else{if(target.some(x=>x[0]===nn))return alert("Categoria già esistente.");target.push([nn,ni])}$("modal").classList.add("hidden");commit(true);toast("Categoria salvata","success")};
}
function deleteCategory(key){let [type,name]=key.split("|");name=decodeURIComponent(name);if(state.categories[type].length<=1)return alert("Deve rimanere almeno una categoria.");if(state.transactions.some(t=>t.type===type&&t.category===name)||state.recurring.some(r=>r.type===type&&r.category===name)||(type==="expense"&&Object.hasOwn(state.budgets,name)))return alert("Categoria utilizzata da movimenti, ricorrenze o budget.");if(confirm(`Eliminare la categoria "${name}"?`)){state.categories[type]=state.categories[type].filter(x=>x[0]!==name);commit(true)}}

function pinSetup(){
  if(state.settings.pinHash){
    openModal(`<h2>Gestione PIN</h2><p class="modal-sub">Puoi cambiare o rimuovere il PIN.</p><div class="pin-actions"><button class="btn primary" id="changePin">Cambia PIN</button><button class="btn danger" id="removePin">Rimuovi PIN</button></div>`);
    $("changePin").onclick=()=>pinForm();$("removePin").onclick=()=>{if(confirm("Rimuovere la protezione PIN?")){state.settings.pinHash="";save();$("modal").classList.add("hidden");renderSettings();toast("PIN rimosso")}};
  }else pinForm();
}
function pinForm(){
  openModal(`<h2>Imposta PIN</h2><p class="modal-sub">Usa un PIN da 4 a 8 cifre. Il PIN serve a bloccare l'app su questo browser.</p><form id="pinForm"><label>Nuovo PIN<input id="p1" class="input pin-input" inputmode="numeric" maxlength="8" type="password" pattern="[0-9]{4,8}" required></label><label>Conferma PIN<input id="p2" class="input pin-input" inputmode="numeric" maxlength="8" type="password" pattern="[0-9]{4,8}" required></label><div class="modal-actions"><button type="button" class="btn secondary" id="cancelModal">Annulla</button><button class="btn primary">Salva PIN</button></div></form>`);
  $("cancelModal").onclick=()=>$("modal").classList.add("hidden");
  $("pinForm").onsubmit=e=>{e.preventDefault();if($("p1").value!==$("p2").value)return alert("I PIN non coincidono.");if(!/^\d{4,8}$/.test($("p1").value))return alert("Il PIN deve contenere da 4 a 8 cifre.");state.settings.pinHash=hashPin($("p1").value);save();$("modal").classList.add("hidden");renderSettings();toast("PIN attivato","success")};
}

function exportData(){
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`myWallet-v${VERSION}-backup.json`;a.click();URL.revokeObjectURL(a.href);toast("Backup esportato","success")
}
$("importFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const raw=JSON.parse(r.result);if(!raw||!Array.isArray(raw.transactions)||!Array.isArray(raw.accounts))throw new Error("Backup non valido");const imported=normalize(raw);if(!confirm("Sostituire tutti i dati con questo backup?"))return;backup();state=imported;save();renderAll();toast("Backup importato","success")}catch(err){alert("File non valido.")}};r.readAsText(f);e.target.value=""};
$("exportBtn").onclick=exportData;
$("resetBtn").onclick=()=>{if(confirm("ATTENZIONE: cancellerai tutti i dati locali. Continuare?")&&confirm("Sei sicuro? Questa operazione non è annullabile senza un backup.")){backup();state=defaultState();save();renderAll();toast("Dati cancellati")}};
$("pinToggle").onclick=pinSetup;
$("autoLock").onchange=()=>{state.settings.autoLock=Number($("autoLock").value);save();toast("Blocco automatico aggiornato","success")};
$("themeSelect").onchange=()=>{state.settings.dark=$("themeSelect").value==="dark";save();renderSettings()};

$("unlockBtn").onclick=unlock;$("lockPin").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});
$("lockBtn").onclick=()=>{if(state.settings.pinHash)showLock();else pinForm()};

function bindActions(){
  document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>{const a=b.dataset.action;if(a==="new-expense")openTransaction(null,"expense");if(a==="new-account")openAccount();if(a==="new-budget")openBudget();if(a==="new-goal")openGoal();if(a==="new-recurring")openRecurring();if(a==="new-category")openCategory();if(a==="new-subscription")openSubscription();if(a==="new-debt")openDebt();if(a==="new-receipt")openReceipt()});
}
bindActions();

async function init(){
  // Preserve previous local data and create a backup before first migration.
  if(state.version!==VERSION){backup();} save();
  if(state.settings.pinHash)showLock();
  else {$("app").classList.remove("hidden");renderAll()}
}
function mwEaster(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1)}
function mwTheme(){document.documentElement.dataset.motion=state.settings.motion===false?"off":"on";document.body.classList.toggle("dark",!!state.settings.dark);const d=new Date(),m=d.getMonth()+1,n=d.getDate(),delta=(Date.UTC(d.getFullYear(),m-1,n)-mwEaster(d.getFullYear()))/86400000;let season="";if(state.settings.season!==false){if(m===11&&n>=28||m===12&&n<31)season="christmas";else if(m===12&&n===31||m===1&&n<=2)season="newyear";else if(m===10&&n>=24)season="halloween";else if(delta>=-7&&delta<=1)season="easter"}document.documentElement.dataset.season=season;const meta=document.querySelector("meta[name=theme-color]");if(meta)meta.content=season==="christmas"?(state.settings.dark?"#101715":"#f5f4ed"):state.settings.dark?"#101214":"#f3f5f7";document.documentElement.dataset.palette=state.settings.season!==false?"emerald":state.settings.palette||"emerald";document.querySelectorAll(".mw-season-mark").forEach(el=>el.innerHTML=({halloween:"pumpkin",easter:"egg",newyear:"spark"})[season]?mwIcon(({halloween:"pumpkin",easter:"egg",newyear:"spark"})[season]):"");if($("mwSeason")){$("mwSeason").checked=state.settings.season!==false;$("mwPalette").value=state.settings.palette||"emerald";$("mwPalette").disabled=state.settings.season!==false;$("mwSeasonStatus").textContent=season?"Tema "+({christmas:"Natale",newyear:"Capodanno",halloween:"Halloween",easter:"Pasqua"})[season]+" attivo":state.settings.season!==false?"Temi automatici abilitati · palette bloccata":"Temi automatici disattivati"}}
$("mwSeason").onchange=()=>{state.settings.season=$("mwSeason").checked;save();mwTheme()};$("mwPalette").onchange=()=>{state.settings.palette=$("mwPalette").value;save();mwTheme()};$("mwSearch").onclick=()=>{showSection("transactions");const filters=$("txSearch").closest("details");if(filters)filters.open=true;$("txSearch").focus()};mwTheme();window.addEventListener("pageshow",mwTheme);document.addEventListener("visibilitychange",()=>{if(!document.hidden)mwTheme()});setInterval(mwTheme,60000);
$("mwMotion").onchange=()=>{state.settings.motion=$("mwMotion").checked;save();mwTheme()};
$("mwQuick").onclick=()=>{if(isLocked())return;openModal('<h2>Nuova operazione</h2><p class="modal-sub">Cosa vuoi aggiungere?</p><div class="pwa-add-menu"><button class="btn danger full" id="mwAddExpense">Spesa</button><button class="btn income-btn full" id="mwAddIncome">Entrata</button><button class="btn primary full" id="mwAddRecurring">Ricorrente</button></div>');$("mwAddExpense").onclick=()=>openTransaction(null,"expense");$("mwAddIncome").onclick=()=>openTransaction(null,"income");$("mwAddRecurring").onclick=()=>openRecurring()};
document.querySelectorAll("[data-settings-tab]").forEach(b=>b.onclick=()=>{mwSettingsTab=b.dataset.settingsTab;renderSettings();$("mwScroll").scrollTop=0});
for(const [id,key] of [["mwShowCharts","showCharts"],["mwShowRecent","showRecent"],["mwShowForecast","showForecast"]])$(id).onchange=()=>{state.settings[key]=$(id).checked;save();renderSettings()};
$("mwProfileEdit").onclick=()=>{const n=prompt("Nome del profilo",state.settings.profileName||"");if(n!==null){state.settings.profileName=n.trim().slice(0,50);save();renderSettings();renderDashboard()}};
$("mwClearFilters").onclick=()=>{for(const id of ["txSearch","txFrom","txTo"])$(id).value="";for(const id of ["txType","txAccount","txCategory"])$(id).value="all";renderTransactions()};
$("mwBackupHistory").onclick=()=>{let arr=[];try{arr=JSON.parse(localStorage.getItem(BACKUP_KEY)||"[]")}catch{}openModal("<h2>Backup precedenti</h2>"+(arr.length?arr.map((b,i)=>'<div class="mw-backup-row"><span>'+esc(new Date(b.at).toLocaleString("it-IT"))+'</span><button class="btn secondary" data-restore="'+i+'">Ripristina</button></div>').join(""):"<p>Nessun backup disponibile.</p>"));$("modalContent").querySelectorAll("[data-restore]").forEach(b=>b.onclick=()=>{if(!confirm("Ripristinare il backup selezionato?"))return;const selected=arr[Number(b.dataset.restore)];if(!selected?.data)return;backup();state=normalize(JSON.parse(JSON.stringify(selected.data)));save();$("modal").classList.add("hidden");if(state.settings.pinHash)showLock();else renderAll()})};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("modal").classList.add("hidden")});
const mwSplashStart=Date.now();const mwReduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===true;let mwSplashClosed=false;function mwFinishSplash(){if(mwSplashClosed)return;mwSplashClosed=true;const splash=$("mwSplash");splash.classList.add("mw-splash-done");setTimeout(()=>splash.hidden=true,mwReduced?0:650)}const mwWatchdog=setTimeout(mwFinishSplash,6500);init().then(()=>{clearTimeout(mwWatchdog);setTimeout(mwFinishSplash,Math.max(0,(mwReduced?150:4000)-(Date.now()-mwSplashStart)))}).catch(error=>{clearTimeout(mwWatchdog);console.error(error);mwFinishSplash();$("mwStartupError").hidden=false});

/* Explicit update check: bypass HTTP and app-shell caches; never clear localStorage. */
async function mwCheckForUpdate(){const button=$("mwCheckUpdate"),status=$("mwUpdateStatus");button.disabled=true;button.textContent="Verifica in corso…";status.textContent="Controllo della versione online…";try{const url=new URL("./version.json",location.href);url.searchParams.set("_",Date.now());const res=await fetch(url,{cache:"no-store",signal:typeof AbortSignal!=="undefined"&&typeof AbortSignal.timeout==="function"?AbortSignal.timeout(15000):undefined});if(!res.ok)throw Error("Versione non disponibile");const info=await res.json();if(typeof info.version!=="string"||!/^\d+\.\d+\.\d+(?:-beta\.\d+)?$/.test(info.version))throw Error("Versione non valida");const newer=info.version!==VERSION;status.textContent=newer?"Disponibile "+info.version+". Preparazione aggiornamento…":"Versione già aggiornata. Ricarico l’app…";if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.update();const worker=reg.installing||reg.waiting;if(worker&&worker.state!=="activated"){await new Promise((resolve,reject)=>{let timer;const done=(error)=>{clearTimeout(timer);worker.removeEventListener("statechange",change);error?reject(error):resolve()};const change=()=>{if(worker.state==="activated")done();else if(worker.state==="redundant")done(Error("Installazione non riuscita"));else if(worker.state==="installed")worker.postMessage({type:"SKIP_WAITING"})};timer=setTimeout(()=>done(Error("Aggiornamento non completato")),20000);worker.addEventListener("statechange",change);change()})}}}const target=new URL("./",location.href);target.searchParams.set("refresh",Date.now());location.replace(target.href)}catch(e){console.warn(e);status.textContent="Verifica non completata. Controlla la connessione e riprova.";button.disabled=false;button.textContent="Verifica aggiornamento"}}
$("mwCheckUpdate").addEventListener("click",mwCheckForUpdate);

$("mwHomeAdd").onclick=()=>$("mwQuick").click();document.addEventListener("visibilitychange",()=>{if(!document.hidden)mwUpdateGreeting()});setInterval(()=>{if(!document.hidden)mwUpdateGreeting()},60000);
