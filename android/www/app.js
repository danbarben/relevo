/* iconos de los ajustes APK (dic. 2026): definidos arriba para que existan en el primer pintado */
var IC_BOOK='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><circle cx="12" cy="10" r="2.5"/><path d="M8 16.5c.8-1.6 2.3-2.5 4-2.5s3.2.9 4 2.5"/><path d="M4 7h-1M4 12h-1M4 17h-1"/></svg>';
var IC_BELL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
var RELEVO_MARK='<svg viewBox="0 0 1024 1024" aria-hidden="true"><path d="M410.6 702.7A216 216 0 0 1 362.0 356.6" fill="none" stroke="#fff" stroke-width="120" stroke-linecap="round"/><path d="M270.1 273.0L451.2 270.5L442.3 451.4Z" fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round"/><path d="M613.4 321.3A216 216 0 0 1 662.0 667.4" fill="none" stroke="#fff" stroke-width="120" stroke-linecap="round"/><path d="M753.9 751.0L572.8 753.5L581.7 572.6Z" fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round"/></svg>';
(function(){
"use strict";
var YEAR=2027,LKEY="vac27-local-v2";
var OFFICIAL={
  hol:["2027-01-01","2027-01-06","2027-03-26","2027-03-29","2027-05-01","2027-06-24","2027-09-11","2027-10-12","2027-11-01","2027-12-06","2027-12-08","2027-12-25"],
  events:[{s:"2027-01-01",e:"2027-01-07",t:"vac",l:"Navidad"},{s:"2027-03-20",e:"2027-03-29",t:"vac",l:"Semana Santa"},{s:"2027-06-22",e:"2027-09-07",t:"vac",l:"Verano"},{s:"2027-12-22",e:"2027-12-31",t:"vac",l:"Navidad"}]
};
var TREE_ANIM=true,TREE_NEW={},MROLE={},RETRY_ON=false,CAL_BUSY=false;
var IC={
  menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  grid:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  today:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="2"/></svg>',
  tap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-1.5a1.5 1.5 0 013 0V11m0-1a1.5 1.5 0 013 0v4.5A5.5 5.5 0 0112.5 20h-1a5 5 0 01-4-2l-2.6-3.6a1.5 1.5 0 012.3-1.9L9 14"/></svg>',
  chev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  pen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  upload:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3"/></svg>',
  calendario:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  escuelas:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 5c-.9-1.3.1-2.6 1.6-2.3"/><path d="M9.3 12.2h.01M14.7 12.2h.01"/><path d="M9.6 15.6a3.4 3.4 0 004.8 0"/></svg>',
  plan:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13A8.5 8.5 0 1111 3.5"/><path d="M14 2.8A8.5 8.5 0 0121.2 10H14z"/></svg>',
  cuidadores:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11.2L9.2 8.5a1.9 1.9 0 012.8-2.6 1.9 1.9 0 012.8 2.6z"/><path d="M2.5 14.5H5l4.2-1.3a2 2 0 011.6.2l2.2 1.3a1.3 1.3 0 01-1.3 2.3H9.5"/><path d="M12.5 16.8l5.6-2.6a1.6 1.6 0 011.6 2.7L13.8 20a3 3 0 01-2.4.2L5 18.2H2.5"/></svg>',
  ajustes:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
  x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  wa:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4-1.1z"/></svg>',
  plus:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
var TABS=["calendario","escuelas","plan","cuidadores","ajustes"];

/* ---------- idioma ---------- */
var LANG=(function(){var s=null;try{s=localStorage.getItem("relevo-lang")}catch(e){}if(s&&I18N[s])return s;var n=(navigator.language||"es").toLowerCase();return n.indexOf("ca")===0?"ca":n.indexOf("es")===0?"es":n.indexOf("en")===0?"en":"es"})();
function L(){return I18N[LANG]}
function t(k,v){var s=L()[k];if(s==null)s=I18N.es[k];if(s==null)return k;if(v)s=s.replace(/\{(\w+)\}/g,function(_,x){return v[x]!=null?v[x]:""});return s}
function applyI18n(){
  document.documentElement.lang=LANG;
  [].forEach.call(document.querySelectorAll("[data-i18n]"),function(el){el.textContent=t(el.dataset.i18n)});
  [].forEach.call(document.querySelectorAll("[data-i18n-ph]"),function(el){el.placeholder=t(el.dataset.i18nPh)});
  $("navWrap").setAttribute("aria-label",t("nav.label"));$("modeBar").setAttribute("aria-label",t("mode.label"));
  $("sLang").value=LANG;
}

function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function p2(n){return (n<10?"0":"")+n}
function addDays(s,n){var d=new Date(s+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function wd(s){return (new Date(s+"T00:00:00Z").getUTCDay()+6)%7}
function MN(i){return L().months[i]}
function fmt(s){var d=new Date(s+"T00:00:00Z");return L().days[wd(s)]+" "+d.getUTCDate()+" "+L().monthsShort[d.getUTCMonth()]}
function fmtLong(s){var d=new Date(s+"T00:00:00Z");return t("dateLong",{wd:L().daysLong[wd(s)],d:d.getUTCDate(),m:MN(d.getUTCMonth())})}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function fmtR(a,b){return a===b?fmt(a):fmt(a)+" – "+fmt(b)}
function clone(x){return JSON.parse(JSON.stringify(x))}
function uid(){return "i"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function isDate(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(new Date(s+"T00:00:00Z"))&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s}
function keys(o){return Object.keys(o)}
function money(n){return Math.round(n).toLocaleString(LANG==="en"?"en-GB":LANG==="ca"?"ca-ES":"es-ES")+" €"}
function vib(ms){try{if(navigator.vibrate)navigator.vibrate(ms||8)}catch(e){}}
function initials(n){var w=String(n||"").trim().split(/[\s\-]+/).filter(function(x){return /\p{L}|\p{N}/u.test(x)});if(!w.length){var a=Array.from(String(n||"").trim());return a.length?a[0]:"?"}function f(x){var m=x.match(/[\p{L}\p{N}]/u);return m?m[0]:""}return (f(w[0])+(w[1]?f(w[1]):"")).toUpperCase()}
var TODAY=(function(){var n=new Date();return n.getFullYear()+"-"+p2(n.getMonth()+1)+"-"+p2(n.getDate())})();
var D=[];(function(){var _s=YEAR+"-01-01";while(_s.slice(0,4)===String(YEAR)){D.push({s:_s,w:wd(_s)});_s=addDays(_s,1)}})();

/* ---------- estado ---------- */
var CONF=window.APP_CONFIG||{},sb=null,FAM=null,USER=null,MEID="local",canWrite=true,remote=false;
var CFG={ccaa:"",municipio:"",hol:[],loc:[]};
var SCH={},PPL={},CON={},REQ={},MY={},MV={},ME={};
var HS={},CL={},NS=0,OID=null,OV={},OE={},RQD={};
var VIEW="month",CM=0,TAB="calendario",MODE="mv",STR="cover",IMP={},DRAFT={},LASTV=[],LASTE=[],tmMsg=0,POP={},SHEET=null,AUTO=false,GATE=null,ANIM="",ENTER=false,LASTFOCUS=null;

function msg(text,action){
  var el=$("msg");el.innerHTML="";var sp=document.createElement("span");sp.textContent=text;el.appendChild(sp);
  if(action){var b=document.createElement("button");b.textContent=action.label;b.onclick=function(){el.innerHTML="";action.fn()};el.appendChild(b)}
  /* el aviso no se va mientras se está usando */
  var wait=action?10000:4500,go=function(){clearTimeout(tmMsg);tmMsg=setTimeout(function(){el.innerHTML=""},wait)},hold=function(){clearTimeout(tmMsg)};
  el.onpointerenter=el.onfocusin=hold;el.onpointerleave=el.onfocusout=go;go();
}
/* eliminar la cuenta: Dialog del sistema, modal (foco dentro, Tab no sale, Escape y el fondo cierran, el foco vuelve al botón) */
var DELACC=null;
function openDelAcc(){
  if(DELACC)return;
  var close=window.rlIcon?rlIcon("close",20):"×";
  var root=document.createElement("div");root.className="rl-dialog-root";root.id="delAccDlg";
  root.innerHTML='<div class="rl-backdrop" data-act="delAccNo"></div>'+
    '<div class="rl-dialog rl-dialog--xs" role="alertdialog" aria-modal="true" aria-labelledby="delAccT" aria-describedby="delAccP" tabindex="-1">'+
    '<header class="rl-dialog__head"><h2 id="delAccT">'+esc(t(remote?"acc.delT":"acc.delLocalT"))+'</h2>'+
    '<button type="button" class="rl-iconbtn rl-iconbtn--medium rl-iconbtn--standard rl-c-default" data-act="delAccNo" aria-label="'+esc(t("exc.no"))+'">'+close+'</button></header>'+
    '<div class="rl-dialog__body"><p id="delAccP" style="margin:0">'+esc(t(remote?"acc.delP":"acc.delLocalP"))+'</p>'+
    '<p id="delAccErr" class="rl-dialog__err" role="alert" hidden>'+esc(t("acc.delErr"))+'</p></div>'+
    '<footer class="rl-dialog__actions"><button type="button" class="rl-btn rl-btn--outlined rl-btn--medium rl-c-inherit" data-act="delAccNo"><span>'+esc(t("exc.no"))+'</span></button>'+
    '<button type="button" class="rl-btn rl-btn--contained rl-btn--medium rl-c-error" data-act="delAccOk"><span>'+esc(t(remote?"acc.delOk":"acc.delLocalOk"))+'</span></button></footer></div>';
  var behind=[].filter.call(document.body.children,function(x){return x.tagName!=="SCRIPT"&&!x.inert});
  behind.forEach(function(x){x.inert=true});
  document.body.appendChild(root);document.documentElement.classList.add("dlg-open");
  DELACC={root:root,behind:behind,back:$("delAccBtn")};
  root.addEventListener("keydown",function(k){
    if(k.key==="Escape"){k.preventDefault();closeDelAcc();return}
    if(k.key!=="Tab")return;
    var f=[].filter.call(root.querySelectorAll("button:not([disabled])"),function(b){return b.offsetParent!==null});if(!f.length)return;
    var a=f[0],z=f[f.length-1];
    if(k.shiftKey&&document.activeElement===a){k.preventDefault();z.focus()}else if(!k.shiftKey&&document.activeElement===z){k.preventDefault();a.focus()}
  });
  root.querySelector('.rl-dialog__actions [data-act="delAccNo"]').focus();
}
function closeDelAcc(){
  if(!DELACC)return;var o=DELACC;DELACC=null;
  o.behind.forEach(function(x){x.inert=false});syncModal();
  o.root.remove();document.documentElement.classList.remove("dlg-open");
  if(o.back&&document.contains(o.back))o.back.focus();
}
function delAccFail(ok){
  ok.disabled=false;ok.querySelector("span").textContent=t("acc.delOk");
  var er=$("delAccErr");if(er)er.hidden=false;
}
/* con la ficha del día o la introducción abiertas, el resto de la página queda inerte */
function syncModal(){var o=document.getElementById("onb"),s=document.getElementById("sheet"),f=document.getElementById("fsheet"),open=!o.hidden||!s.hidden||!!(f&&!f.hidden);[document.querySelector("main"),document.getElementById("dock"),document.getElementById("navWrap")].forEach(function(x){if(x)x.inert=open})}
["onb","sheet"].forEach(function(id){new MutationObserver(syncModal).observe(document.getElementById(id),{attributes:true,attributeFilter:["hidden"]})});
function undo(fn){return{label:t("msg.undo"),fn:fn}}
function lget(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lset(k,v){try{localStorage.setItem(k,v)}catch(e){}}

/* ---------- persistencia ---------- */
var W={},WT=0,PEND={};
function put(path,data){
  PEND[path]=1;
  if(!remote){localSave();delete PEND[path];return}
  W[path]=data;cacheSave();
  if(!WT)WT=setTimeout(flush,350);
}
async function flush(){
  WT=0;var ks=keys(W);
  for(var i=0;i<ks.length;i++){
    var k=ks[i],d=W[k];delete W[k];
    var r=await sb.from("docs").upsert({family_id:FAM,path:k,data:d,updated_at:new Date().toISOString()});
    if(r.error){W[k]=W[k]||d;msg(navigator.onLine===false?t("msg.offlineSave"):t("msg.saveErr"));if(!WT)WT=setTimeout(flush,8000);continue}
    if(!W[k])delete PEND[k];
  }
}
window.addEventListener("online",function(){if(remote&&keys(W).length&&!WT)flush()});
async function delDoc(path){
  if(!remote){localSave();return}
  var r=await sb.from("docs").delete().eq("family_id",FAM).eq("path",path);
  if(r.error)msg(t("msg.delErr"));
}
function localLoad(){var j=lget(LKEY);if(!j)return false;try{var o=JSON.parse(j);loadAll(o);loadMine(Object.assign({},o.MY,{mv:o.MV,me:o.ME}));return true}catch(e){return false}}
function cacheLoad(){var j=lget("vac27-cache-"+FAM);if(!j)return;try{var o=JSON.parse(j);loadAll(o);PPL=o.PPL||{};if(o.MINE)loadMine(o.MINE)}catch(e){}}
function normCfg(d){d=d||{};return{ccaa:d.ccaa||"",municipio:d.municipio||"",hol:(d.hol||[]).filter(isDate),loc:(d.loc||[]).filter(isDate),prio:(d.prio||[]).map(String),sides:(d.sides&&typeof d.sides==="object")?d.sides:{}}}
loadMine({});
function saveCfg(){put("family/config",{ccaa:CFG.ccaa,municipio:CFG.municipio,hol:CFG.hol,loc:CFG.loc,prio:CFG.prio||[],sides:CFG.sides||{}})}
function saveCon(id){put("contacts/"+id,CON[id])}
function saveReq(id){put("requests/"+id,REQ[id])}

/* ---------- cálculo ---------- */
function other(){return OID?PPL[OID]:null}
function nameOf(u){if(u===MEID)return myName();var p=PPL[u];return p&&p.name?p.name:t("partner")}
function otherName(){var o=other();return o&&o.name?o.name:t("yourPartner")}
function myName(){return MY.name||(USER&&USER.email?cap(USER.email.split("@")[0]):"")||t("you")}
function workday(s){return wd(s)<5&&!HS[s]}
function cfrac(s){return NS&&CL[s]?(CL[s]>=NS?1:.5):0}
/* fines de semana: se pueden marcar como vacaciones/excedencia (no gastan días del cupo); festivos oficiales no */
function canOff(s){return wd(s)>=5?HS[s]!==1:workday(s)}
function offMine(s){return !!(MV[s]||ME[s])}
function offOther(s){return !!(OV[s]||OE[s])}
function kidLabel(){var k=kids();return k.length?k.join(t("and")):t("kids")}
function closedSchools(s){return keys(SCH).map(function(id){var sc=SCH[id],ev=sc.events.filter(function(e){return e.s<=s&&s<=e.e})[0];return ev?{sc:sc,ev:ev}:null}).filter(Boolean)}

function suggestDays(budget,wfn,allow,isOff){
  var N=D.length,off=[],i,j,g,k;
  for(i=0;i<N;i++)off.push(D[i].w>=5||!!HS[D[i].s]||!!isOff(D[i].s));
  var groups=[];i=0;while(i<N){if(off[i]){i++;continue}var a=i;while(i<N&&!off[i])i++;groups.push([a,i-1])}
  var opts=groups.map(function(gr){
    var a=gr[0],b=gr[1],Lf=0,R=0;for(k=a-1;k>=0&&off[k];k--)Lf++;for(k=b+1;k<N&&off[k];k++)R++;
    var o=[{c:0,sc:0,x:-1,y:-1}];
    for(var x=a;x<=b;x++){var v=0;for(var y=x;y<=b;y++){if(!allow(D[y].s))break;v+=wfn(D[y].s);var br=(x===a?Lf:0)+(y===b?R:0);o.push({c:y-x+1,sc:v*(1+.08*br),x:x,y:y})}}
    return o;
  });
  var B=Math.max(0,Math.min(budget,N)),prev=[],choice=[];for(j=0;j<=B;j++)prev.push(0);
  for(g=0;g<opts.length;g++){var cur=[],ch=[];for(j=0;j<=B;j++){var best=-1,bi=0;for(var oi=0;oi<opts[g].length;oi++){var op=opts[g][oi];if(op.c>j)continue;var val=prev[j-op.c]+op.sc;if(val>best+1e-9){best=val;bi=oi}}cur.push(best);ch.push(bi)}choice.push(ch);prev=cur}
  var res=[];j=B;for(g=opts.length-1;g>=0;g--){var o2=opts[g][choice[g][j]];for(var q=o2.x;q>=0&&q<=o2.y;q++)res.push(D[q].s);j-=o2.c}
  return res.sort();
}
function computeVac(){
  var rem=MY.total-mvY().length;if(rem<=0)return[];
  var wfn=function(s){var cf=cfrac(s),b=cf===1?1:cf>0?.6:.2;if(offOther(s))b*=STR==="together"?1.5:.45;return b};
  return suggestDays(rem,wfn,function(s){return workday(s)&&!offMine(s)},offMine);
}
function runsWith(extra,mark){
  var out=[],cur=null,s=(YEAR+"-01-01");
  while(s<="2028-01-02"){var inY=s<"2028",o=wd(s)>=5||(inY&&(HS[s]||extra(s)));
    if(o){if(!cur)cur={a:s,n:0,m:0};cur.b=s;cur.n++;if(inY&&mark(s))cur.m++}
    else if(cur){out.push(cur);cur=null}
    s=addDays(s,1)}
  if(cur)out.push(cur);return out.filter(function(r){return r.m});
}
function blocks(days,base){var set={};days.forEach(function(s){set[s]=1});return runsWith(function(s){return (base?base(s):false)||set[s]},function(s){return set[s]})}
function popDays(list){list.forEach(function(s,i){POP[s]=1+(i%31)})}


/* ---------- lector de fechas en texto (castellano y catalán) ---------- */
var MONTHS={enero:0,gener:0,febrero:1,febrer:1,marzo:2,"març":2,marc:2,abril:3,mayo:4,maig:4,junio:5,juny:5,julio:6,juliol:6,agosto:7,agost:7,septiembre:8,setiembre:8,setembre:8,octubre:9,noviembre:10,novembre:10,diciembre:11,desembre:11,
  ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,sept:8,set:8,oct:9,nov:10,dic:11,des:11};
var MRX="(enero|gener|febrero|febrer|marzo|març|marc|abril|mayo|maig|junio|juny|julio|juliol|agosto|agost|septiembre|setiembre|setembre|octubre|noviembre|novembre|diciembre|desembre|ene|feb|mar|abr|may|jun|jul|ago|sept|sep|set|oct|nov|dic|des)\\.?";
var DE="\\s*(?:de\\s+|d['’]\\s*|del\\s+)?";
function mkDate(d,m,y,clamp){if(y&&y<100)y+=2000;if(y&&y!==YEAR){if(clamp==="start"&&y<YEAR)return YEAR+"-01-01";if(clamp==="end"&&y>YEAR)return YEAR+"-12-31";return null}var s=YEAR+"-"+p2(m+1)+"-"+p2(d);return isDate(s)?s:null}
function typeOf(seg){var x=seg.toLowerCase();if(/libre|lliure|disposici|free day/.test(x))return"libre";if(/festiu|festivo|festa|fiesta|puente|pont|holiday/.test(x))return"fest";return"vac"}
function labelOf(seg){var x=" "+seg.toLowerCase()+" ";var Lb=[[/navidad|nadal|christmas/,"Navidad"],[/semana santa|setmana santa|pascua|easter/,"Semana Santa"],[/[\s'’]verano[\s,.:]|[\s'’]estiu[\s,.:]|summer/,"Verano"],[/libre|lliure/,"Libre elección"],[/puente|[\s'’]pont[\s,.:]/,"Puente"],[/festiu|festivo/,"Festivo"]];for(var i=0;i<Lb.length;i++)if(Lb[i][0].test(x))return Lb[i][1];return""}
function parseCalendar(text){
  var out=[],segs=String(text||"").split(/[\n;.•]+/);
  segs.forEach(function(seg){
    if(!seg.trim())return;
    var x=" "+seg.toLowerCase().replace(/\s+/g," ")+" ",used=[],typ=typeOf(seg),lab=labelOf(seg);
    function inUsed(i){return used.some(function(u){return i>=u[0]&&i<u[1]})}
    function add(a,b,idx,len){used.push([idx,idx+len]);if(!a||!b)return;if(a>b){/* cruza el año (23 dic → 7 ene): dos tramos dentro del año del calendario */out.push({s:a,e:YEAR+"-12-31",t:typ,l:lab,on:true});out.push({s:YEAR+"-01-01",e:b,t:typ,l:lab,on:true});return}out.push({s:a,e:b,t:typ,l:lab,on:true})}
    var m,re;
    re=new RegExp("(\\d{1,2})"+DE+MRX+"(?:\\s+(?:de\\s+)?(\\d{4}))?\\s*(?:al|a|hasta el|hasta|fins al|fins|to|-|–)\\s*(?:el\\s+)?(\\d{1,2})"+DE+MRX+"(?:\\s+(?:de\\s+)?(\\d{4}))?","g");
    while((m=re.exec(x)))add(mkDate(+m[1],MONTHS[m[2]],m[3]&&+m[3],"start"),mkDate(+m[4],MONTHS[m[5]],m[6]&&+m[6],"end"),m.index,m[0].length);
    re=new RegExp("(\\d{1,2})\\s*(?:al|a|hasta el|hasta|fins al|fins|to|-|–)\\s*(?:el\\s+)?(\\d{1,2})"+DE+MRX+"(?:\\s+(?:de\\s+)?(\\d{4}))?","g");
    while((m=re.exec(x))){if(inUsed(m.index))continue;var mo=MONTHS[m[3]],y=m[4]&&+m[4];add(mkDate(+m[1],mo,y),mkDate(+m[2],mo,y),m.index,m[0].length)}
    re=/(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?\s*(?:al|a|to|hasta|-|–)\s*(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/g;
    while((m=re.exec(x))){if(inUsed(m.index))continue;add(mkDate(+m[1],+m[2]-1,m[3]&&+m[3]),mkDate(+m[4],+m[5]-1,m[6]&&+m[6]),m.index,m[0].length)}
    re=new RegExp("((?:\\d{1,2}\\s*(?:,|y|i|e|and)\\s*)*\\d{1,2})"+DE+MRX+"(?:\\s+(?:de\\s+)?(\\d{4}))?","g");
    while((m=re.exec(x))){if(inUsed(m.index))continue;var mo2=MONTHS[m[2]],y2=m[3]&&+m[3];m[1].split(/\s*(?:,|y|i|e|and)\s*/).forEach(function(n){var s=mkDate(+n,mo2,y2);if(s)out.push({s:s,e:s,t:typ,l:lab,on:true})});used.push([m.index,m.index+m[0].length])}
    re=/(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?/g;
    while((m=re.exec(x))){if(inUsed(m.index))continue;var s3=mkDate(+m[1],+m[2]-1,m[3]&&+m[3]);if(s3)out.push({s:s3,e:s3,t:typ,l:lab,on:true})}
  });
  var seen={};return out.filter(function(e){var k=e.s+e.e+e.t;if(seen[k])return false;seen[k]=1;return true}).sort(function(a,b){return a.s<b.s?-1:1});
}

/* ---------- cuidadores ---------- */
function conList(){return keys(CON).sort(function(a,b){return CON[a].pr-CON[b].pr||CON[a].name.localeCompare(CON[b].name)})}
function waNumber(p){var d=String(p||"").replace(/[^\d+]/g,"");if(d.indexOf("+")===0)d=d.slice(1);else if(d.indexOf("00")===0)d=d.slice(2);else if(/^[6789]\d{8}$/.test(d))d="34"+d;return d}
function reqWhen(r){var x=r.s===r.e?fmtLong(r.s):t("rangeLong",{a:fmtLong(r.s),b:fmtLong(r.e)});if(r.t1)x+=r.t2?t("timeRange",{a:r.t1,b:r.t2}):t("timeFrom",{a:r.t1});return x}
function pendingAsk(r){for(var i=r.asks.length-1;i>=0;i--)if(r.asks[i].r==="pending")return r.asks[i];return null}
function openReqs(){return keys(REQ).filter(function(id){return REQ[id].status==="open"})}
function openWA(url){var C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()){location.href=url;return}var w=null;try{w=window.open(url,"_blank")}catch(e){}if(!w)location.href=url}

/* ---------- vistas ---------- */
function toggleDD(force){var open=force!=null?force:$("dd").hidden;if(open)drawDropdown();$("dd").hidden=!open;$("avs").setAttribute("aria-expanded",String(open))}
var MODES=[["mv","var(--mv)",""],["me","var(--me)","ex"],["loc","var(--hol)",""]];
function placeInd(){
  var bar=$("modeBar"),ind=bar.querySelector(".ind"),b=bar.querySelector('button[aria-pressed="true"]');
  bar.dataset.mode=MODE;
  if(!ind||!b||!b.offsetWidth)return;
  ind.style.width=b.offsetWidth+"px";ind.style.transform="translateX("+(b.offsetLeft+b.parentNode.offsetLeft)+"px)";
}
window.addEventListener("resize",placeInd);
function drawMHead(){
  var sh='<h2 class="sr">'+(VIEW==="month"?MN(CM)+' '+YEAR:String(YEAR))+'</h2>';
  if(VIEW==="month")$("mhead").innerHTML=sh+calMenuHtml()+'<button class="ib" data-step="-1" aria-label="'+esc(t("cal.prev"))+'"'+(CM===0&&YEAR<=YMIN?' disabled':'')+'>'+IC.left+'</button>'+
    '<div class="mtitle" aria-hidden="true"><span>'+MN(CM)+'</span> <small>'+YEAR+'</small></div>'+
    '<button class="ib" data-step="1" aria-label="'+esc(t("cal.next"))+'"'+(CM===11&&YEAR>=YMAX?' disabled':'')+'>'+IC.right+'</button>';
  else $("mhead").innerHTML=sh+calMenuHtml()+'<button class="ib" data-ystep="-1" aria-label="'+esc(t("cal.prevYear",{y:YEAR-1}))+'"'+(YEAR<=YMIN?' disabled':'')+'>'+IC.left+'</button><div class="mtitle" aria-hidden="true"><span>'+YEAR+'</span></div><button class="ib" data-ystep="1" aria-label="'+esc(t("cal.nextYear",{y:YEAR+1}))+'"'+(YEAR>=YMAX?' disabled':'')+'>'+IC.right+'</button>';
}
/* leyenda: muestras de celda en dos filas: personas y calendario */
var CHK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3L9.5 3.8"/></svg>';
/* calendario 2027: la celda queda vacía; cada estado es una línea de color bajo el número,
   sin texto (la leyenda las nombra). Dos padres libres = dos líneas apiladas.
   Días seguidos de la misma semana se unen en una sola línea (.l / .r). */
function dayLines(s,k){
  var out=[];
  if(MV[s])out.push("me");else if(ME[s])out.push("me ex");
  if(OV[s])out.push("pa");else if(OE[s])out.push("pa ex");
  if(HS[s])out.push("hol");
  if(k.cf===1)out.push("ns");else if(k.cf>0)out.push("ns part");
  if(carerOf(k)||(k.rq&&k.rq.ok))out.push("cov");else if(/ need\b/.test(k.c))out.push("unc");
  return out;
}
var SLOTS=["me","pa","hol","ns","unc","cov"];
function drawMonths(){
  var h="",yr=VIEW==="year";
  $("months").className="months "+(yr?"yview":"mview");
  for(var m=yr?0:CM;m<(yr?12:CM+1);m++){
    var n=new Date(Date.UTC(YEAR,m+1,0)).getUTCDate(),first=wd(YEAR+"-"+p2(m+1)+"-01");
    var cells="",nNeed=0,nSch=0,K=[],LN=[],ROW={};
    for(var d0=1;d0<=n;d0++){var s0=YEAR+"-"+p2(m+1)+"-"+p2(d0);K[d0]=cellClass(s0);LN[d0]=dayLines(s0,K[d0])}
    var heads='<div class="mhd" aria-hidden="true">'+L().dayLetters.map(function(x){return '<span class="dw">'+x+'</span>'}).join("")+'</div>';
    for(var i=0;i<first;i++)cells+='<span class="dc x"></span>';
    for(var d=1;d<=n;d++){
      var s=YEAR+"-"+p2(m+1)+"-"+p2(d),k=K[d],w=wd(s);
      if(/ need\b/.test(k.c))nNeed++;if(k.cf)nSch++;
      /* huecos fijos por semana: cada estado ocupa la misma altura toda la fila, así las líneas se unen */
      if(w===0||d===1){ROW={};for(var e=d;e<=n&&(e===d||wd(YEAR+"-"+p2(m+1)+"-"+p2(e))>0);e++)LN[e].forEach(function(x){ROW[x.split(" ")[0]]=1})}
      var lines=SLOTS.filter(function(k0){return ROW[k0]}).map(function(k0){
        var x=LN[d].filter(function(y){return y.split(" ")[0]===k0})[0];
        if(!x)return '<i class="ln sp"></i>';
        var l=w>0&&d>1&&LN[d-1].indexOf(x)>-1,r=w<6&&d<n&&LN[d+1].indexOf(x)>-1;
        return '<i class="ln '+x+(l?' l':'')+(r?' r':'')+'"></i>'}).join("").replace(/(<i class="ln sp"><\/i>)+$/,"");
      var cls="dc"+(w>=5?" wk":"")+(s===TODAY?" today":"")+(POP[s]?" pop":"")+(!yr&&SEL[s]?" sel":""),
          sty=POP[s]?' style="--i:'+(POP[s]-1)+'"':'',
          inner='<span class="dc-n">'+d+'</span><span class="dc-ls" aria-hidden="true">'+lines+'</span>';
      cells+=(!yr&&HS[s]!==1)?'<button class="'+cls+'"'+sty+' data-d="'+s+'" aria-pressed="'+!!SEL[s]+'" aria-label="'+esc(cellLabel(s,k))+'">'+inner+'</button>':'<span class="'+cls+'"'+sty+(yr?'':' data-d="'+s+'" aria-label="'+esc(cellLabel(s,k))+'" role="button" tabindex="0"')+'>'+inner+'</span>';
    }
    if(yr){var sum=nNeed?t("cal.yNeed",{n:nNeed}):""; /* sin «Todo cubierto»: solo se avisa de lo que falta */
      h+='<div class="m" role="button" tabindex="0" data-month="'+m+'" aria-label="'+esc(t("cal.open",{m:MN(m)})+(sum?". "+sum:""))+'"><div class="yh"><h2>'+MN(m)+'</h2><p class="ysum'+(nNeed?' bad':nSch?' ok':'')+'" aria-hidden="true">'+esc(sum||" ")+'</p></div>'+heads+'<div class="g g27" aria-hidden="true">'+cells+'</div></div>'}
    else h+='<div class="m'+(ANIM?' '+ANIM:'')+'" id="mcard">'+heads+'<div class="g g27'+(canWrite&&isParent()?' paint':'')+'" id="grid">'+cells+'</div>'+legend()+'</div>';
  }
  $("months").innerHTML=h+(yr?'<div class="m" style="grid-column:1/-1;cursor:default">'+legend()+'</div>':'');
  POP={};ANIM="";
}
function goMonth(dir){var n=CM+dir;if(n<0||n>11){var ny=YEAR+(n<0?-1:1);if(ny<YMIN||ny>YMAX)return false;YEAR=ny;lset("relevo-year",String(ny));buildD();n=n<0?11:0}CM=n;ANIM=dir>0?"in-next":"in-prev";vib(6);drawAll();return true}

/* ficha del día */
function openSheet(s){
  LASTFOCUS=document.activeElement;SHEET=s;vib(12);renderSheet();$("sheetBg").hidden=false;$("sheet").hidden=false;
  var b=$("sheet").querySelector(".acts button,.btn");if(b)b.focus();
}
function closeSheet(){if(!SHEET)return;SHEET=null;$("sheetBg").hidden=true;$("sheet").hidden=true;syncModal();var back=LASTFOCUS&&LASTFOCUS!==document.body&&document.contains(LASTFOCUS)&&LASTFOCUS.getClientRects().length?LASTFOCUS:document.querySelector("#modeBar button,.dc.sel,button.dc[data-d]");if(back)back.focus()}

/* plan */
function nomDay(n){return n>0?n*12/250:0}
function legalHtml(){
  var pub=MY.empl==="publica",C=[];
  if(MY.empl==="autonomo")C.push([t("law.state"),t("law.self"),t("law.selfB")]);
  else{
    C.push([t("law.best"),t("law.parental"),t("law.parentalB")+(pub?t("law.pubNote"):"")]);
    C.push([t("law.state"),t("law.leave"),t("law.leaveB",{art:pub?"art. 89.4 EBEP":"art. 46.3 ET"})]);
    C.push([t("law.state"),t("law.reduce"),t("law.reduceB")]);
    C.push([t("law.agreement"),t("law.conv"),t("law.convB")]);
  }
  C.push([t("law.region"),t("law.aid",{r:CFG.ccaa||t("law.yourRegion")}),t("law.aidB")]);
  C.push([t("law.town"),t("law.res",{t:CFG.municipio||t("law.yourTown")}),t("law.resB")]);
  return C.map(function(c){return '<div style="padding:var(--s2) 0;border-top:1px solid var(--line)"><div class="cardhead"><h3 style="margin:0 0 var(--s1)">'+esc(c[1])+'</h3><span class="pill">'+esc(c[0])+'</span></div><p class="small" style="margin:0">'+esc(c[2])+'</p></div>'}).join("")+'<p class="small muted" style="margin-top:var(--s2)">'+t("law.note")+'</p>';
}

/* cuidadores */

/* escuelas */
function schoolArt(i){return img(i%2?"backpack":"school")}
function emptyArt(){return img("school")}
function schoolDays(sc){var n=0,seen={};sc.events.forEach(function(ev){for(var s=ev.s<(YEAR+"-01-01")?(YEAR+"-01-01"):ev.s;s<=ev.e&&s<=(YEAR+"-12-31");s=addDays(s,1))if(!seen[s]&&workday(s)){seen[s]=1;n++}});return n}

/* ajustes */

function goTab(k){if(TAB!==k){ENTER=true;SEL={};var mm=$("msg");if(mm)mm.innerHTML=""}TAB=k;try{history.replaceState(null,"","#"+TAB)}catch(x){}closeSheet();toggleDD(false);drawAll();window.scrollTo(0,0)}

/* ---------- acceso y familia ---------- */
function langPick(){return '<div class="lang-pick" role="group" aria-label="'+esc(t("set.lang"))+'">'+["es","ca","en"].map(function(l){return '<button class="btn sm '+(l===LANG?'pri':'ghost')+'" data-lang="'+l+'" aria-pressed="'+(l===LANG)+'">'+{es:"Español",ca:"Català",en:"English"}[l]+'</button>'}).join("")+'</div>'}
/* ---------- acceso: bienvenida → crear cuenta o entrar → (correo) → familia ----------
   Una pantalla por paso, un botón principal por pantalla, errores junto al campo y estado de carga en el botón. */
var GS={email:"",pw:"",choice:null,cool:0,coolT:0,info:""};
var RECOVERY=/type=recovery/.test(location.hash);
function gIc(n){return window.rlIcon?rlIcon(n,20):""}
function gBack(to){return '<button type="button" class="g-back" data-gate="'+to+'" aria-label="'+esc(t("gate2.back"))+'">'+gIc("chevron-left")+'<span>'+esc(t("gate2.back"))+'</span></button>'}
function gStep(n){return '<p class="g-step">'+esc(t("gate2.step",{n:n,t:2}))+'</p>'}
function gEmailFld(){return '<label class="fld"><span>'+esc(t("gate.email"))+'</span><input id="gEmail" type="email" inputmode="email" autocomplete="username email" autocapitalize="off" spellcheck="false" required value="'+esc(GS.email)+'" aria-describedby="gErr"></label>'}
function gPassFld(ac,hint){return '<div class="fld g-pass"><label for="gPass">'+esc(t("gate.pass"))+'</label><div class="g-pw"><input id="gPass" type="password" autocomplete="'+ac+'" minlength="6" required aria-describedby="'+(hint?'gPwHint ':'')+'gErr"><button type="button" class="g-eye" data-gact="eye" aria-pressed="false" aria-label="'+esc(t("gate2.show"))+'">'+gIc("eye")+'</button></div>'+(hint?'<p class="g-hint" id="gPwHint">'+esc(t("gate2.pwHint"))+'</p>':'')+'</div>'}
function gErrP(err){return '<p class="err" id="gErr" role="alert">'+esc(err||"")+'</p>'}
function gInfoP(){var i=GS.info;GS.info="";return i?'<p class="g-info" role="status">'+esc(i)+'</p>':''}
var G_LOGO='<svg class="g-glogo" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.9 6.2C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="currentColor" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="currentColor" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.9-6.2z"/><path fill="currentColor" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
function gGoogle(){return '<button type="button" class="btn g-google wide" data-gact="google">'+G_LOGO+'<span>'+esc(t("gate2.google"))+'</span></button>'}
function gOr(k){return '<p class="g-or"><span>'+esc(t(k||"gate2.or"))+'</span></p>'}
var OAUTH_BACK="app.vacaciones.familia://auth";
function authBack(){return isNat()?OAUTH_BACK:location.origin+location.pathname}
function isNat(){var C=window.Capacitor;return !!(C&&C.isNativePlatform&&C.isNativePlatform())}
async function gGoogleGo(btn){
  var done=gBusy(btn,t("gate2.opening")),nat=isNat();
  try{
    var r=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:nat?OAUTH_BACK:location.origin+location.pathname,skipBrowserRedirect:nat,queryParams:{prompt:"select_account"}}});
    if(r.error){done();gateErr(authMsg(r.error));return}
    if(nat){var B=window.Capacitor.Plugins.Browser;if(B)await B.open({url:r.data.url});else location.href=r.data.url;done()}
  }catch(e){done();gateErr(authMsg(e))}
}
/* APK: Google vuelve a la app con app.vacaciones.familia://auth#access_token=… */
function gOAuthListen(){
  if(!isNat())return;var P=window.Capacitor.Plugins;if(!P.App)return;
  P.App.addListener("appUrlOpen",async function(ev){
    var u=(ev&&ev.url)||"";if(u.indexOf(OAUTH_BACK)!==0)return;
    if(P.Browser){try{P.Browser.close().catch(function(){})}catch(x){}}
    var q=new URLSearchParams(u.split("#")[1]||u.split("?")[1]||"");
    if(q.get("error")){gateErr(q.get("error_description")||t("gate.fail"));return}
    var r=null;if(q.get("type")==="recovery")RECOVERY=true;
    if(q.get("access_token")&&q.get("refresh_token"))r=await sb.auth.setSession({access_token:q.get("access_token"),refresh_token:q.get("refresh_token")});
    else if(q.get("code"))r=await sb.auth.exchangeCodeForSession(q.get("code"));
    if(r&&r.error){gateErr(authMsg(r.error));return}
    if(RECOVERY)showGate("reset");
  });
}
function gSwitch(q,to,label){return '<p class="g-switch">'+esc(q)+' <button type="button" class="g-link" data-gate="'+to+'">'+esc(label)+'</button></p>'}
function showGate(kind,err){
  var ev=$("gEmail");if(ev&&ev.value)GS.email=ev.value.trim();
  GATE=kind;$("app").hidden=true;$("navWrap").hidden=true;$("dock").hidden=true;$("gate").hidden=false;document.body.classList.add("gated");document.body.classList.remove("cal");
  var logo='<img class="logo" src="icons/icon-192.png" alt="">',h="";
  if(kind==="welcome")h='<div class="g-hero">'+logo+'<h2 tabindex="-1">Relevo</h2><p class="muted">'+esc(t("gate.tag"))+'</p></div>'+
      '<div class="g-actions">'+gGoogle()+gOr()+'<button type="button" class="btn pri wide" data-gate="signup">'+esc(t("gate2.createEmail"))+'</button><button type="button" class="btn ghost wide" data-gate="login">'+esc(t("gate2.have"))+'</button></div>';
  else if(kind==="signup")h=gBack("welcome")+gStep(1)+'<h2 tabindex="-1">'+esc(t("gate2.signupT"))+'</h2><p class="muted">'+esc(t("gate2.signupP"))+'</p>'+gErrP(err)+gGoogle()+gOr("gate2.orEmail")+
      '<form id="signupForm" novalidate>'+gEmailFld()+gPassFld("new-password",true)+'<button class="btn pri wide" type="submit">'+esc(t("gate2.create"))+'</button></form>'+
      gSwitch(t("gate2.haveQ"),"login",t("gate.login"));
  else if(kind==="login")h=gBack("welcome")+'<h2 tabindex="-1">'+esc(t("gate2.loginT"))+'</h2>'+gInfoP()+gErrP(err)+gGoogle()+gOr("gate2.orEmail")+
      '<form id="loginForm" novalidate>'+gEmailFld()+gPassFld("current-password",false)+
      '<p class="g-forgot"><button type="button" class="g-link" data-gate="forgot">'+esc(t("gate2.forgot"))+'</button></p>'+
      '<button class="btn pri wide" type="submit">'+esc(t("gate.login"))+'</button></form>'+gSwitch(t("gate2.noQ"),"signup",t("gate2.createOne"));
  else if(kind==="check")h=gBack("signup")+gStep(1)+'<div class="g-icon" aria-hidden="true">'+gIc("mail")+'</div><h2 tabindex="-1">'+esc(t("gate2.checkT"))+'</h2>'+
      '<p>'+t("gate2.checkP",{e:'<b>'+esc(GS.email)+'</b>'})+'</p><p class="muted small">'+esc(t("gate2.spam"))+'</p>'+gErrP(err)+
      '<div class="g-actions"><button type="button" class="btn pri wide" data-gact="confirmed">'+esc(t("gate2.confirmed"))+'</button>'+
      '<button type="button" class="btn ghost wide" data-gact="resend" id="gResend">'+esc(t("gate2.resend"))+'</button></div>'+
      '<p class="g-switch"><button type="button" class="g-link" data-gact="otherEmail">'+esc(t("gate2.otherEmail"))+'</button></p>';
  else if(kind==="forgot")h=gBack("login")+'<h2 tabindex="-1">'+esc(t("gate2.forgotT"))+'</h2><p class="muted">'+esc(t("gate2.forgotP"))+'</p>'+gErrP(err)+
      '<form id="forgotForm" novalidate>'+gEmailFld()+'<button class="btn pri wide" type="submit">'+esc(t("gate2.sendLink"))+'</button></form>';
  else if(kind==="forgotSent")h='<div class="g-icon" aria-hidden="true">'+gIc("mail")+'</div><h2 tabindex="-1">'+esc(t("gate2.checkT"))+'</h2><p>'+t("gate2.forgotSent",{e:'<b>'+esc(GS.email)+'</b>'})+'</p><p class="muted small">'+esc(t("gate2.spam"))+'</p>'+
      '<div class="g-actions"><button type="button" class="btn pri wide" data-gate="login">'+esc(t("gate2.backLogin"))+'</button></div>';
  else if(kind==="reset")h='<h2 tabindex="-1">'+esc(t("gate2.resetT"))+'</h2><p class="muted">'+esc(t("gate2.resetP"))+'</p>'+gErrP(err)+
      '<form id="resetForm" novalidate>'+gPassFld("new-password",true)+'<button class="btn pri wide" type="submit">'+esc(t("gate2.resetOk"))+'</button></form>';
  else{ /* familia */
    var c=GS.choice;
    h=gStep(2)+'<h2 tabindex="-1">'+esc(t("gate.fam"))+'</h2><p class="muted">'+esc(t("gate2.famP"))+'</p>'+
      '<div class="g-choices" role="group" aria-label="'+esc(t("gate.fam"))+'">'+
      '<button type="button" class="g-choice" data-gact="choose" data-c="new" aria-pressed="'+(c==="new")+'"><span class="g-ci" aria-hidden="true">'+gIc("plus")+'</span><span><b>'+esc(t("gate2.newT"))+'</b><small>'+esc(t("gate2.newP"))+'</small></span></button>'+
      '<button type="button" class="g-choice" data-gact="choose" data-c="join" aria-pressed="'+(c==="join")+'"><span class="g-ci" aria-hidden="true">'+gIc("users")+'</span><span><b>'+esc(t("gate2.joinT"))+'</b><small>'+esc(t("gate2.joinP"))+'</small></span></button></div>'+
      (c==="new"?'<div class="g-panel"><p class="muted small">'+esc(t("gate.firstLead"))+'</p>'+gErrP(err)+'<button type="button" class="btn pri wide" data-act="createFam">'+esc(t("gate.create"))+'</button></div>':'')+
      (c==="join"?'<form id="joinForm" class="g-panel" novalidate><label class="fld"><span>'+esc(t("gate.code"))+'</span><input id="gCode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="K7M2Q9XA" required aria-describedby="gCodeHint gErr"></label><p class="g-hint" id="gCodeHint">'+esc(t("gate2.codeHint"))+'</p>'+gErrP(err)+'<button class="btn pri wide" type="submit">'+esc(t("gate.join"))+'</button></form>':'')+
      (c?'':gErrP(err))+
      '<p class="g-switch">'+esc(t("gate2.as",{e:(USER&&USER.email)||""}))+' <button type="button" class="g-link" data-act="logout">'+esc(t("gate.other"))+'</button></p>';
  }
  $("gate").innerHTML='<div class="g-screen">'+h+'</div>';
  var first=$("gate").querySelector(kind==="family"&&GS.choice==="join"?"#gCode":"input:not([value]), input[value='']");
  if(kind==="login"&&GS.email)first=$("gPass");
  (first||$("gate").querySelector("h2")).focus({preventScroll:false});
}
function hideGate(){GATE=null;$("gate").hidden=true;$("app").hidden=false;$("navWrap").hidden=false;document.body.classList.remove("gated");drawAll()}
function gateErr(x,field){var e=$("gErr");if(e){e.textContent=x||"";if(x&&e.scrollIntoView)e.scrollIntoView({block:"center",behavior:"smooth"})}$("gate").querySelectorAll("[aria-invalid]").forEach(function(i){i.removeAttribute("aria-invalid")});if(field){var f=$(field);if(f){f.setAttribute("aria-invalid","true");f.focus()}}}
function authMsg(e){var m=(e&&e.message||"").toLowerCase();if(m.indexOf("provider is not enabled")>-1||m.indexOf("unsupported provider")>-1)return t("gate2.googleOff");if(m.indexOf("invalid login")>-1)return t("gate.bad");if(m.indexOf("already registered")>-1||m.indexOf("already been registered")>-1)return t("gate.exists");if(m.indexOf("email not confirmed")>-1)return t("gate.confirm");if(m.indexOf("rate limit")>-1||m.indexOf("seconds")>-1)return t("gate2.wait");if(m.indexOf("password")>-1)return t("gate.short");if(navigator.onLine===false)return t("gate.offline");return t("gate.fail")}
function gBusy(btn,label){if(!btn)return function(){};var old=btn.innerHTML;btn.disabled=true;btn.setAttribute("aria-busy","true");btn.innerHTML='<span class="g-spin" aria-hidden="true"></span>'+esc(label);return function(){btn.disabled=false;btn.removeAttribute("aria-busy");btn.innerHTML=old}}
function gValid(needPw){
  var em=$("gEmail"),pw=$("gPass");
  if(em){GS.email=em.value.trim();if(!GS.email){gateErr(t("gate2.needEmail"),"gEmail");return false}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(GS.email)){gateErr(t("gate2.badEmail"),"gEmail");return false}}
  if(needPw&&pw){if(!pw.value){gateErr(t("gate2.needPw"),"gPass");return false}if(pw.value.length<6){gateErr(t("gate.short"),"gPass");return false}}
  return true;
}
function gCooldown(){var b=$("gResend");if(!b)return;var left=Math.max(0,Math.ceil((GS.cool-Date.now())/1000));
  if(left>0){b.disabled=true;b.textContent=t("gate2.resendIn",{s:left});clearTimeout(GS.coolT);GS.coolT=setTimeout(gCooldown,1000)}else{b.disabled=false;b.textContent=t("gate2.resend")}}
async function gSignIn(email,pw,btn){
  var done=gBusy(btn,t("gate.entering"));
  var r=await sb.auth.signInWithPassword({email:email,password:pw});done();
  if(r.error){var m=(r.error.message||"").toLowerCase();
    if(m.indexOf("email not confirmed")>-1){var was=GATE==="check";GS.pw=pw;showGate("check",was?t("gate2.notYet"):"");if(!was){GS.cool=0;gCooldown()}return false}
    gateErr(authMsg(r.error),m.indexOf("invalid login")>-1?"gPass":null);return false}
  GS.pw="";afterLogin(r.data.user);return true;
}
document.addEventListener("click",async function(e){
  var go=e.target.closest("[data-gate]");if(go&&GATE){e.preventDefault();showGate(go.dataset.gate);return}
  var a=e.target.closest("[data-gact]");if(!a||!GATE)return;var k=a.dataset.gact;
  if(k==="eye"){var p=$("gPass"),on=p.type==="password";p.type=on?"text":"password";a.setAttribute("aria-pressed",String(on));a.setAttribute("aria-label",t(on?"gate2.hide":"gate2.show"));a.innerHTML=gIc(on?"eye-off":"eye");p.focus();return}
  if(k==="google"){gGoogleGo(a);return}
  if(k==="choose"){GS.choice=a.dataset.c;showGate("family");return}
  if(k==="otherEmail"){GS.pw="";showGate("signup");var em=$("gEmail");if(em){em.select()}return}
  if(k==="resend"){var done=gBusy(a,t("gate2.sending"));var r=await sb.auth.resend({type:"signup",email:GS.email,options:{emailRedirectTo:authBack()}});done();
    if(r.error){gateErr(authMsg(r.error));return}GS.cool=Date.now()+60000;gateErr("");msg(t("gate2.resent"));gCooldown();return}
  if(k==="confirmed"){if(GS.pw){await gSignIn(GS.email,GS.pw,a)}else{GS.info=t("gate2.nowLogin");showGate("login")}return}
});
document.addEventListener("submit",async function(e){
  var f=e.target.id;if(["signupForm","loginForm","forgotForm","resetForm","joinForm"].indexOf(f)<0)return;
  e.preventDefault();e.stopImmediatePropagation();
  var btn=e.target.querySelector('[type="submit"]');
  if(f==="signupForm"){if(!gValid(true))return;var pw=$("gPass").value;
    var done=gBusy(btn,t("gate.creating"));var r=await sb.auth.signUp({email:GS.email,password:pw,options:{emailRedirectTo:authBack()}});done();
    if(r.error){var m=(r.error.message||"").toLowerCase();if(m.indexOf("already")>-1){GS.info=t("gate2.exists");showGate("login");return}gateErr(authMsg(r.error));return}
    if(r.data.session){afterLogin(r.data.user);return}
    if(r.data.user&&r.data.user.identities&&r.data.user.identities.length===0){GS.info=t("gate2.exists");showGate("login");return}
    GS.pw=pw;GS.cool=Date.now()+60000;showGate("check");gCooldown();return}
  if(f==="loginForm"){if(!gValid(true))return;await gSignIn(GS.email,$("gPass").value,btn);return}
  if(f==="forgotForm"){if(!gValid(false))return;var d2=gBusy(btn,t("gate2.sending"));var r2=await sb.auth.resetPasswordForEmail(GS.email,{redirectTo:authBack()});d2();
    if(r2.error&&navigator.onLine===false){gateErr(t("gate.offline"));return}
    if(r2.error&&/rate|seconds/i.test(r2.error.message||"")){gateErr(t("gate2.wait"));return}
    showGate("forgotSent");return}
  if(f==="resetForm"){if(!gValid(true))return;var d3=gBusy(btn,t("gate2.saving"));var r3=await sb.auth.updateUser({password:$("gPass").value});d3();
    if(r3.error){gateErr(authMsg(r3.error),"gPass");return}
    RECOVERY=false;try{history.replaceState(null,"",location.pathname)}catch(x){}msg(t("gate2.pwSaved"));afterLogin(r3.data.user);return}
  if(f==="joinForm"){var code=String($("gCode").value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(!code){gateErr(t("gate2.needCode"),"gCode");return}if(code.length<6){gateErr(t("gate.codeLen"),"gCode");return}
    var d4=gBusy(btn,t("gate.joining"));await joinFamily(code);d4();var er=$("gErr");if(er&&er.textContent){var c=$("gCode");if(c){c.setAttribute("aria-invalid","true");c.focus()}}return}
},true);
function genCode(){var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",a=new Uint8Array(8),s="";crypto.getRandomValues(a);for(var i=0;i<8;i++)s+=A[a[i]%A.length];return s}
async function createFamily(){
  var code=genCode();
  var r=await sb.from("members").insert({user_id:USER.id,family_id:code});
  if(r.error){gateErr(t("gate.createErr"));return}
  FAM=code;lset("vac27-fam-"+USER.id,FAM);remote=true;
  CFG={ccaa:"Cataluña",municipio:"",hol:OFFICIAL.hol.slice(),loc:[]};SCH={};var id=uid();SCH[id]={name:t("sch.official"),kid:"",events:clone(OFFICIAL.events)};
  loadMine({name:USER.email?cap(USER.email.split("@")[0]):""});
  saveCfg();saveSchool(id);saveMine();
  startSync(true);
}
async function joinFamily(code){
  code=String(code||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length<6){gateErr(t("gate.codeLen"));return}
  var r=await sb.from("members").insert({user_id:USER.id,family_id:code,role:"family"});
  if(r.error){gateErr(t("gate.joinErr"));return}
  ROLE="family";lset("vac27-role-"+USER.id,"family");
  var chk=await sb.from("docs").select("path").eq("family_id",code).limit(1);
  if(chk.error||!chk.data||!chk.data.length){await sb.from("members").delete().eq("user_id",USER.id);gateErr(t("gate.noFam"));return}
  FAM=code;lset("vac27-fam-"+USER.id,FAM);
  loadMine({name:USER.email?cap(USER.email.split("@")[0]):""});
  startSync(false,true);
}
var CHAN=null;
/* bienvenida: una vez por persona y móvil */
var ONB=null;
function onbKey(){return "relevo-onb-"+MEID}
function tipOnce(){if(lget("relevo-tip"))return;lset("relevo-tip","1");setTimeout(function(){if(!$("msg").textContent)msg(t("msg.tip"))},1800)}

/* ---------- acciones ---------- */
function guard(){if(!canWrite){msg(t("msg.readonly"));return false}if(!isParent()){msg(t("msg.familyOnly"));return false}return true}
function guardSelf(){if(!canWrite){msg(t("msg.readonly"));return false}return true}
/* gestos: tocar = marcar · mantener = ficha · mantener y arrastrar = marcar varios · deslizar = cambiar de mes */
var G=null;
function paintSet(){return MODE==="mv"?MV:ME}
function dayAt(x,y){var el=document.elementFromPoint(x,y);return el&&el.closest?el.closest(".dc[data-d]"):null}
/* arrastrar = rectángulo de días entre el primero y el que está bajo el dedo: una fila, una columna o el mes entero */
function cellRC(s){var f=wd(s.slice(0,8)+"01"),d=+s.slice(8);return {r:Math.floor((f+d-1)/7),c:wd(s)}}
function paintRect(g,to){
  var a=cellRC(g.s),b=cellRC(to),r0=Math.min(a.r,b.r),r1=Math.max(a.r,b.r),c0=Math.min(a.c,b.c),c1=Math.max(a.c,b.c);
  var n=new Date(Date.UTC(+g.s.slice(0,4),+g.s.slice(5,7),0)).getUTCDate(),next={};for(var k in g.base)next[k]=1;
  for(var d=1;d<=n;d++){var s=g.s.slice(0,8)+p2(d);if(HS[s]===1)continue;var q=cellRC(s);
    if(q.r>=r0&&q.r<=r1&&q.c>=c0&&q.c<=c1){if(g.add)next[s]=1;else delete next[s]}}
  SEL=next;
}
$("months").addEventListener("pointerdown",function(e){
  if(VIEW!=="month"||e.button>0||!e.target.closest("#mcard"))return;
  var b=e.target.closest(".dc[data-d]");
  G={x:e.clientX,y:e.clientY,id:e.pointerId,s:b?b.dataset.d:null,mode:null,armed:false,last:b?b.dataset.d:null,add:null,
    t:setTimeout(function(){if(G&&!G.mode&&G.s){G.armed=true;vib(14);var el=document.querySelector('.dc[data-d="'+G.s+'"]');if(el)el.classList.add("armed");try{$("grid").style.touchAction="none"}catch(x){}}},360)};
});
document.addEventListener("pointermove",function(e){
  if(!G||e.pointerId!==G.id)return;
  var dx=e.clientX-G.x,dy=e.clientY-G.y;
  if(!G.mode){
    if(G.s&&G.armed&&canWrite&&isParent()){var b=dayAt(e.clientX,e.clientY);if(b&&b.dataset.d!==G.s){clearTimeout(G.t);G.mode="paint";G.add=!SEL[G.s];G.base={};for(var k0 in SEL)G.base[k0]=1;G.last=null}}
    else if(Math.abs(dx)>16&&Math.abs(dx)>Math.abs(dy)*1.2){clearTimeout(G.t);G.mode="swipe"}
    else if(Math.abs(dy)>16){clearTimeout(G.t);G.mode="none"}
  }
  if(G.mode==="swipe"){var c=$("mcard");if(c){var lim=(CM===0&&dx>0)||(CM===11&&dx<0)?.24:1;c.style.transform="translateX("+dx*lim+"px)";c.style.opacity=String(1-Math.min(.5,Math.abs(dx)/640))}}
  if(G.mode==="paint"){e.preventDefault();var b2=dayAt(e.clientX,e.clientY);if(b2&&b2.dataset.d!==G.last){G.last=b2.dataset.d;paintRect(G,b2.dataset.d);vib();drawMonths();drawDock()}}
},{passive:false});
function endG(e,cancel){
  if(!G||e.pointerId!==G.id)return;
  clearTimeout(G.t);var g=G;G=null;try{$("grid").style.touchAction=""}catch(x){}
  var dx=e.clientX-g.x;
  if(g.mode==="swipe"){var c=$("mcard");if(!cancel&&Math.abs(dx)>64&&goMonth(dx<0?1:-1))return;if(c){c.style.transform="";c.style.opacity=""}return}
  if(g.mode==="paint"){drawMonths();drawDock();return}
  var a=document.querySelector(".dc.armed");if(a)a.classList.remove("armed");
  if(cancel||g.mode==="none"||!g.s)return;
  toggleSel(g.s)
}
document.addEventListener("pointerup",function(e){endG(e,false)});
document.addEventListener("pointercancel",function(e){endG(e,true)});
window.addEventListener("blur",function(){if(G)endG({pointerId:G.id},true)});
document.addEventListener("visibilitychange",function(){if(document.hidden&&G)endG({pointerId:G.id},true)});
$("months").addEventListener("contextmenu",function(e){if(e.target.closest(".dc[data-d]"))e.preventDefault()});

function setStatus(id,x){var el=document.querySelector('[data-status="'+id+'"]');if(el)el.textContent=x}
async function copy(x){try{await navigator.clipboard.writeText(x);msg(t("msg.copied"))}catch(e){msg(t("msg.code",{c:x}))}}
function newReqFor(s,e2){goTab("cuidadores");var d=$("reqNew");d.open=true;$("rFrom").value=s||"";$("rTo").value=e2||s||"";$("rTitle").focus();d.scrollIntoView({block:"center"})}
function setLang(l){if(!I18N[l]||l===LANG)return;LANG=l;lset("relevo-lang",l);applyI18n();if(GATE)showGate(GATE);else drawAll()}

document.addEventListener("click",async function(e){
  var tb=e.target.closest(".nav button"),m=e.target.closest("#modeBar [data-m]"),d=e.target.closest(".dc[data-d]"),a=e.target.closest("[data-act]");
  var v=e.target.closest("[data-view]"),st=e.target.closest("[data-step]"),mo=e.target.closest("[data-month]"),sh=e.target.closest("[data-sheet]"),lg=e.target.closest("[data-lang]");
  if(lg){setLang(lg.dataset.lang);return}
  if(e.target.closest("#avs")){toggleDD();return}
  if(!$("dd").hidden&&!e.target.closest("#dd"))toggleDD(false);
  if(e.target===$("sheetBg")){closeSheet();return}
  if(sh){var k=sh.dataset.sheet;if(k==="close")closeSheet();else if(k==="newreq"){var s0=SHEET;closeSheet();newReqFor(s0)}else if(k==="goreq"){closeSheet();goTab("cuidadores");var c0=$("req-"+sh.dataset.id);if(c0)c0.scrollIntoView({block:"center"})}else if(SHEET&&applyDay(SHEET,k)){vib();drawAll()}return}
  if(m){MODE=m.dataset.m;vib(6);[].forEach.call($("modeBar").querySelectorAll("button"),function(b){b.setAttribute("aria-pressed",String(b.dataset.m===MODE))});placeInd();return}
  if(v){VIEW=v.dataset.view;lset("vac27-view",VIEW);drawAll();return}
  if(st){goMonth(+st.dataset.step);return}
  if(mo){CM=+mo.dataset.month;VIEW="month";ANIM="in-next";lset("vac27-view",VIEW);drawAll();window.scrollTo(0,0);return}
  if(tb){goTab(tb.dataset.tab);return}
  if(d){if(e.detail===0)toggleSel(d.dataset.d);return}
  if(!a)return;
  var act=a.dataset.act,id=a.dataset.id;
  if(act==="createFam"){a.setAttribute("disabled","");await createFamily();a.removeAttribute("disabled")}
  else if(act==="logout"){try{await sb.auth.signOut()}catch(x){}if(USER)try{localStorage.removeItem("vac27-fam-"+USER.id)}catch(x){}location.reload()}
  else if(act==="invite"){toggleDD(false);goTab("ajustes");var pc=$("partner");if(pc)pc.scrollIntoView({block:"center"})}
  else if(act==="shareCode"){var txt=t("msg.invite",{c:FAM});if(navigator.share){try{await navigator.share({title:"Relevo",text:txt})}catch(x){}}else copy(txt)}
  else if(act==="copyCode")copy(FAM);
  else if(act==="addSchool"){if(!guard())return;var nid=uid();SCH[nid]={name:"",kid:"",events:[]};saveSchool(nid);recalc();drawSchools(true);var inp=document.querySelector('[data-sid="'+nid+'"] input');if(inp)inp.focus()}
  else if(act==="delSchool"){if(!guard())return;var old=SCH[id];delete SCH[id];delDoc("schools/"+id);recalc();drawSchools(true);msg(t("msg.schoolDel"),undo(function(){SCH[id]=old;saveSchool(id);drawAll()}))}
  else if(act==="delEv"){if(!guard())return;SCH[id].events.splice(+a.dataset.i,1);saveSchool(id);recalc();drawSchools(true)}
  else if(act==="readCal"){var found=parseCalendar(DRAFT[id]||"");IMP[id]=found;drawSchools(true);setStatus(id,found.length>1?t("sch.found",{n:found.length}):found.length?t("sch.found1"):t("sch.notFound"))}
  else if(act==="clearImp"){delete IMP[id];drawSchools(true)}
  else if(act==="saveImp"){if(!guard())return;var have={},n=0;SCH[id].events.forEach(function(x){have[x.s+x.e+x.t]=1});(IMP[id]||[]).forEach(function(x){if(x.on&&!have[x.s+x.e+x.t]){SCH[id].events.push({s:x.s,e:x.e,t:x.t,l:x.l});n++}});delete IMP[id];DRAFT[id]="";saveSchool(id);recalc();drawSchools(true);msg(t("msg.saved",{n:n}));autoPlan()}
  else if(act==="applyVac"){if(!guard())return;var add=LASTV.slice();add.forEach(function(s){MV[s]=1;delete ME[s]});MY.planned=true;saveMine();popDays(add);drawAll();msg(t("msg.vacAdded",{n:add.length}),undo(function(){add.forEach(function(s){delete MV[s]});saveMine();drawAll()}))}
  else if(act==="replan"){if(!guard())return;var prev=keys(MV);MV={};recalc();var nv=computeVac();nv.forEach(function(s){MV[s]=1;delete ME[s]});MY.planned=true;saveMine();popDays(nv);drawAll();msg(t("msg.replanned",{n:nv.length}),undo(function(){MV={};prev.forEach(function(s){MV[s]=1});saveMine();drawAll()}))}
  else if(act==="applyExc"){if(!guard())return;var ne=LASTE.slice();ne.forEach(function(s){ME[s]=1});saveMine();popDays(ne);drawAll();msg(t("msg.excAdded",{n:ne.length}),undo(function(){ne.forEach(function(s){delete ME[s]});saveMine();drawAll()}))}
  else if(act==="clearMine"){if(guard()){var pv=keys(MV),pe=keys(ME);MV={};ME={};MY.planned=true;saveMine();drawAll();msg(t("msg.cleared"),undo(function(){pv.forEach(function(s){MV[s]=1});pe.forEach(function(s){ME[s]=1});saveMine();drawAll()}))}}
  else if(act==="ask"){if(!guard())return;var R=REQ[id],cid=a.dataset.c,C=CON[cid];if(!R||!C)return;
    var num=waNumber(C.phone);if(num.length<8){msg(t("msg.badPhone",{n:C.name}));return}
    if(!R.asks.some(function(x){return x.c===cid&&x.r==="pending"}))R.asks.push({c:cid,at:new Date().toISOString(),r:"pending",sent:true});R.asks.forEach(function(x){if(x.c===cid&&x.r==="pending")x.sent=true});
    notice(t("v28.opening",{n:C.name}),"busy");saveReq(id);drawAll();openWA("https://wa.me/"+num+"?text="+encodeURIComponent(waText(R,C)))}
  else if(act==="ansYes"||act==="ansNo"){if(!guard())return;var R2=REQ[id],pa=pendingAsk(R2);if(!pa)return;pa.r=act==="ansYes"?"yes":"no";
    if(pa.r==="yes"){R2.status="covered";R2.cov=pa.c;vib([10,40,10]);notice(t("msg.stays",{n:CON[pa.c]?CON[pa.c].name:t("sheet.someone"),k:kidLabel()}))}
    else{var nx=nextContact(R2);notice(nx?t("msg.next",{n:CON[nx].name}):t("msg.noMore"))}
    saveReq(id);drawAll()}
  else if(act==="reqReopen"){if(!guard())return;REQ[id].status="open";REQ[id].cov="";saveReq(id);drawAll()}
  else if(act==="reqDel"){if(!guard())return;var oldR=REQ[id];delete REQ[id];delDoc("requests/"+id);drawAll();msg(t("msg.reqDel"),undo(function(){REQ[id]=oldR;saveReq(id);drawAll()}))}
  else if(act==="conUp"||act==="conDown"){if(!guard())return;var cl=conList(),i=cl.indexOf(id),j=act==="conUp"?i-1:i+1;if(j<0||j>=cl.length)return;var tmp=cl[i];cl[i]=cl[j];cl[j]=tmp;cl.forEach(function(c2,k2){if(CON[c2].pr!==k2+1){CON[c2].pr=k2+1;saveCon(c2)}});drawAll();var nb=document.querySelector('[data-act="'+act+'"][data-id="'+id+'"]');if(nb&&!nb.disabled)nb.focus()}
  else if(act==="conDel"){if(!guard())return;var oldC=CON[id];delete CON[id];delDoc("contacts/"+id);drawAll();msg(t("msg.conDel",{n:oldC.name}),undo(function(){CON[id]=oldC;saveCon(id);drawAll()}))}
});
document.addEventListener("submit",async function(e){
  e.preventDefault();
  var f=e.target.id;
  if(f==="reqForm"){
    if(!guard())return;var s=$("rFrom").value,en=$("rTo").value||s;if(!isDate(s)){msg(t("msg.needDate"));return}if(en<s)en=s;
    var id=uid();REQ[id]=normReq({title:$("rTitle").value.trim()||"—",s:s,e:en,t1:$("rT1").value,t2:$("rT2").value,note:$("rNote").value.trim(),by:MEID,status:"open",asks:[]});
    saveReq(id);e.target.reset();$("reqNew").open=false;var auto=autoAsk(id);drawAll();
    var p1=pendingAsk(REQ[id]),nx1=nextContact(REQ[id]);msg(auto&&p1?t("msg.askedIn",{n:cName(p1.c)}):nx1?t("msg.reqWa",{n:cName(nx1)}):t("msg.reqSavedNo"));
  }else if(f==="cForm"){
    if(!guard())return;var nm=$("cName").value.trim(),ph=$("cPhone").value.trim();if(!nm||waNumber(ph).length<8){msg(t("msg.needContact"));return}
    var cid=uid();CON[cid]={name:nm,rel:"",role:$("cRole").value,side:relRole($("cRole").value)?$("cSide").value:"",phone:ph,pr:conList().length+1};saveCon(cid);e.target.reset();e.target.hidden=true;$("cAddBtn").setAttribute("aria-expanded","false");drawAll();msg(t("msg.conAdded",{n:nm,p:CON[cid].pr}));
  }
});
document.addEventListener("submit",function(e){var f=e.target;if(f.id==="fsForm")return;if(f.dataset.busy){e.preventDefault();e.stopImmediatePropagation();return}f.dataset.busy="1";setTimeout(function(){delete f.dataset.busy},900)},true);
document.addEventListener("input",function(e){var x=e.target;if(x.dataset&&x.dataset.draft)DRAFT[x.dataset.draft]=x.value;
  /* fichas editables: el botón Guardar se activa en cuanto hay un cambio */
  if(x.id==="kidRename"&&KIDSEL){var b=$("kidSaveBtn");if(b)b.disabled=!x.value.trim()||x.value.trim()===KIDSEL}
  else if(x.dataset&&x.dataset.f&&SCH[x.dataset.id])schDirty(x.dataset.id)});
function schFields(id){return [].filter.call(document.querySelectorAll("#schoolList [data-f]"),function(i){return i.dataset.id===id})}
function schDirty(id){var sc=SCH[id],ch=schFields(id).some(function(i){return i.value.trim()!==String(sc[i.dataset.f]||"")});
  var b=[].filter.call(document.querySelectorAll('#schoolList [data-act="schSave"]'),function(x){return x.dataset.id===id})[0];if(b)b.disabled=!ch}
function schSave(id){if(!SCH[id]||!guard())return;schFields(id).forEach(function(i){SCH[id][i.dataset.f]=i.value.trim()});saveSchool(id);drawAll();drawSchools(true);msg(t("msg.done"))}
function kidSaveNow(){var i=$("kidRename");if(!i||!KIDSEL||!guard())return;if(!i.value.trim()){i.value=KIDSEL;return}kidRename(KIDSEL,i.value)}
document.addEventListener("keydown",function(e){if(e.key!=="Enter")return;var x=e.target;
  if(x.id==="kidRename"){e.preventDefault();kidSaveNow()}
  else if(x.dataset&&x.dataset.f&&SCH[x.dataset.id]){e.preventDefault();x.blur();schSave(x.dataset.id)}});
document.addEventListener("change",function(e){
  var x=e.target;
  if(x.dataset.imp){IMP[x.dataset.imp][+x.dataset.i].on=x.checked}
  else if(x.id==="strategy"){STR=x.value;lset("vac27-str",STR);drawPlan()}
  else if(x.id==="sLang")setLang(x.value);
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){if(FS){closeForm();return}if(ONB!=null){endOnb(true);return}if(SHEET){e.preventDefault();closeSheet();return}if(!$("dd").hidden){toggleDD(false);$("avs").focus();return}}
  if(e.key==="Tab"&&(ONB!=null||SHEET||FS)){var f=[].slice.call($(FS?"fsheet":ONB!=null?"onb":"sheet").querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex="0"]')).filter(function(x){return !x.disabled&&x.getClientRects().length});if(f.length){var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}
  var mo=e.target.closest&&e.target.closest("[data-month]");if(mo&&(e.key==="Enter"||e.key===" ")){e.preventDefault();mo.click();return}
  var d=e.target.closest&&e.target.closest(".dc[data-d]");if(d&&(e.key==="i"||e.key==="I")){openSheet(d.dataset.d);return}
  if(TAB==="calendario"&&VIEW==="month"&&!SHEET&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.key==="PageUp")goMonth(-1);else if(e.key==="PageDown")goMonth(1)}
});
function setMine(fn){return function(){if(!guardSelf())return;fn.call(this);saveMine()}}
$("sName").addEventListener("change",setMine(function(){MY.name=this.value.trim()}));
$("sTot").addEventListener("change",setMine(function(){var v=parseInt(this.value,10);MY.total=isNaN(v)?0:Math.max(0,Math.min(60,v));this.value=MY.total}));
$("sEmpl").addEventListener("change",setMine(function(){MY.empl=this.value}));
$("sCcaa").addEventListener("change",function(){if(guard()){CFG.ccaa=this.value.trim();saveCfg()}});
$("sMuni").addEventListener("change",function(){if(guard()){CFG.municipio=this.value.trim();saveCfg()}});
function applyTheme(){var x=lget("vac27-theme")||"auto",r=document.documentElement;
  /* el cambio es instantáneo: sin transiciones no se mezclan los colores de los dos temas */
  r.classList.add("theme-swap");if(x==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",x);
  var dark=x==="dark"||(x==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);
  [].forEach.call(document.querySelectorAll('meta[name="theme-color"]'),function(m){m.setAttribute("content",dark?"#07070f":"#e9e6f6");if(x!=="auto")m.removeAttribute("media")});
  requestAnimationFrame(function(){requestAnimationFrame(function(){r.classList.remove("theme-swap")})})}
$("theme").addEventListener("change",function(){lset("vac27-theme",this.value);applyTheme()});

/* ---------- arranque ---------- */
async function init(){
  applyI18n();
  STR=lget("vac27-str")==="together"?"together":"cover";applyTheme();
  VIEW=lget("vac27-view")==="year"?"year":"month";
  CM=TODAY.slice(0,4)===String(YEAR)?+TODAY.slice(5,7)-1:0;
  var h=location.hash.slice(1);if(h==="ayuda")h="cuidadores";if(TABS.indexOf(h)>-1&&h!=="perfil")TAB=h;
  if(CONF.supabaseUrl&&CONF.supabaseAnonKey&&window.supabase){
    sb=window.supabase.createClient(CONF.supabaseUrl,CONF.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    var s=await sb.auth.getSession();
    if(s.data&&s.data.session){if(RECOVERY)showGate("reset");else afterLogin(s.data.session.user)}else showGate("welcome");
    gOAuthListen();sb.auth.onAuthStateChange(function(ev,sess){if(ev==="PASSWORD_RECOVERY"){RECOVERY=true;showGate("reset");return}if(ev==="SIGNED_IN"&&sess&&!USER&&!RECOVERY)afterLogin(sess.user)});
    return;
  }
  if(!localLoad()){CFG.hol=OFFICIAL.hol.slice();SCH[uid()]={name:t("sch.official"),kid:"",events:clone(OFFICIAL.events)}}
  drawAll();maybeOnb();if(ONB==null){autoPlan();tipOnce()}
}
/* ==================== Agenda de los niños, horarios, papeles, fotos, círculo y Google Calendar ====================
   Estas funciones sustituyen a las de arriba con el mismo nombre (en JS gana la última declaración). */
var ROLE="parent",PRIV={},KEV={},PHOTO={},ICS="",PT=0;
var KIDC=["var(--k1)","var(--k2)","var(--k3)","var(--p4)"],W0=480,W1=1200;
function roleList(){return["mother","father","parent","grandma","grandpa","aunt","uncle","sitter","other"]}
function isParentRole(r){return r==="mother"||r==="father"||r==="parent"}
function isParent(){return ROLE==="parent"}
function roleOf(d){var r=d&&d.role;return roleList().indexOf(r)>-1?r:"parent"}
function isParentDoc(d){return isParentRole(roleOf(d))}
function roleName(r){return t("role."+(roleList().indexOf(r)>-1?r:"parent"))}
function toMin(h){var m=/^(\d{1,2}):(\d{2})/.exec(h||"");return m?+m[1]*60+ +m[2]:null}
function fromMin(m){return p2(Math.floor(m/60))+":"+p2(m%60)}
function ivTxt(iv){return fromMin(iv[0])+"–"+fromMin(iv[1])}
function defWork(){return[{days:[0,1,2,3,4],a:"09:00",b:"17:00",l:""}]}
function normSched(x){return(Array.isArray(x)?x:[]).map(function(r){return{days:(r.days||[]).map(Number).filter(function(d){return d>=0&&d<7}),a:String(r.a||""),b:String(r.b||""),l:String(r.l||"").slice(0,40)}})}
function normBusy(x){return(Array.isArray(x)?x:[]).filter(function(r){return r&&isDate(r.s)}).map(function(r){return{s:r.s,a:String(r.a||""),b:String(r.b||""),l:String(r.l||"").slice(0,40),src:r.src?String(r.src):undefined}})}

/* ---- documentos ---- */
function normCon(d){d=d||{};return{name:String(d.name||""),rel:String(d.rel||""),role:roleList().indexOf(d.role)>-1?d.role:"",phone:String(d.phone||""),pr:+d.pr||0,side:String(d.side||"")}}
function normSchool(d){d=d||{};return{name:String(d.name||""),kid:String(d.kid||""),h1:toMin(d.h1)!=null?d.h1:"09:00",h2:toMin(d.h2)!=null?d.h2:"17:00",events:(d.events||[]).filter(function(e){return isDate(e.s)&&isDate(e.e)&&e.s<=e.e}).map(function(e){return{s:e.s,e:e.e,t:["vac","libre","fest"].indexOf(e.t)>-1?e.t:"vac",l:String(e.l||"")}})}}
function saveSchool(id){var c=SCH[id];put("schools/"+id,{name:c.name,kid:c.kid,h1:c.h1,h2:c.h2,events:c.events})}
function normKev(d){d=d||{};var s=isDate(d.s)?d.s:TODAY;return{kid:String(d.kid||""),type:["extra","casal","sick","med"].indexOf(d.type)>-1?d.type:"extra",s:s,e:isDate(d.e)&&d.e>=s?d.e:s,days:(d.days||[]).map(Number).filter(function(x){return x>=0&&x<7}),a:String(d.a||""),b:String(d.b||""),l:String(d.l||"").slice(0,40),src:d.src?String(d.src):undefined}}
function saveKev(id){put("kidev/"+id,KEV[id])}
function normReq(d){d=d||{};var s=isDate(d.s)?d.s:TODAY;return{title:String(d.title||"—"),kid:String(d.kid||""),s:s,e:isDate(d.e)&&d.e>=s?d.e:s,t1:String(d.t1||""),t2:String(d.t2||""),note:String(d.note||""),by:String(d.by||""),status:["open","covered","cancelled"].indexOf(d.status)>-1?d.status:"open",cov:String(d.cov||""),asks:(d.asks||[]).map(function(a){return{c:String(a.c||""),at:String(a.at||""),r:["pending","yes","no"].indexOf(a.r)>-1?a.r:"pending",sent:a.sent===undefined?true:!!a.sent}})}}
function loadMine(d){d=d||{};var pv=(PRIV&&PRIV[MEID])||{};MY={name:d.name||"",total:d.total==null?23:+d.total,nomina:+(pv.nomina!=null?pv.nomina:d.nomina)||0,empl:d.empl||"privada",planned:!!d.planned,role:roleList().indexOf(d.role)>-1?d.role:"",photo:String(d.photo||""),side:String(d.side||""),sched:d.sched==null?null:normSched(d.sched),busy:normBusy(d.busy)};MV={};ME={};(d.mv||[]).forEach(function(s){if(isDate(s))MV[s]=1});(d.me||[]).forEach(function(s){if(isDate(s))ME[s]=1});MY.pl=(d.pl||[]).filter(function(s){return isDate(s)&&MV[s]})}
function mineDoc(){var o={name:MY.name,total:MY.total,empl:MY.empl,planned:MY.planned,role:MY.role||"",photo:MY.photo||"",side:MY.side||"",sched:MY.sched==null?null:MY.sched,busy:MY.busy||[],mv:keys(MV).sort(),me:keys(ME).sort(),pl:(MY.pl||[]).filter(function(s){return MV[s]}).sort()};if(!remote)o.nomina=MY.nomina;return o}
function saveMine(){var d=mineDoc();if(remote){PPL[MEID]=d;if(isParent()){PRIV[MEID]={nomina:MY.nomina};put("private/"+MEID,PRIV[MEID])}}put("people/"+MEID,d)}
function applyDoc(path,data,deleted){
  if(PEND[path])return;
  var i=path.indexOf("/"),kind=path.slice(0,i),id=path.slice(i+1);
  if(path==="family/config")CFG=normCfg(deleted?null:data);
  else if(kind==="answers"){if(deleted)delete ANS[id];else ANS[id]=data||{}}
  else if(path==="family/kids")KIDP=deleted?{}:((data||{}).photos||{});
  else if(path==="family/ics")ICS=deleted?"":String((data||{}).token||"");
  else if(kind==="schools"){if(deleted)delete SCH[id];else SCH[id]=normSchool(data)}
  else if(kind==="contacts"){if(deleted)delete CON[id];else CON[id]=normCon(data)}
  else if(kind==="requests"){if(deleted)delete REQ[id];else REQ[id]=normReq(data)}
  else if(kind==="kidev"){if(deleted)delete KEV[id];else KEV[id]=normKev(data)}
  else if(kind==="private"){if(deleted)delete PRIV[id];else{PRIV[id]=data||{};if(id===MEID)MY.nomina=+PRIV[id].nomina||0}}
  else if(kind==="people"){if(deleted)delete PPL[id];else{PPL[id]=data;if(id===MEID)loadMine(data)}schedulePhotos()}
}
function localSave(){lset(LKEY,JSON.stringify({ANS:ANS,KIDP:KIDP,CFG:CFG,SCH:SCH,CON:CON,REQ:REQ,KEV:KEV,MY:MY,MV:keys(MV),ME:keys(ME)}))}
function loadAll(o){KIDP=o.KIDP||{};ANS=o.ANS||{};CFG=normCfg(o.CFG);SCH={};keys(o.SCH||{}).forEach(function(k){SCH[k]=normSchool(o.SCH[k])});CON={};keys(o.CON||{}).forEach(function(k){CON[k]=normCon(o.CON[k])});REQ={};keys(o.REQ||{}).forEach(function(k){REQ[k]=normReq(o.REQ[k])});KEV={};keys(o.KEV||{}).forEach(function(k){KEV[k]=normKev(o.KEV[k])});if(o.ICS)ICS=o.ICS;if(o.PRIV)PRIV=o.PRIV}
function cacheSave(){if(FAM)lset("vac27-cache-"+FAM,JSON.stringify({ANS:ANS,KIDP:KIDP,CFG:CFG,SCH:SCH,CON:CON,REQ:REQ,KEV:KEV,ICS:ICS,PRIV:PRIV,PPL:PPL,MINE:mineDoc()}))}

/* ---- personas ---- */
function recalc(){
  HS={};holFor(YEAR).forEach(function(s){HS[s]=1});
  var ids=keys(SCH).filter(function(id){return SCH[id].events.length});NS=ids.length;CL={};
  ids.forEach(function(id){var seen={};SCH[id].events.forEach(function(ev){var a=ev.s<(YEAR+"-01-01")?(YEAR+"-01-01"):ev.s,b=ev.e>(YEAR+"-12-31")?(YEAR+"-12-31"):ev.e;for(var s=a;s<=b;s=addDays(s,1))seen[s]=1});keys(seen).forEach(function(s){CL[s]=(CL[s]||0)+1})});
  OID=keys(PPL).filter(function(k){return k!==MEID&&isParentDoc(PPL[k])}).sort()[0]||null;
  var o=OID?PPL[OID]:null;OV={};OE={};if(o){(o.mv||[]).forEach(function(s){OV[s]=1});(o.me||[]).forEach(function(s){OE[s]=1})}
  RQD={};keys(REQ).forEach(function(id){var r=REQ[id];if(r.status==="cancelled")return;for(var s=r.s;s<=r.e;s=addDays(s,1)){if(!RQD[s]||r.status==="open")RQD[s]={id:id,ok:r.status==="covered"}}});
}
function people(){
  var list=[{id:MEID,name:myName(),me:true,doc:mineDoc()}],pi=0;
  keys(PPL).filter(function(k){return k!==MEID&&(!remote||!keys(MROLE).length||MROLE[k])}).sort().forEach(function(k){list.push({id:k,name:nameOf(k),doc:PPL[k]})});
  list.forEach(function(p){p.role=p.me?(MY.role||(isParent()?"parent":"other")):roleOf(p.doc);p.parent=p.me?isParent():(remote&&MROLE[p.id]?MROLE[p.id]==="parent":isParentDoc(p.doc));p.c=p.me?"var(--mv)":p.parent?(pi++===0?"var(--wv)":"var(--p3)"):"var(--p4)"});
  return list;
}
function photoOf(p){if(p.me&&MY.photo&&MY.photo.indexOf("data:")===0)return MY.photo;return PHOTO[p.id]||""}
function avHtml(p,cls){var ph=photoOf(p);return '<span class="av'+(cls?' '+cls:'')+(ph?' ph':'')+'" style="--c:'+p.c+(ph?';background-image:url(\''+ph+'\')':'')+'" aria-hidden="true">'+(ph?'':esc(initials(p.name)))+'</span>'}
function drawAvatars(){
  var ps=people();
  $("avs").innerHTML=ps.slice(0,5).map(function(p){return avHtml(p)}).join("")+"";
  $("avs").setAttribute("aria-label",t("people.label",{names:ps.map(function(p){return p.name}).join(", ")}));
}
function drawDropdown(){
  var ps=people();
  $("dd").innerHTML=ps.map(function(p,i){var d=p.doc||{},sub=p.parent?t("people.days",{n:(d.mv||[]).length,t:d.total==null?"?":d.total})+((d.me||[]).length?t("people.exc",{n:(d.me||[]).length}):''):'';
    return '<div class="who-row" style="--i:'+i+'">'+avHtml(p)+'<div><b>'+esc(p.name)+(p.me&&p.name!==t("you")?' <span class="pill">'+t("you")+'</span>':'')+'</b><span class="sub">'+esc(roleName(p.role))+(sub?' · '+sub:'')+'</span></div></div>'}).join("")+
    (isParent()?'<hr><button class="row-btn" data-act="invite">'+IC.plus+(remote?t("people.code"):t("people.share"))+'</button>':'');
}

/* ---- fotos ---- */
function schedulePhotos(){if(!remote)return;clearTimeout(PT);PT=setTimeout(fetchPhotos,300)}
async function fetchPhotos(){var ps=[],ids=[];keys(PPL).forEach(function(u){var ph=(PPL[u]||{}).photo;if(ph&&ph.indexOf("data:")!==0){ps.push(ph.split("?")[0]);ids.push(u)}});if(!ps.length||!sb)return;
  try{var r=await sb.storage.from("avatars").createSignedUrls(ps,3600);if(r.data){var ch=false;r.data.forEach(function(x,i){if(x.signedUrl&&!PHOTO[ids[i]]){PHOTO[ids[i]]=x.signedUrl;ch=true}});if(ch)drawAll()}}catch(e){}}
function cropToBlob(file){return new Promise(function(res,rej){var img=new Image(),u=URL.createObjectURL(file);img.onload=function(){var s=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=256;c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,256,256);URL.revokeObjectURL(u);var url=c.toDataURL("image/webp",.85);c.toBlob(function(b){b?res({blob:b,url:url}):rej()},"image/webp",.85)};img.onerror=function(){rej()};img.src=u})}
async function setPhoto(file){
  if(!/^image\//.test(file.type||"")){msg(t("prof.photoType"));return}
  if(remote)msg(t("prof.photoUp"));
  try{var c=await cropToBlob(file);
    if(!remote){MY.photo=c.url;saveMine();drawAll();return}
    var path=FAM+"/"+MEID+".webp",r=await sb.storage.from("avatars").upload(path,c.blob,{upsert:true,contentType:"image/webp"});if(r.error)throw r.error;
    MY.photo=path+"?v="+Date.now();PHOTO[MEID]=c.url;saveMine();drawAll();msg(t("prof.photoOk"))
  }catch(e){msg(t("prof.photoErr"))}
}

/* ---- disponibilidad ---- */
function personDoc(u){return u===MEID?mineDoc():PPL[u]}
function busyOf(u,s){
  var d=personDoc(u)||{};if((d.mv||[]).indexOf(s)>-1||(d.me||[]).indexOf(s)>-1)return[];
  var out=[],w=wd(s),sch=d.sched;if(sch==null&&(u===MEID?isParent():isParentDoc(d)))sch=defWork();
  if(!HS[s])(sch||[]).forEach(function(x){if((x.days||[]).indexOf(w)>-1){var a=toMin(x.a),b=toMin(x.b);if(a!=null&&b!=null&&b>a)out.push([a,b])}});
  (d.busy||[]).forEach(function(x){if(x.s===s){var a=toMin(x.a),b=toMin(x.b);out.push(a!=null&&b!=null&&b>a?[a,b]:[0,1440])}});
  return out;
}
function freeDuring(u,s,a,b){return !busyOf(u,s).some(function(x){return x[0]<b&&a<x[1]})}
function subtract(base,cuts){var res=base.slice();cuts.forEach(function(c){var n=[];res.forEach(function(r){if(c[1]<=r[0]||c[0]>=r[1]){n.push(r);return}if(c[0]>r[0])n.push([r[0],c[0]]);if(c[1]<r[1])n.push([c[1],r[1]])});res=n});return res.filter(function(r){return r[1]-r[0]>=15})}
function mergeIv(L){L=L.slice().sort(function(a,b){return a[0]-b[0]});var o=[];L.forEach(function(x){if(o.length&&x[0]<=o[o.length-1][1])o[o.length-1][1]=Math.max(o[o.length-1][1],x[1]);else o.push(x.slice())});return o}
function kidsList(){var seen={},out=[];keys(SCH).forEach(function(id){String(SCH[id].kid||"").split(/\s*(?:,|&|\/|\s+y\s+|\s+i\s+|\s+and\s+)\s*/).forEach(function(n){n=n.trim();var k=n.toLowerCase();if(n&&!seen[k]){seen[k]=1;out.push({name:n,school:id,c:KIDC[out.length%KIDC.length]})}})});return out}
function kids(){return kidsList().map(function(k){return k.name})}
function kevOn(ev,s){if(s<ev.s||s>ev.e)return false;return ev.type==="extra"?ev.days.indexOf(wd(s))>-1:true}
function schoolClosed(id,s){return !!(SCH[id]&&SCH[id].events.some(function(e){return e.s<=s&&s<=e.e}))}
function kidDay(k,s){
  var evs=keys(KEV).map(function(id){return KEV[id]}).filter(function(e){return e.kid.toLowerCase()===k.name.toLowerCase()&&kevOn(e,s)});
  var sick=evs.some(function(e){return e.type==="sick"}),cov=[],src=[],sc=SCH[k.school];
  var open=wd(s)<5&&!HS[s]&&!schoolClosed(k.school,s);
  if(open&&!sick){cov.push([toMin(sc&&sc.h1)||540,toMin(sc&&sc.h2)||1020]);src.push(t("cov.school"))}
  if(!sick)evs.forEach(function(e){if(e.type!=="extra"&&e.type!=="casal")return;var a=toMin(e.a),b=toMin(e.b);if(e.type==="casal"){if(a==null)a=540;if(b==null)b=1020}if(a!=null&&b!=null&&b>a){cov.push([a,b]);src.push(e.l||t("type2."+e.type))}});
  var need=subtract([[W0,W1]],cov);
  evs.forEach(function(e){if(e.type==="med"){var a=toMin(e.a),b=toMin(e.b);if(a!=null&&b!=null&&b>a)need.push([a,b])}});
  need=mergeIv(need);
  var par=people().filter(function(p){return p.parent}),gaps=need.slice(),by=[];
  par.forEach(function(p){var bz=busyOf(p.id,s),cov=[];gaps.forEach(function(iv){subtract([iv],bz).forEach(function(c){cov.push(c)})});if(cov.length)by.push({p:p,ivs:mergeIv(cov)});gaps=subtract(gaps,cov)});
  return{kid:k,sick:sick,evs:evs,src:src,gaps:mergeIv(gaps),by:by};
}
function dayNeeds(s){var ks=kidsList();if(!ks.length)return[];var covReq=keys(REQ).some(function(id){var r=REQ[id];return r.status==="covered"&&r.s<=s&&s<=r.e});return ks.map(function(k){var d=kidDay(k,s);if(covReq)d.gaps=[];return d})}
function freeHelpers(s,iv){return people().filter(function(p){return !p.parent&&freeDuring(p.id,s,iv[0],iv[1])})}

/* ---- calendario ---- */
function cellClass(s){
  var w=wd(s),c="d",sty="",a=MV[s]?"mv":ME[s]?"me":"",b=OV[s]?"wv":OE[s]?"we":"";
  if(HS[s]===1)c+=" hol";else if(HS[s]===2)c+=" hol loc";else if(w>=5)c+=" wk";
  else if(a&&b){c+=" both";sty='background:linear-gradient(135deg,var(--'+a+') 50%,var(--'+b+') 50%);'}
  else if(a||b)c+=" "+(a||b);
  var cf=cfrac(s);if(cf===1)c+=" sch";else if(cf>0)c+=" psch";
  if(s===TODAY)c+=" today";
  if(POP[s]){c+=" pop";sty+="--i:"+(POP[s]-1)+";"}
  var rq=RQD[s];if(!rq&&dayNeeds(s).some(function(d){return d.gaps.length}))rq={id:null,ok:false};
  if(rq&&!rq.ok)c+=" need";
  return {c:c,sty:sty?' style="'+sty+'"':"",cf:cf,a:a,b:b,rq:rq};
}
function cellLabel(s,k){
  var x=fmtLong(s);
  if(HS[s]===2)x+=t("cell.loc");
  if(k.a==="mv")x+=t("cell.myVac");else if(k.a==="me")x+=t("cell.myExc");
  if(k.b)x+=t(k.b==="wv"?"cell.oVac":"cell.oExc",{n:otherName()});
  if(k.cf)x+=t("cell.noSchool");
  var cw=carerOf(k);if(cw)x+=", "+REQ[k.rq.id].title+", "+t("sheet.stays",{n:cw});else if(k.rq)x+=(k.rq.id?", "+REQ[k.rq.id].title:"")+t(k.rq.ok?"cell.covered":"cell.open");
  return x;
}
function applyDay(s,kind){
  if(!isParent()){openSheet(s);return false}
  if(!guard())return false;
  kind=kind||MODE;
  if(kind!=="loc"&&!canOff(s)){msg(t("msg.alreadyFree"));return false}
  if(kind==="loc"){if(wd(s)>=5){msg(t("msg.weekday"));return false}var i=CFG.loc.indexOf(s);if(i>-1)CFG.loc.splice(i,1);else{if(CFG.loc.length>=2){msg(t("msg.twoLocal"));return false}CFG.loc.push(s);delete MV[s];delete ME[s];saveMine()}saveCfg();POP[s]=1;return true}
  var set=kind==="mv"?MV:ME,oth=kind==="mv"?ME:MV;if(set[s])delete set[s];else{set[s]=1;delete oth[s]}
  POP[s]=1;saveMine();return true;
}
function cName(id){if(!id)return t("sheet.someone");if(id.indexOf("u:")===0)return nameOf(id.slice(2));return CON[id]?CON[id].name:t("care.deleted")}

/* ---- navegación según papel ---- */
function tabsFor(){return isParent()?["calendario","escuelas","cuidadores","ajustes"]:["calendario","cuidadores","ajustes"]}
function drawNav(){
  var T=tabsFor();if(T.indexOf(TAB)<0&&TAB!=="perfil")TAB="calendario";
  var nOpen=openReqs().length,mine=keys(REQ).filter(function(id){var p=pendingAsk(REQ[id]);return p&&p.c==="u:"+MEID}).length,badge=isParent()?nOpen:mine;
  /* mismo marcado que BottomNav de @relevo/ui: casilla 56px, icono y etiqueta centrados, 4px entre ellos */
  /* iconos del DS (@relevo/ui icon-paths.js), trazo 2, 24px */
  var DSI={"calendario":["M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M4 10h16","M8 3v4","M16 3v4"],"escuelas":["M12 3.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z","M7 21v-5l-2-3 4-2h6l4 2-2 3v5"],"cuidadores":["M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z","M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5","M16 5.5a3 3 0 0 1 0 6","M18 15c2 .5 3 2 3.5 4"],"ajustes":["M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z","M10.3 3.4a1.8 1.8 0 0 1 3.4 0l.3.9a1.8 1.8 0 0 0 2.5 1l.9-.4a1.8 1.8 0 0 1 2.4 2.4l-.4.9a1.8 1.8 0 0 0 1 2.5l.9.3a1.8 1.8 0 0 1 0 3.4l-.9.3a1.8 1.8 0 0 0-1 2.5l.4.9a1.8 1.8 0 0 1-2.4 2.4l-.9-.4a1.8 1.8 0 0 0-2.5 1l-.3.9a1.8 1.8 0 0 1-3.4 0l-.3-.9a1.8 1.8 0 0 0-2.5-1l-.9.4a1.8 1.8 0 0 1-2.4-2.4l.4-.9a1.8 1.8 0 0 0-1-2.5l-.9-.3a1.8 1.8 0 0 1 0-3.4l.9-.3a1.8 1.8 0 0 0 1-2.5l-.4-.9a1.8 1.8 0 0 1 2.4-2.4l.9.4a1.8 1.8 0 0 0 2.5-1z"],"plan":["M8 4h8v3H8z","M6 5.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1","M8 12l2 2 4-4","M8 17h8"]},dsIc=function(k){return '<svg class="rl-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+(DSI[k]||[]).map(function(d){return '<path d="'+d+'"/>'}).join("")+'</svg>'};
  $("nav").innerHTML='<ul class="rl-bnav__list">'+T.map(function(k){var bd=k==="cuidadores"&&badge;return '<li><button type="button" class="rl-bnav__item" data-tab="'+k+'"'+(TAB===k?' aria-current="page"':'')+'><span class="rl-bnav__icon">'+(DSI[k]?dsIc(k):'<span class="ic">'+IC[k]+'</span>')+''+(bd?'<span class="rl-bnav__badge" aria-hidden="true"><span class="rl-cap">'+badge+'</span></span>':'')+'</span><span class="rl-cap rl-bnav__label">'+t("nav."+k)+'</span>'+(bd?'<span class="sr">, '+badge+' '+t("nav.new")+'</span>':'')+'</button></li>'}).join("")+'</ul>';
  $("nav").style.gridTemplateColumns="repeat("+T.length+",1fr)";
  TABS.forEach(function(k){var sec=$("v-"+k);sec.hidden=TAB!==k;if(TAB===k&&ENTER){sec.classList.remove("enter");void sec.offsetWidth;sec.classList.add("enter")}});
  ENTER=false;
  var cal=TAB==="calendario"&&!GATE&&isParent();
  $("dock").hidden=!cal||VIEW!=="month";
  document.body.classList.toggle("cal",cal&&VIEW==="month");
}
function drawAll(){
  if(GATE)return;
  recalc();processAnswers();drawNav();drawAvatars();if(!$("dd").hidden)drawDropdown();
  if(TAB==="calendario"){drawMHead();drawDock();drawMonths()}
  else if(TAB==="escuelas"){drawKids();drawSchools()}
  else if(TAB==="cuidadores"){drawCare();drawAskList();drawReqCards();drawAskNew()}
  else{drawSettings();if(TAB==="perfil")syncPtabs()}
  if(SHEET)renderSheet();
  showIntro();showAskBanner();drawLegend();fabSync();checkJoy();
}

/* ---- agenda de los niños ---- */
var KDAYS=[0,1,2,3,4];
function kevDesc(e){var x;if(e.type==="extra")x=t("kids.every",{d:e.days.map(function(d){return L().days[d]}).join(", ")})+(e.s!==e.e?" · "+fmtR(e.s,e.e):"");else x=fmtR(e.s,e.e);if(e.a)x+=" · "+e.a+(e.b?"–"+e.b:"");return x}
function syncKevForm(){var ty=$("kType").value;$("kDaysWrap").hidden=ty!=="extra";$("kToWrap").hidden=ty==="med";$("kTimes").hidden=ty==="sick";}

/* ---- escuelas (con horario del cole) ---- */
function drawSchools(force){
  var ae=document.activeElement;
  if(!force&&$("schoolList").contains(ae)&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"))return;
  var kk=KIDSEL&&kidByName(KIDSEL),ids=kk?[kk.school].filter(function(x){return SCH[x]}):keys(SCH);
  if(!ids.length){$("schoolList").innerHTML='<div class="card sch-empty">'+emptyArt()+'<h3 class="big" style="font:var(--t-h6)">'+t("sch.emptyT")+'</h3><p class="muted small" style="margin:0">'+t("sch.none")+'</p></div>';return}
  $("schoolList").innerHTML=ids.map(function(id,idx){
    var sc=SCH[id],imp=IMP[id],eid=esc(id),evs=sc.events.slice().sort(function(a,b){return a.s<b.s?-1:1});
    var dn=schoolDays(sc),sub=sc.kid?t("sch.card",{k:esc(sc.kid),d:dn}):t("sch.cardNoKid",{d:dn});
    return '<div class="card" data-sid="'+eid+'" style="--i:'+idx+'">'+
      '<div class="sch-head">'+schoolArt(idx)+'<div><h3>'+esc(sc.name||t("sch.newCard"))+'</h3><p class="muted small">'+sub+'</p></div></div>'+
      '<div class="grid2 stack"><label class="fld">'+t("sch.name")+'<input data-f="name" data-id="'+eid+'" value="'+esc(sc.name)+'"></label>'+
      '<label class="fld">'+t("sch.kids")+'<input data-f="kid" data-id="'+eid+'" value="'+esc(sc.kid)+'" placeholder="'+esc(t("sch.kidsPh"))+'"></label></div>'+
      '<div class="grid2" style="margin-top:var(--s2)"><label class="fld">'+t("sch.h1")+'<input type="time" data-f="h1" data-id="'+eid+'" value="'+esc(sc.h1)+'"></label><label class="fld">'+t("sch.h2")+'<input type="time" data-f="h2" data-id="'+eid+'" value="'+esc(sc.h2)+'"></label></div>'+
      '<div class="row save-row"><button type="button" class="btn pri" data-act="schSave" data-id="'+eid+'" disabled>'+esc(t("sch.saveCh"))+'</button></div>'+
      (evs.length?'<details style="margin-top:var(--s2)"><summary>'+t("sch.periods",{d:dn,n:evs.length})+'</summary><div class="list">'+evs.map(function(ev){return '<div><span>'+fmtR(ev.s,ev.e)+(ev.l?' · '+esc(ev.l):'')+'</span><button class="btn sm ghost" data-act="delEv" data-id="'+eid+'" data-i="'+sc.events.indexOf(ev)+'">'+t("sch.remove")+'</button></div>'}).join("")+'</div></details>':'<p class="small muted" style="margin-top:var(--s2)">'+t("sch.noCal")+'</p>')+
      '<label class="fld" style="margin-top:var(--s2)">'+t(evs.length?"sch.more":"sch.cal")+'<textarea data-draft="'+eid+'" placeholder="'+esc(t("sch.calPh"))+'">'+esc(DRAFT[id]||"")+'</textarea></label>'+
      '<div class="file-row"><button type="button" class="btn sm ghost" data-act="schFile" data-id="'+eid+'">'+IC.upload+t("sch.file")+'</button></div><p class="caption" style="margin:var(--s1) 0 0">'+t("sch.fileHint")+'</p>'+
      '<div class="row"><button class="btn sm pri" data-act="readCal" data-id="'+eid+'">'+t("sch.read")+'</button><button class="btn sm tert danger-t" data-act="delSchool" data-id="'+eid+'" style="margin-left:auto">'+t("sch.del")+'</button></div>'+
      '<p class="small muted" data-status="'+eid+'" aria-live="polite"></p>'+
      (imp&&imp.length?'<div><p class="small" style="font-weight:700">'+t("sch.review")+'</p>'+imp.map(function(ev,i){return '<label class="chk"><input type="checkbox" data-imp="'+eid+'" data-i="'+i+'"'+(ev.on?' checked':'')+'><span>'+fmtR(ev.s,ev.e)+(ev.l?' · '+esc(ev.l):'')+'</span><span class="pill">'+t("type."+ev.t)+'</span></label>'}).join("")+'<div class="row"><button class="btn pri" data-act="saveImp" data-id="'+eid+'">'+t("sch.save")+'</button><button class="btn ghost" data-act="clearImp" data-id="'+eid+'">'+t("sch.discard")+'</button></div></div>':'')+
    '</div>';
  }).join("");
}

/* ---- cuidadores: círculo y peticiones ---- */
function nextContact(r){var asked={};r.asks.forEach(function(a){asked[a.c]=1});return candidates(r).filter(function(id){return !asked[id]})[0]||null}
function drawCare(){
  $("circleCard").innerHTML='<div class="card"><h3>'+t("circle.title")+'</h3><p class="muted small">'+t("circle.lead")+'</p>'+(kidsList().length?circleHtml():'<p class="muted small">'+t("kids.none")+'</p>')+'</div>';requestAnimationFrame(treeLines);
  var cs=$("cSide");if(cs){var cv=cs.value;cs.innerHTML=sideOptions(cv);$("cSideF").hidden=!relRole($("cRole").value)||!people().some(function(p){return p.parent})}
  var cl=conList(),par=isParent();
  $("contacts").innerHTML=cl.length?cl.map(function(id,i){var c=CON[id];return '<div class="contact"><div class="t"><span class="prio'+(i===0?' p1':'')+'">'+esc(t("care.prio",{n:i+1}))+'</span><b>'+esc(c.name)+'</b><span>'+esc(c.role?treeSub(c.role,c.side):c.rel)+(c.role||c.rel?' · ':'')+esc(c.phone)+'</span>'+(par&&relRole(c.role)&&people().some(function(p){return p.parent})?'<select data-cside="'+esc(id)+'" aria-label="'+esc(t("tree.side")+": "+c.name)+'">'+sideOptions(c.side)+'</select>':'')+'</div>'+
      (par?'<button class="ib-sm" data-act="conUp" data-id="'+esc(id)+'" aria-label="'+esc(t("care.up",{n:c.name}))+'"'+(i===0?' disabled':'')+'>'+IC.up+'</button><button class="ib-sm" data-act="conDown" data-id="'+esc(id)+'" aria-label="'+esc(t("care.down",{n:c.name}))+'"'+(i===cl.length-1?' disabled':'')+'>'+IC.down+'</button><button class="ib-sm" data-act="conDel" data-id="'+esc(id)+'" aria-label="'+esc(t("care.del",{n:c.name}))+'">'+IC.x+'</button>':'')+'</div>'}).join(""):
    '<div class="empty" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:var(--s2)">'+img("grandparents","ill-empty")+'<p class="muted small" style="margin:0">'+t("care.noContacts")+'</p></div>';
  ["careNewWrap","contactsH","contactsLead","conCard"].forEach(function(x){var el=$(x);if(el)el.hidden=!par});
  var ids=keys(REQ).filter(function(id){var r=REQ[id];if(r.status==="cancelled")return false;if(par)return true;return r.asks.some(function(a){return a.c==="u:"+MEID})||r.cov==="u:"+MEID});
  ids.sort(function(a,b){var A=REQ[a],B=REQ[b];if((A.status==="open")!==(B.status==="open"))return A.status==="open"?-1:1;return A.s<B.s?-1:1});
  if(!ids.length){$("reqList").innerHTML='<div class="card empty">'+img("babysitter","ill-empty")+'<h3 class="big" style="font:var(--t-h6)">'+t("care.empty")+'</h3><p class="muted small">'+t(par?"care.emptyLead":"care.emptyFam")+'</p></div>';return}
  $("reqList").innerHTML=ids.map(function(id,idx){
    var r=REQ[id],pa=pendingAsk(r),nx=par?nextContact(r):null,eid=esc(id),h='<div class="card'+(r.status==="open"?' hero':'')+'" id="req-'+eid+'" style="--i:'+idx+'">';
    h+='<div class="cardhead"><h3 class="big" style="font:var(--t-h6)">'+esc(r.title)+'</h3><span class="pill '+(r.status==="covered"?'ok':'req')+'">'+t(r.status==="covered"?"care.covered":"care.open")+'</span></div>';
    h+='<p class="muted small" style="margin:0">'+esc(cap(reqWhen(r)))+'</p>';
    if(r.asks.length)h+='<ul class="steps">'+r.asks.map(function(a){return '<li><i class="dot round" style="--c:'+(a.r==="yes"?'var(--ok)':a.r==="no"?'var(--muted)':'var(--req)')+'" aria-hidden="true"></i>'+esc(cName(a.c))+': '+t(a.r==="yes"?"care.can":a.r==="no"?"care.cannot":"care.waiting")+'</li>'}).join("")+'</ul>';
    var del=par?'<button class="btn tert" data-act="reqDel" data-id="'+eid+'">'+t("care.delete")+'</button>':'';
    if(!par){
      if(pa&&pa.c==="u:"+MEID)h+='<p style="margin-top:var(--s3)">'+esc(t("care.askedYou",{n:nameOf(r.by)||t("partner"),k:r.kid||kidLabel()}))+'</p><div class="row"><button class="btn pri" data-act="ansMe" data-v="yes" data-id="'+eid+'">'+IC.check+t("care.can2")+'</button><button class="btn" data-act="ansMe" data-v="no" data-id="'+eid+'">'+t("care.cannot2")+'</button></div>';
    }else if(r.status==="covered")h+='<div class="row"><button class="btn ghost sm" data-act="reqReopen" data-id="'+eid+'">'+t("care.reopen")+'</button>'+del+'</div>';
    else if(pa&&isParent()){h+='<p style="margin-top:var(--s3)">'+esc(t("care.asked",{n:cName(pa.c)}))+'</p><div class="row"><button class="btn pri" data-act="ansYes" data-id="'+eid+'">'+IC.check+t("care.yes")+'</button><button class="btn" data-act="ansNo" data-id="'+eid+'">'+t("care.no")+'</button>'+(pa.c.indexOf("u:")!==0?'<button class="btn tert" data-act="ask" data-id="'+eid+'" data-c="'+esc(pa.c)+'">'+t("care.resend")+'</button>':'')+'</div>'}
    else if(nx)h+='<div class="row">'+(nx.indexOf("u:")===0?'<button class="btn pri wide" data-act="askIn" data-id="'+eid+'" data-c="'+esc(nx)+'">'+IC.plus+esc(t("care.inapp",{n:cName(nx)}))+'</button>':'<button class="btn wa wide" data-act="ask" data-id="'+eid+'" data-c="'+esc(nx)+'">'+IC.wa+esc(t("care.ask",{n:cName(nx)}))+'</button>')+'</div><div class="row" style="margin-top:var(--s2)">'+del+'</div>';
    else h+='<p class="small muted" style="margin-top:var(--s2)">'+t(cl.length?"care.allAsked":"care.addFirst")+'</p><div class="row">'+del+'</div>';
    return h+'</div>';
  }).join("");
}
function waText(r,c){var ti=r.title.charAt(0).toLowerCase()+r.title.slice(1),dflt=r.title===t("req.defTitle",{k:r.kid||kidLabel()});return t(dflt?"wa.msg2":"wa.msg",{n:c.name,k:r.kid||kidLabel(),w:(r.s===r.e?t("v29.onDay",{w:reqWhen(r)}):reqWhen(r)),t:ti,note:r.note?" "+r.note:""})}

/* ---- ajustes: perfil, horario, Google Calendar ---- */
function icsUrl(){return ICS&&CONF.supabaseUrl?CONF.supabaseUrl.replace(/\/$/,"")+"/functions/v1/ics?t="+ICS+"&l="+LANG:""}
function drawSettings(){
  $("banner").innerHTML=remote?'':'<div class="banner">'+t("set.local")+'</div>';
  $("logoutBtn").hidden=!remote;
  var par=isParent(),me=people()[0];
  ["rowTot","rowEmpl","regionCard","clearBtn"].forEach(function(x){$(x).hidden=!par});
  $("profile").innerHTML='<div class="prof"><button type="button" class="av-edit" data-act="photoPick" aria-label="'+esc(t("prof.photo"))+'">'+avHtml(me,"xl")+'<span class="pen" aria-hidden="true">'+IC.pen+'</span></button><div class="prof-t"><b>'+esc(myName())+'</b><span class="muted small">'+esc(treeSub(me.role,MY.side))+'</span><input type="file" accept="image/*" id="photoIn" hidden></div></div>'+
    '<div class="set"><label for="sRole">'+t("prof.role")+'</label><select id="sRole">'+roleOptions(MY.role||(par?"parent":"other"),true)+'</select></div>'+(relRole(MY.role)&&people().some(function(p){return p.parent})?'<div class="set"><label for="sSide">'+t("tree.side")+'</label><select id="sSide">'+sideOptions(MY.side)+'</select></div>':'');
  var sch=MY.sched==null&&par?defWork():(MY.sched||[]);
  $("sched").innerHTML='<h3>'+t("sched.title")+'</h3><p class="muted small">'+t("sched.lead")+'</p>'+
    (MY.sched==null&&par?'<p class="small muted">'+t("sched.default")+'</p>':'')+
    sch.map(function(x,i){return '<div class="sched-row" data-row="'+i+'"><div class="days" role="group" aria-label="'+esc(t("sched.days"))+'">'+[0,1,2,3,4,5,6].map(function(d){return '<button type="button" class="daytog" data-sday="'+i+'|'+d+'" aria-pressed="'+((x.days||[]).indexOf(d)>-1)+'" aria-label="'+esc(L().daysLong[d])+'">'+L().dayLetters[d]+'</button>'}).join("")+'</div>'+
      '<div class="grid3"><label class="fld">'+t("sched.from")+'<input type="time" data-sf="a" data-i="'+i+'" value="'+esc(x.a)+'"></label><label class="fld">'+t("sched.to")+'<input type="time" data-sf="b" data-i="'+i+'" value="'+esc(x.b)+'"></label><label class="fld">'+t("sched.label")+'<input data-sf="l" data-i="'+i+'" value="'+esc(x.l)+'" placeholder="'+esc(t("sched.labelPh"))+'"></label></div>'+
      '<button class="btn ghost sm" data-act="schedDel" data-i="'+i+'">'+t("sched.del")+'</button></div>'}).join("")+
    '<button class="btn ghost sm" data-act="schedAdd">'+t("sched.add")+'</button>'+
    '<h3 style="margin-top:var(--s4)">'+t("busy.title")+'</h3>'+((MY.busy||[]).length?(MY.busy||[]).map(function(x,i){return '<div class="contact"><div class="t"><b>'+esc(x.l||t("busy.busy"))+'</b><span>'+esc(fmtLong(x.s)+(x.a?" · "+x.a+(x.b?"–"+x.b:""):" · "+t("busy.allDay")))+'</span></div><button class="ib-sm" data-act="busyDel" data-i="'+i+'" aria-label="'+esc(t("sched.del"))+'">'+IC.x+'</button></div>'}).join(""):'<p class="small muted">'+t("busy.none")+'</p>')+
    '<details><summary>'+t("busy.add")+'</summary><form class="form" id="busyForm"><div class="grid3"><label class="fld">'+t("busy.date")+'<input type="date" id="bD" required min=(YEAR+"-01-01") max=(YEAR+"-12-31")></label><label class="fld">'+t("sched.from")+'<input type="time" id="bA"></label><label class="fld">'+t("sched.to")+'<input type="time" id="bB"></label></div><label class="fld">'+t("sched.label")+'<input id="bL" maxlength="40" placeholder="'+esc(t("busy.labelPh"))+'"></label><button class="btn pri" type="submit">'+t("busy.save")+'</button></form></details>';
  var o=other();
  $("partner").innerHTML='<h3>'+t("set.family")+'</h3>'+(!remote?'<p class="muted small">'+t("set.noSync")+'</p>':
    (par?(o?'<p>'+t("set.joined",{n:esc(otherName())})+'</p>':'<p class="muted small">'+t("set.askJoin")+'</p>'):'')+
    '<p class="muted small">'+t("set.askFam")+'</p><div class="code" aria-label="'+esc(t("set.codeLabel"))+'">'+esc(FAM)+'</div>'+
    '<div class="row"><button class="btn wide" data-act="copyCode">'+t("set.copy")+'</button></div>'+(par?'':'<p class="small muted">'+t("fam.lead")+'</p>')+membersHtml(par));
  var u=icsUrl();
  $("gcal").innerHTML='<h3>'+t("gcal.title")+'</h3><p class="muted small">'+t("gcal.lead")+'</p>'+(!remote?'<p class="muted small">'+t("set.noSync")+'</p>':
    (u?'<div class="code" style="font-size:.75rem;letter-spacing:0;word-break:break-all;text-align:left;font-family:var(--f-body);font-weight:500">'+esc(u)+'</div><div class="row"><a class="btn pri" href="https://calendar.google.com/calendar/render?cid='+encodeURIComponent(u.replace(/^https:/,"webcal:"))+'" target="_blank" rel="noopener">'+t("gcal.open")+'</a><button class="btn ghost" data-act="gcalCopy">'+t("gcal.copy")+'</button></div><p class="small muted">'+t("gcal.steps")+'</p>'+(par?'<button class="btn ghost sm" data-act="gcalNew">'+t("gcal.renew")+'</button>':''):
     (par?'<div class="row"><button class="btn pri" data-act="gcalNew">'+t("gcal.create")+'</button></div>':'<p class="small muted">'+t("gcal.askParent")+'</p>'))+'<p class="small muted">'+t("gcal.needFn")+'</p>');
  if(!$("ginUrl"))$("gcal").insertAdjacentHTML("beforeend",gcalImportHtml());
  if(!$("onbAgainBtn"))$("clearBtn").insertAdjacentHTML("beforebegin",'<button class="btn ghost" data-act="onbAgain" id="onbAgainBtn">'+t("onb2.again")+'</button>');
  restoreAcc();
  if(($("v-ajustes").contains(document.activeElement)||$("v-perfil").contains(document.activeElement))&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  $("sName").value=MY.name;$("sTot").value=MY.total;$("sEmpl").value=MY.empl;
  $("sCcaa").value=CFG.ccaa;$("sMuni").value=CFG.municipio;$("theme").value=lget("vac27-theme")||"auto";$("sLang").value=LANG;
}
function setRole(r){
  if(remote&&isParentRole(r)&&ROLE!=="parent"){MY.role=r;saveMine();drawAll();msg(t("msg.askAccess"));return}
  MY.role=r;var kind=isParentRole(r)?"parent":"family";
  if(remote&&kind!==ROLE){ROLE=kind;lset("vac27-role-"+MEID,ROLE);sb.from("members").update({role:kind}).eq("user_id",MEID).then(function(x){if(x.error)msg(t("msg.saveErr"))})}
  else if(!remote)ROLE="parent";
  saveMine();drawAll();
}

/* ---- bienvenida (con papel) ---- */
function autoPlan(){
  if(AUTO||!canWrite||!isParent()||MY.planned||mvY().length||!NS)return;
  AUTO=true;recalc();
  var add=computeVac();if(!add.length)return;
  add.forEach(function(s){MV[s]=1});MY.planned=true;saveMine();
  popDays(add);drawAll();
  msg(t("msg.planAdded",{n:add.length}),undo(function(){add.forEach(function(s){delete MV[s]});saveMine();drawAll()}));
}

/* ---- acceso: papel en la familia ---- */
async function afterLogin(user){
  USER=user;MEID=user.id;
  var cached=lget("vac27-fam-"+user.id);
  if(cached){FAM=cached;ROLE=lget("vac27-role-"+user.id)||"parent";startSync();refreshRole();return}
  var r=await sb.from("members").select("family_id,role").eq("user_id",user.id).maybeSingle();
  if(r.error){showGate("login",t("gate.conn"));return}
  if(r.data){FAM=r.data.family_id;ROLE=r.data.role==="family"?"family":"parent";lset("vac27-fam-"+user.id,FAM);lset("vac27-role-"+user.id,ROLE);startSync()}else showGate("family");
}
async function refreshRole(){try{var r=await sb.from("members").select("role").eq("user_id",MEID).maybeSingle();if(r.data){var k=r.data.role==="family"?"family":"parent";if(k!==ROLE){ROLE=k;lset("vac27-role-"+MEID,k);drawAll()}}}catch(e){}}
async function startSync(fresh,writeMe){
  setTimeout(loadMembers,0);setTimeout(pushInit,1500);
  remote=true;
  if(!fresh)cacheLoad();
  hideGate();
  var r=await sb.from("docs").select("path,data").eq("family_id",FAM);
  if(r.error){msg(navigator.onLine===false?t("msg.offline"):t("msg.loadErr"),{label:t("msg.retry"),fn:function(){startSync(fresh,writeMe)}});if(!RETRY_ON){RETRY_ON=true;window.addEventListener("online",function(){RETRY_ON=false;startSync(fresh,writeMe)},{once:true})}return}
  if(!fresh){var keep={};keys(PEND).forEach(function(p){keep[p]=1});SCH={};PPL={};CON={};REQ={};KEV={};PRIV={};if(!keep["family/config"])CFG=normCfg(null);
    r.data.forEach(function(row){applyDoc(row.path,row.data,false)});}
  if(!PPL[MEID]||writeMe)saveMine();
  cacheSave();drawAll();schedulePhotos();maybeOnb();if(ONB==null){autoPlan();tipOnce()}
  if(CHAN)sb.removeChannel(CHAN);
  CHAN=sb.channel("docs-"+FAM).on("postgres_changes",{event:"*",schema:"public",table:"docs",filter:"family_id=eq."+FAM},function(p){
    var row=p.eventType==="DELETE"?p.old:p.new;if(!row||!row.path)return;
    applyDoc(row.path,row.data,p.eventType==="DELETE");cacheSave();drawAll();
  }).subscribe();
}

/* ---- eventos nuevos ---- */
document.addEventListener("click",function(e){
  var a=e.target.closest("[data-act]");if(!a)return;var act=a.dataset.act,id=a.dataset.id;
  if(act==="ansYes"||act==="ansNo"){e.stopImmediatePropagation();if(!guard())return;var R=REQ[id],pa=pendingAsk(R);if(!pa)return;pa.r=act==="ansYes"?"yes":"no";
    if(pa.r==="yes"){R.status="covered";R.cov=pa.c;vib([10,40,10]);notice(t("msg.stays",{n:cName(pa.c),k:R.kid||kidLabel()}))}else{var nx=nextContact(R);notice(nx?t("msg.next",{n:cName(nx)}):t("msg.noMore"))}
    saveReq(id);drawAll();if(pa.r==="yes")sendCal(id)}
},true);
document.addEventListener("click",async function(e){
  var nd=e.target.closest("[data-node]");if(nd){var pr=nd.dataset.node.split("|");msg(pr[0]+(pr[1]?" · "+pr[1]:""));return}
  var kd=e.target.closest("[data-kday]");if(kd){var d=+kd.dataset.kday,i=KDAYS.indexOf(d);if(i>-1)KDAYS.splice(i,1);else KDAYS.push(d);kd.setAttribute("aria-pressed",String(i<0));return}
  var sd=e.target.closest("[data-sday]");if(sd){var p=sd.dataset.sday.split("|"),ri=+p[0],dd=+p[1];if(MY.sched==null)MY.sched=defWork();var row=MY.sched[ri];if(!row)return;var j=row.days.indexOf(dd);if(j>-1)row.days.splice(j,1);else row.days.push(dd);row.days.sort();saveMine();drawSettings();return}
  var a=e.target.closest("[data-act]");if(!a)return;var act=a.dataset.act,id=a.dataset.id;
  if(act==="needReq"){var s=a.dataset.s,k=a.dataset.k,rid=uid();REQ[rid]=normReq({title:t("need.reqTitle",{k:k}),kid:k,s:s,e:s,t1:a.dataset.a,t2:a.dataset.b,by:MEID,status:"open",asks:[]});saveReq(rid);closeSheet();goTab("cuidadores");var c0=$("req-"+rid);if(c0)c0.scrollIntoView({block:"center"})}
  else if(act==="askIn"){if(!guard())return;var R=REQ[id];if(!R)return;R.asks.push({c:a.dataset.c,at:new Date().toISOString(),r:"pending"});saveReq(id);drawAll();notice(t("msg.askedIn",{n:cName(a.dataset.c)}))}
  else if(act==="ansMe"){var R2=REQ[id];if(!R2)return;var pa=null;R2.asks.forEach(function(x){if(x.c==="u:"+MEID&&x.r==="pending")pa=x});if(!pa)return;pa.r=a.dataset.v;if(pa.r==="yes"){R2.status="covered";R2.cov="u:"+MEID;vib([10,40,10])}saveReq(id);drawAll();msg(t(pa.r==="yes"?"msg.thanks":"msg.declined"))}
  else if(act==="kevDel"){var old=KEV[id];delete KEV[id];delDoc("kidev/"+id);drawAll();msg(t("msg.kevDel"),undo(function(){KEV[id]=old;saveKev(id);drawAll()}))}
  else if(act==="schedAdd"){if(MY.sched==null)MY.sched=defWork();MY.sched.push({days:[0,1,2,3,4],a:"09:00",b:"14:00",l:""});saveMine();drawSettings()}
  else if(act==="schedDel"){if(MY.sched==null)MY.sched=defWork();MY.sched.splice(+a.dataset.i,1);saveMine();drawSettings()}
  else if(act==="busyDel"){MY.busy.splice(+a.dataset.i,1);saveMine();drawSettings()}
  else if(act==="gcalNew"){var A="abcdefghijkmnpqrstuvwxyz23456789",b=new Uint8Array(28),tk="";crypto.getRandomValues(b);for(var q=0;q<28;q++)tk+=A[b[q]%A.length];ICS=tk;put("family/ics",{token:tk});drawSettings();msg(t("gcal.created"))}
  else if(act==="gcalCopy")copy(icsUrl());
  else if(act==="photoPick")$("photoIn").click();
  else if(act==="conAdd"){var f=$("cForm"),open=f.hidden;f.hidden=!open;a.setAttribute("aria-expanded",String(open));if(open)$("cName").focus()}
  else if(act==="conCancel"){$("cForm").hidden=true;$("cForm").reset();var ab=$("cAddBtn");ab.setAttribute("aria-expanded","false");ab.focus()}
  else if(act==="setAccess")setAccess(a.dataset.u,a.dataset.v);
  else if(act==="schFile"){FILE_SID=id;$("schFileIn").value="";$("schFileIn").click()}
});
document.addEventListener("change",function(e){
  var x=e.target;
  if(x.id==="photoIn"&&x.files&&x.files[0])setPhoto(x.files[0]);
  else if(x.id==="sRole")setRole(x.value);
  else if(x.id==="sSide"){MY.side=x.value;saveMine();drawAll()}
  else if(x.id==="cRole")$("cSideF").hidden=!relRole(x.value);
  else if(x.dataset&&x.dataset.cside&&CON[x.dataset.cside]){if(!guard())return;CON[x.dataset.cside].side=x.value;saveCon(x.dataset.cside);drawAll()}
  else if(x.id==="schFileIn"&&x.files&&x.files[0])readCalFile(FILE_SID,x.files[0]);
  else if(x.id==="kType")syncKevForm();
  else if(x.dataset&&x.dataset.sf){if(MY.sched==null)MY.sched=defWork();var row=MY.sched[+x.dataset.i];if(row){row[x.dataset.sf]=x.value;saveMine()}}
});
document.addEventListener("submit",function(e){
  var f=e.target.id;
  if(f==="kevForm"){e.preventDefault();e.stopImmediatePropagation();if(!guard())return;var ty=$("kType").value,s=$("kFrom").value,en=ty==="med"?s:($("kTo").value||s);if(!isDate(s)){msg(t("msg.needDate"));return}if(ty==="extra"&&!KDAYS.length){msg(t("msg.needDays"));return}if(en<s)en=s;
    var id=uid();KEV[id]=normKev({kid:$("kKid").value,type:ty,s:s,e:ty==="extra"&&!$("kTo").value?(YEAR+"-12-31"):en,days:ty==="extra"?KDAYS.slice():[],a:ty==="sick"?"":$("kA").value,b:ty==="sick"?"":$("kB").value,l:$("kL").value.trim()});saveKev(id);e.target.reset();syncKevForm();$("kevNew").open=false;drawAll();msg(t("msg.kevSaved"))}
  else if(f==="busyForm"){e.preventDefault();e.stopImmediatePropagation();var d=$("bD").value;if(!isDate(d)){msg(t("msg.needDate"));return}MY.busy=MY.busy||[];MY.busy.push({s:d,a:$("bA").value,b:$("bB").value,l:$("bL").value.trim()});MY.busy.sort(function(a,b){return a.s<b.s?-1:1});saveMine();drawSettings();msg(t("msg.busySaved"))}
},true);

function setDay(s,add){if(!isParent()||!canOff(s))return false;var set=paintSet(),oth=MODE==="mv"?ME:MV;if(add){if(set[s])return false;set[s]=1;delete oth[s]}else{if(!set[s])return false;delete set[s]}POP[s]=1;return true}

/* ==================== Mejoras de la crítica de diseño ==================== */
/* Un único cálculo de "sin cubrir": el mismo que pinta los puntos del calendario */
function uncoveredDays(){
  if(!kidsList().length)return gapsNow0();
  var out=[];D.forEach(function(d){var s=d.s;if(!workday(s))return;if(dayNeeds(s).some(function(x){return x.gaps.length}))out.push(s)});return out;
}
function gapsNow0(){var g=[];D.forEach(function(d){var s=d.s;if(workday(s)&&cfrac(s)>0&&!offMine(s)&&!offOther(s))g.push(s)});return g}
function gapsNow(){return uncoveredDays()}
function whoCard(){
  var o=other(),y=0,x=0,kk=kidsList().length>0;
  D.forEach(function(d){var s=d.s;if(!workday(s)||cfrac(s)===0)return;y++;if(kk?!dayNeeds(s).some(function(n){return n.gaps.length}):(offMine(s)||offOther(s)))x++});
  return '<div class="card" style="--i:0"><div class="who">'+
    '<div style="--i:0"><span>'+esc(String(myName()).trim().split(/\s+/)[0])+'</span><b>'+mvY().length+'/'+MY.total+'</b><span>'+t("plan.vac",{n:meY().length})+'</span></div>'+
    '<div style="--i:1"><span>'+esc(o?otherName():t("partner"))+'</span><b>'+(o?keys(OV).length+'/'+(o.total==null?"?":o.total):"—")+'</b><span>'+(o?t("plan.vac",{n:keys(OE).length}):t("plan.notJoined"))+'</span></div>'+
    '<div style="--i:2"><span>'+t("plan.covered")+'</span><b>'+(y?x+'/'+y:"—")+'</b><span>'+t("plan.workdays")+'</span></div></div></div>';
}

/* Círculo de cuidado: cada anillo reparte a su gente por ángulo y sin solaparse */
/* Árbol familiar: abuelos arriba, padres y tíos en medio (cada uno en su lado), niños abajo.
   Aparece por generaciones la primera vez; quien se une a la familia se marca como «Nuevo». */
function circleHtml(){
  var ks=kidsList(),ps=people(),O={father:0,parent:1,mother:2};
  var par=ps.filter(function(p){return p.parent&&isParentRole(p.role)}).slice(0,2).sort(function(a,b){return O[a.role]-O[b.role]});
  var sides=par.map(function(p){return "u:"+p.id});
  var all=ps.filter(function(p){return par.indexOf(p)<0}).map(function(p){var d=p.doc||{};return{id:"u:"+p.id,name:p.name,role:p.role,side:p.me?(MY.side||""):memberSide(p.id),av:avHtml(p),reg:true}})
    .concat(conList().map(function(id){var c=CON[id];return{id:id,name:c.name,role:c.role||"other",side:c.side||"",av:'<span class="av contact-av" aria-hidden="true">'+esc(initials(c.name))+'</span>',reg:false}}));
  var G={},U={},rest=[];sides.forEach(function(sd){G[sd]=[];U[sd]=[]});
  all.forEach(function(x){if(relRole(x.role)&&G[x.side])(x.role==="grandma"||x.role==="grandpa"?G:U)[x.side].push(x);else rest.push(x)});
  var seen=treeSeen(),first=!seen,idx=0;
  function node(x,gen,cls){
    var nw=!first&&x.reg&&x.id.indexOf("u:")===0&&!seen[x.id];if(nw)TREE_NEW[x.id]=1;nw=nw||TREE_NEW[x.id];
    var sub=x.sub||treeSub(x.role,x.side);
    return '<button type="button" class="tnode'+(cls?' '+cls:'')+(x.reg?'':' guest')+(nw?' is-new':'')+'" data-node="'+esc(x.name)+'|'+esc(sub)+'" style="--g:'+gen+';--i:'+(idx++)+'" aria-label="'+esc(x.name+", "+sub+(nw?", "+t("tree.new"):""))+'">'+x.av+
      '<span class="cn" aria-hidden="true">'+esc(x.name)+'</span><span class="rl" aria-hidden="true">'+esc(sub)+'</span>'+(nw?'<span class="new-tag" aria-hidden="true">'+t("tree.new")+'</span>':'')+'</button>'}
  var two=sides.length===2,h='<div class="tree'+(TREE_ANIM?' reveal':'')+'" id="tree" role="group" aria-label="'+esc(t("circle.title"))+'"><svg class="tlines" aria-hidden="true"><path/></svg>';
  if(sides.some(function(sd){return G[sd].length}))h+='<div class="gen g3'+(two?'':' solo')+'">'+sides.map(function(sd,k){return '<div class="side '+(k?'b':'a')+'" data-gp="'+esc(sd)+'">'+G[sd].map(function(x){return node(x,3)}).join("")+'</div>'}).join("")+'</div>';
  h+='<div class="gen g2'+(two?'':' solo')+'">'+par.map(function(p,k){var sd="u:"+p.id;return '<div class="side '+(k?'b':'a')+'" data-sib="'+esc(sd)+'">'+node({id:sd,name:p.name,role:p.role,sub:roleName(p.role),av:avHtml(p),reg:true},1,"par").replace('class="tnode','data-par="'+esc(sd)+'" class="tnode')+U[sd].map(function(x){return node(x,2)}).join("")+'</div>'}).join("")+'</div>';
  h+='<div class="gen kids">'+ks.map(function(k){return node({id:"k:"+k.name,name:k.name,sub:t("circle.kid"),av:kidAv(k,"lg"),reg:true},0,"kid").replace('class="tnode','data-kidn="1" class="tnode')}).join("")+'</div></div>';
  if(rest.length)h+='<div class="tree-others"><h4>'+t("tree.others")+'</h4><div class="side">'+rest.map(function(x){return node(x,4)}).join("")+'</div></div>';
  h+='<div class="tree-leg"><span><i></i>'+t("tree.reg")+'</span><span><i class="g"></i>'+t("tree.guest")+'</span></div>';
  var nowSeen={};all.forEach(function(x){if(x.reg)nowSeen[x.id]=1});par.forEach(function(p){nowSeen["u:"+p.id]=1});lset("relevo-tree-"+FAM,JSON.stringify(nowSeen));
  TREE_ANIM=false;
  var list=par.map(function(p){return p.name+" ("+roleName(p.role)+")"}).concat(all.map(function(x){return x.name+" ("+treeSub(x.role,x.side)+")"}));
  return h+'<p class="sr">'+esc(t("circle.sr",{k:ks.map(function(k){return k.name}).join(", "),l:list.join(", ")}))+'</p>';
}

function treeSeen(){try{var j=lget("relevo-tree-"+FAM);return j?JSON.parse(j):null}catch(e){return null}}
function relRole(r){return r==="grandma"||r==="grandpa"||r==="aunt"||r==="uncle"}
function sideName(sd){var p=people().filter(function(x){return x.parent&&"u:"+x.id===sd})[0];return p?p.name:""}
function sideOptions(sel){return '<option value="">'+esc(t("tree.noSide"))+'</option>'+people().filter(function(p){return p.parent}).map(function(p){var v="u:"+p.id;return '<option value="'+esc(v)+'"'+(v===sel?' selected':'')+'>'+esc(t("tree.sideOf",{n:p.name}))+'</option>'}).join("")}
function treeSub(role,sd){var n=sd&&relRole(role)?sideName(sd):"";return roleName(role)+(n?" "+t("tree.of",{n:n}):"")}
/* Líneas: se miden con offsets (no les afecta la animación de escala) */
function treeLines(){
  var tr=$("tree");if(!tr||!tr.offsetWidth)return;
  function pos(el){var a=el.querySelector(".av"),x=0,y=0,n=a;while(n&&n!==tr){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x:x+a.offsetWidth/2,t:y,b:y+a.offsetHeight,m:y+a.offsetHeight/2}}
  function all(q){return [].map.call(tr.querySelectorAll(q),pos)}
  var d="",G=8,P=all("[data-par]"),K=all("[data-kidn]");
  function bracket(top,xs,yTop){var by=top-G*2,lo=Math.min.apply(null,xs),hi=Math.max.apply(null,xs);d+="M"+lo+" "+by+"H"+hi;return by}
  if(P.length===2)d+="M"+P[0].x+" "+P[0].m+"H"+P[1].x;
  if(K.length&&P.length){var mx=P.length===2?(P[0].x+P[1].x)/2:P[0].x,sy=P.length===2?P[0].m:P[0].b,ky=K[0].t-G*2;
    d+="M"+mx+" "+sy+"V"+ky;d+="M"+Math.min(mx,Math.min.apply(null,K.map(function(k){return k.x})))+" "+ky+"H"+Math.max(mx,Math.max.apply(null,K.map(function(k){return k.x})));
    K.forEach(function(k){d+="M"+k.x+" "+ky+"V"+k.t})}
  [].forEach.call(tr.querySelectorAll("[data-sib]"),function(sideEl){
    var sd=sideEl.dataset.sib,mem=[].map.call(sideEl.querySelectorAll(".tnode"),pos);if(!mem.length)return;
    var gpEl=tr.querySelector('[data-gp="'+sd+'"]'),gp=gpEl?[].map.call(gpEl.querySelectorAll(".tnode"),pos):[];
    if(mem.length<2&&!gp.length)return;
    var top=Math.min.apply(null,mem.map(function(m){return m.t})),by=top-G*2,xs=mem.map(function(m){return m.x});
    if(gp.length){var gx=gp.length>1?(gp[0].x+gp[gp.length-1].x)/2:gp[0].x,gy=gp.length>1?gp[0].m:gp[0].b;
      if(gp.length>1)d+="M"+gp[0].x+" "+gp[0].m+"H"+gp[gp.length-1].x;d+="M"+gx+" "+gy+"V"+by;xs.push(gx)}
    d+="M"+Math.min.apply(null,xs)+" "+by+"H"+Math.max.apply(null,xs);
    mem.forEach(function(m){d+="M"+m.x+" "+by+"V"+m.t});
  });
  var svg=tr.querySelector(".tlines"),p=svg.querySelector("path");svg.setAttribute("width",tr.offsetWidth);svg.setAttribute("height",tr.offsetHeight);p.setAttribute("d",d);p.setAttribute("pathLength","1");
}
window.addEventListener("resize",function(){requestAnimationFrame(treeLines)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){requestAnimationFrame(treeLines)});


/* Hijos: se dan de alta primero; la agenda y las escuelas cuelgan de ellos */

/* Ficha del día: lo importante arriba, los adultos plegados y cierre en la cabecera */
function renderSheet(){
  var s=SHEET;if(!s)return;
  var f=[],cs=closedSchools(s);
  if(HS[s]===1)f.push(['var(--hol)','',t("sheet.hol")]);else if(HS[s]===2)f.push(['var(--hol)','',t("sheet.loc")]);
  else if(wd(s)>=5)f.push(['var(--line)','',t("sheet.wk")]);
  if(cs.length)cs.forEach(function(x){f.push(['var(--sch)','bar',t("sheet.noSchool")+(x.sc.kid?t("sheet.for",{k:x.sc.kid}):'')+' · '+(x.sc.name||t("sheet.school"))+(x.ev.l?' ('+x.ev.l+')':'')])});
  var st=function(u){var b=busyOf(u,s),d=personDoc(u)||{};if((d.mv||[]).indexOf(s)>-1)return t("sheet.vac");if((d.me||[]).indexOf(s)>-1)return t("sheet.exc");if(!b.length)return t("sheet.free");return t("sheet.busy",{h:b.map(ivTxt).join(", ")})};
  people().forEach(function(p){var d=p.doc||{},v=(d.mv||[]).indexOf(s)>-1,e=(d.me||[]).indexOf(s)>-1;f.push([v?p.c:e?'var(--me)':'var(--surface-2)',e?'ex':'',p.name+': '+st(p.id)])});
  var rqs=keys(REQ).filter(function(id){var r=REQ[id];return r.status!=="cancelled"&&r.s<=s&&s<=r.e});
  rqs.forEach(function(id){var r=REQ[id];f.push([r.status==="covered"?'var(--ok)':'var(--req)','round',r.title+' · '+(r.status==="covered"?t("sheet.stays",{n:cName(r.cov)}):t("sheet.open"))])});
  var dn=dayNeeds(s),kh='',firstGap=null;
  dn.forEach(function(d){
    var line;
    if(d.gaps.length){if(!firstGap)firstGap={k:d.kid.name,iv:d.gaps[0]};var fr=freeHelpers(s,d.gaps[0]).map(function(p){return p.name});line='<b>'+esc(d.kid.name)+'</b>: '+esc(t("need.slot",{h:d.gaps.map(ivTxt).join(", ")}))+(d.sick?' · '+esc(t("cov.sick")):'')+'<br><span class="muted small">'+esc(fr.length?t("need.free",{n:fr.join(", ")}):t("need.askOut"))+'</span>'}
    else{var parts=d.src.slice();d.by.forEach(function(x){parts.push((x.p.me?t("cov.you"):t("cov.with",{n:x.p.name}))+" "+x.ivs.map(ivTxt).join(", "))});line='<b>'+esc(d.kid.name)+'</b>: '+esc(d.sick?t("cov.sick")+" · ":"")+esc(parts.join(" · ")||t("need.ok"))}
    kh+='<div class="kidline"><i class="dot round" style="--c:'+(d.gaps.length?'var(--req)':'var(--ok)')+'" aria-hidden="true"></i><span>'+line+'</span></div>';
  });
  var wk=canOff(s)&&isParent(),wkd=wd(s)<5;
  var main=rqs.length?'<button class="btn pri wide" data-sheet="goreq" data-id="'+esc(rqs[0])+'">'+esc(t("sheet.see",{t:REQ[rqs[0]].title}))+'</button>':(isParent()&&firstGap?'<button class="btn pri wide" data-act="needReq" data-s="'+s+'" data-k="'+esc(firstGap.k)+'" data-a="'+fromMin(firstGap.iv[0])+'" data-b="'+fromMin(firstGap.iv[1])+'">'+IC.plus+esc(t("need.ask",{k:firstGap.k}))+'</button>':(isParent()?'<button class="btn wide" data-sheet="newreq">'+IC.plus+t("sheet.need")+'</button>':''));
  $("sheet").innerHTML='<div class="grab" aria-hidden="true"></div><div class="sheet-top"><h2 id="shTitle">'+esc(cap(fmtLong(s)))+'</h2><button class="ib-sm" data-sheet="close" aria-label="'+esc(t("sheet.close"))+'">'+IC.x+'</button></div>'+
    (kh?'<div class="facts">'+kh+'</div>':'')+
    (main?'<div class="row" style="margin:var(--s3) 0 0">'+main+'</div>':'')+
    '<details class="adults"><summary>'+t("sheet.adults")+'</summary><div class="facts">'+f.map(function(x){return '<div><i class="dot '+x[1]+'" style="--c:'+x[0]+'" aria-hidden="true"></i><span>'+esc(x[2])+'</span></div>'}).join("")+'</div></details>'+
    (wk?'<div class="acts"><button class="btn" data-sheet="mv" aria-pressed="'+!!MV[s]+'"><i class="lk ln me" aria-hidden="true"></i>'+t("mode.mv")+'</button><button class="btn" data-sheet="me" aria-pressed="'+!!ME[s]+'"><i class="lk ln me ex" aria-hidden="true"></i>'+t("mode.me")+'</button>'+(wkd?'<button class="btn" data-sheet="loc" aria-pressed="'+(HS[s]===2)+'"><i class="lk ln hol" aria-hidden="true"></i>'+t("sheet.loc")+'</button>':'')+'</div>':'');
}

/* Excedencia: se enseña el coste y se pide confirmación antes de aplicar */
document.addEventListener("click",function(e){
  var a=e.target.closest('[data-act="applyExc"]');if(!a)return;
  if(a.dataset.ok){return}
  e.stopImmediatePropagation();e.preventDefault();
  var n=LASTE.length,m=0,box=document.createElement("div");box.className="confirm";box.setAttribute("role","alertdialog");
  box.innerHTML='<p>'+esc(m>0?t("exc.confirm",{n:n,m:money(m)}):t("exc.confirm0",{n:n}))+'</p><div class="row" style="margin-top:var(--s2)"><button class="btn pri" data-act="applyExc" data-ok="1">'+t("exc.yes")+'</button><button class="btn ghost" data-act="excNo">'+t("exc.no")+'</button></div>';
  var row=a.closest(".row");if(row){row.hidden=true;row.parentNode.insertBefore(box,row.nextSibling);box.querySelector("button").focus()}
},true);
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="excNo"]');if(!a)return;var box=a.closest(".confirm"),row=box.previousSibling;box.remove();if(row&&row.hidden)row.hidden=false});


/* Ajustes en secciones plegables */
document.addEventListener("toggle",function(e){var d=e.target;if(d.classList&&d.classList.contains("acc")&&d.open)lset("relevo-acc-"+d.dataset.acc,"1");else if(d.classList&&d.classList.contains("acc"))try{localStorage.removeItem("relevo-acc-"+d.dataset.acc)}catch(x){}},true);
function restoreAcc(){[].forEach.call(document.querySelectorAll("details.acc"),function(d){if(lget("relevo-acc-"+d.dataset.acc)==="1")d.open=true})}

/* ---- Calendarios escolares desde imagen o PDF: se lee en el propio móvil (pdf.js + Tesseract), sin servicios de IA ---- */
var FILE_SID=null,PDFJS="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/",TESS="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
function loadScript(src){return new Promise(function(res,rej){var x=document.createElement("script");x.src=src;x.onload=res;x.onerror=function(){rej(new Error("load"))};document.head.appendChild(x)})}
async function ocrImage(src,id){
  if(!window.Tesseract)await loadScript(TESS);
  var langs=LANG==="ca"?"cat+spa":LANG==="en"?"eng+spa":"spa+cat";
  var r=await Tesseract.recognize(src,langs,{logger:function(m){if(m.status==="recognizing text")setStatus(id,t("sch.ocr",{p:Math.round(m.progress*100)}))}});
  return (r&&r.data&&r.data.text)||"";
}
async function pdfText(file,id){
  if(!window.pdfjsLib)await loadScript(PDFJS+"pdf.min.js");
  pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+"pdf.worker.min.js";
  var doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise,out="";
  for(var p=1;p<=Math.min(doc.numPages,6);p++){
    var pg=await doc.getPage(p),tc=await pg.getTextContent(),txt="",lastY=null;
    tc.items.forEach(function(it){var y=Math.round(it.transform[5]);if(lastY!==null&&Math.abs(y-lastY)>3)txt+="\n";else if(txt&&!/\s$/.test(txt))txt+=" ";txt+=it.str;lastY=y});
    if(txt.replace(/\s/g,"").length<40){/* PDF escaneado: se pinta la página y se reconoce como imagen */
      var vp=pg.getViewport({scale:2}),cv=document.createElement("canvas");cv.width=vp.width;cv.height=vp.height;
      await pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise;txt=await ocrImage(cv,id)}
    out+=txt+"\n";
  }
  return out;
}
async function readCalFile(id,file){
  if(!id||!SCH[id])return;if(CAL_BUSY){msg(t("sch.busy"));return}
  if(file.size>20*1024*1024){setStatus(id,t("sch.tooBig"));return}
  if(!/^image\/|pdf$/i.test(file.type||"")&&!/\.pdf$/i.test(file.name)){setStatus(id,t("sch.badType"));return}
  CAL_BUSY=true;setStatus(id,t("sch.reading"));
  try{
    var txt=(/pdf$/i.test(file.type)||/\.pdf$/i.test(file.name))?await pdfText(file,id):await ocrImage(file,id);
    DRAFT[id]=((DRAFT[id]||"")+"\n"+txt).trim();var found=parseCalendar(DRAFT[id]);IMP[id]=found;drawSchools(true);
    setStatus(id,found.length>1?t("sch.found",{n:found.length}):found.length?t("sch.found1"):t("sch.fileNone"));
  }catch(e){setStatus(id,t("sch.fileErr"))}
  finally{CAL_BUSY=false}
}


/* ---- Miembros: acceso completo (madre/padre) o solo ver (resto de la familia) ---- */
async function loadMembers(){if(!remote||!FAM)return;try{var r=await sb.from("members").select("user_id,role").eq("family_id",FAM);if(r.data){MROLE={};r.data.forEach(function(m){MROLE[m.user_id]=m.role});drawAll()}}catch(e){}}

/* ---- Hijos: tarjetas y ficha de cada hijo (escuela, agenda, foto) ---- */
var KIDSEL=null,KIDP={};
function saveKidPhotos(){put("family/kids",{photos:KIDP})}
function kidAv(k,cls){var ph=KIDP[String(k.name).toLowerCase()];return '<span class="av '+(cls||"")+(ph?' ph':'')+'" style="--c:'+k.c+(ph?';background-image:url(\''+ph+'\')':'')+'" aria-hidden="true">'+(ph?'':esc(initials(k.name)))+'</span>'}
function kidByName(n){n=String(n||"").toLowerCase();return kidsList().filter(function(k){return k.name.toLowerCase()===n})[0]||null}
function drawKids(){
  var ks=kidsList(),par=isParent(),k=KIDSEL&&kidByName(KIDSEL);
  if(KIDSEL&&!k)KIDSEL=null;
  $("kidsMain").hidden=!!KIDSEL;$("kidDetail").hidden=!KIDSEL;
  if(!KIDSEL){
    $("kidCards").innerHTML=ks.map(function(x){var sc=SCH[x.school];return '<button type="button" class="kid-card" data-kid="'+esc(x.name)+'" aria-label="'+esc(t("kids.open",{n:x.name}))+'">'+kidAv(x,"lg")+'<span class="kc-t"><b>'+esc(x.name)+'</b><span>'+esc(sc&&sc.name||t("sch.newCard"))+'</span></span><span class="kc-go" aria-hidden="true">'+IC.chev+'</span></button>'}).join("")||'<div class="card empty">'+artIcon("kids")+'<p class="muted small" style="margin:0">'+t("kids.noKids")+'</p></div>';
    $("kidNew").hidden=!par;
    $("kidSchools").innerHTML="";
    return;
  }
  var sc=SCH[k.school]||{};
  $("kidHead").innerHTML='<div class="kid-head">'+(par?'<button type="button" class="av-edit" data-act="kidPhoto" aria-label="'+esc(t("kids.photo",{n:k.name}))+'">'+kidAv(k,"xl")+'<span class="pen" aria-hidden="true">'+IC.pen+'</span></button>':kidAv(k,"xl"))+
    '<div class="kh-t"><h2>'+esc(k.name)+'</h2><span>'+esc(sc.name||t("sch.newCard"))+'</span></div></div>'+
    (par?'<div class="edit-row"><label class="fld">'+t("kids.childName")+'<input id="kidRename" maxlength="30" value="'+esc(k.name)+'" enterkeyhint="done"></label></div><div class="row save-row"><button type="button" class="btn pri" data-act="kidSave" id="kidSaveBtn" disabled>'+esc(t("kids.save"))+'</button></div>':'');
  /* agenda solo de este hijo */
  var sel=$("kKid");sel.innerHTML='<option>'+esc(k.name)+'</option>';sel.value=k.name;
  var dw=$("kDays");if(!dw.dataset.on){dw.dataset.on="1";dw.innerHTML=[0,1,2,3,4,5,6].map(function(d){return '<button type="button" class="daytog" data-kday="'+d+'" aria-pressed="'+(KDAYS.indexOf(d)>-1)+'">'+L().dayLetters[d]+'</button>'}).join("")}
  else [].forEach.call(dw.children,function(b,i){b.textContent=L().dayLetters[i];b.setAttribute("aria-pressed",String(KDAYS.indexOf(i)>-1))});
  syncKevForm();$("kevNew").hidden=!par;
  var ids=keys(KEV).filter(function(id){return KEV[id].kid.toLowerCase()===k.name.toLowerCase()}).sort(function(a,b){return KEV[a].s<KEV[b].s?-1:1});
  $("kevList").innerHTML=ids.length?ids.map(function(id){var e=KEV[id];return '<div class="contact"><div class="t"><b>'+esc(e.l||t("type2."+e.type))+'</b><span>'+esc(t("type2."+e.type))+' · '+esc(kevDesc(e))+'</span></div>'+(par?'<button class="ib-sm" data-act="kevDel" data-id="'+esc(id)+'" aria-label="'+esc(t("kids.del"))+'">'+IC.x+'</button>':'')+'</div>'}).join(""):'<p class="muted small" style="margin:0">'+t("kids.empty")+'</p>';
  $("kidDel").hidden=!par;$("kidDel").textContent=t("kids.delKid",{n:k.name});
}
function kidNames(id){return String(SCH[id].kid||"").split(/\s*,\s*/).filter(Boolean)}
function kidRename(oldN,newN){
  newN=String(newN||"").trim();if(!newN||newN.toLowerCase()===oldN.toLowerCase()&&newN===oldN)return;
  if(newN.toLowerCase()!==oldN.toLowerCase()&&kidByName(newN)){msg(t("msg.kidDup"));return}
  keys(SCH).forEach(function(id){var ns=kidNames(id),ch=false;ns=ns.map(function(x){if(x.toLowerCase()===oldN.toLowerCase()){ch=true;return newN}return x});if(ch){SCH[id].kid=ns.join(", ");saveSchool(id)}});
  keys(KEV).forEach(function(id){if(KEV[id].kid.toLowerCase()===oldN.toLowerCase()){KEV[id].kid=newN;saveKev(id)}});
  var lo=oldN.toLowerCase();if(KIDP[lo]){KIDP[newN.toLowerCase()]=KIDP[lo];delete KIDP[lo];saveKidPhotos()}
  KIDSEL=newN;drawAll();msg(t("msg.done"));
}
function kidDelete(n){
  var lo=n.toLowerCase(),oldS={},oldK={};
  keys(SCH).forEach(function(id){var ns=kidNames(id);if(ns.some(function(x){return x.toLowerCase()===lo})){oldS[id]=SCH[id].kid;SCH[id].kid=ns.filter(function(x){return x.toLowerCase()!==lo}).join(", ");saveSchool(id)}});
  keys(KEV).forEach(function(id){if(KEV[id].kid.toLowerCase()===lo){oldK[id]=KEV[id];delete KEV[id];delDoc("kidev/"+id)}});
  KIDSEL=null;drawAll();
  msg(t("msg.kidDel",{n:n}),undo(function(){keys(oldS).forEach(function(id){SCH[id].kid=oldS[id];saveSchool(id)});keys(oldK).forEach(function(id){KEV[id]=oldK[id];saveKev(id)});drawAll()}));
}
document.addEventListener("click",function(e){
  var c=e.target.closest("[data-kid]");if(c){KIDSEL=c.dataset.kid;drawAll();window.scrollTo(0,0);var h=$("kidHead").querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}return}
  var a=e.target.closest("[data-act]");if(!a)return;var act=a.dataset.act;
  if(act==="kidBack"){var was=KIDSEL;KIDSEL=null;drawAll();var b=document.querySelector('[data-kid="'+(window.CSS&&CSS.escape?CSS.escape(was):was)+'"]');if(b)b.focus()}
  else if(act==="kidPhoto"){if(!guard())return;$("kidPhotoIn").value="";$("kidPhotoIn").click()}
  else if(act==="kidSave")kidSaveNow();
  else if(act==="schSave")schSave(a.dataset.id);
  else if(act==="kidDelBtn"){if(!guard()||!KIDSEL)return;kidDelete(KIDSEL)}
});
document.addEventListener("change",function(e){
  var x=e.target;
  if(x.id==="kidPhotoIn"&&x.files&&x.files[0]&&KIDSEL){var f=x.files[0];if(!/^image\//.test(f.type||"")){msg(t("prof.photoType"));return}
    cropToBlob(f).then(function(c){KIDP[KIDSEL.toLowerCase()]=c.url;saveKidPhotos();drawAll();msg(t("msg.done"))}).catch(function(){msg(t("prof.photoErr"))})}
});
/* Alta de hijo: nombre y escuela (se crea si no existe) */
document.addEventListener("submit",function(e){
  if(e.target.id!=="kidForm")return;e.preventDefault();e.stopImmediatePropagation();if(!guard())return;
  var nm=$("kidName").value.trim(),sn=$("kidSchoolName").value.trim();if(!nm)return;
  if(kidByName(nm)){msg(t("msg.kidDup"));return}
  var id=keys(SCH).filter(function(i){return sn&&String(SCH[i].name).toLowerCase()===sn.toLowerCase()})[0];
  if(!id){id=uid();SCH[id]={name:sn,kid:"",events:[]}}
  var have=kidNames(id);have.push(nm);SCH[id].kid=have.join(", ");saveSchool(id);recalc();
  e.target.reset();$("kidNew").open=false;KIDSEL=nm;drawAll();window.scrollTo(0,0);msg(t("msg.kidAdded",{n:nm}));
},true);

function drawPlan(){
  var o=other(),mvN=mvY().length,rem=MY.total-mvN,dis=canWrite?'':' disabled';
  LASTV=computeVac();
  var gaps=gapsNow(),who="me";
  LASTE=who==="me"?gaps.slice():[];
  var ps=people(),me=ps[0],op=ps.filter(function(p){return p.parent&&!p.me})[0];
  /* 1 · días de cada uno, en una barra */
  function row(p,isMe){var d=isMe?{total:MY.total,mv:mvY()}:(p.doc||{}),tot=+d.total||0,used=(d.mv||[]).filter(function(s){return inY(s)&&wd(s)<5}).length,left=Math.max(0,tot-used),pc=tot?Math.min(100,Math.round(used/tot*100)):0;
    return '<div class="prow">'+avHtml(p,"")+'<div class="pr-t"><div class="pr-top"><b>'+esc(isMe?myName():p.name)+'</b><span>'+t("plan2.left",{n:left})+'</span></div><div class="pr-bar" role="img" aria-label="'+esc(t("plan.usedOf",{n:used,t:tot}))+'"><i style="width:'+pc+'%;--c:'+(isMe?'var(--mv)':'var(--wv)')+'"></i></div><small>'+t("plan.usedOf",{n:used,t:tot})+'</small></div></div>'}
  var h='<div class="card plan-sum">'+row(me,true)+(op?row(op,false):'<p class="muted small" style="margin:var(--s2) 0 0">'+(remote?t("plan.invite"):t("plan.noPartner"))+'</p>');
  if(rem>0&&LASTV.length)h+='<div class="row"><button class="btn pri" data-act="applyVac"'+dis+'>'+t(mvN?"plan.rest":"plan.add",{n:LASTV.length})+'</button>'+(mvN?'<button class="btn ghost" data-act="replan"'+dis+'>'+t("plan.replan")+'</button>':'')+'</div>';
  h+='</div>';
  /* 2 · el año de un vistazo: un mini calendario por mes */
  var unc=0,tot=0,months='';
  for(var m=0;m<12;m++){var first=YEAR+"-"+p2(m+1)+"-01",lead=(wd(first)),cells='',mu=0;
    for(var b=0;b<lead;b++)cells+='<i class="e"></i>';
    D.forEach(function(x){var s=x.s;if(+s.slice(5,7)-1!==m)return;var k=cellClass(s),c='';
      if(HS[s]===1)c='hol';else if(wd(s)>=5)c='wk';else if(MV[s]||ME[s])c='me';else if(OV[s]||OE[s])c='pa';
      if(workday(s)&&cfrac(s)>0){tot++;if(/\bneed\b/.test(k.c)){unc++;mu++;c+=' need'}else if(!c)c='sch'}
      cells+='<i class="'+c+'"></i>'});
    months+='<button type="button" class="mm" data-gomonth="'+m+'" aria-label="'+esc(t("plan.monthGo",{m:L().months[m],u:mu,t:0}).split(" de 0")[0])+'"><span class="mm-h"><span>'+esc(L().monthsShort[m])+'</span>'+(mu?'<b>'+mu+'</b>':'')+'</span><span class="mm-g" aria-hidden="true">'+cells+'</span></button>';
  }
  h+='<div class="card unc"><h3>'+t("plan2.yearT",{y:YEAR})+'</h3>'+(NS?'<p class="unc-sum"><b>'+unc+'</b> '+t("plan.uncSum",{t:tot})+'</p>':'<p class="muted small">'+esc(t("plan.noSchoolsLead",{k:kidLabel()}))+'</p>')+
    '<div class="mini-year">'+months+'</div><div class="mini-leg" aria-hidden="true"><span><i class="me"></i>'+esc(myName())+'</span><span><i class="pa"></i>'+esc(op?op.name:t("partner"))+'</span><span><i class="hol"></i>'+t("leg.hol")+'</span><span><i class="sch"></i>'+t("leg.noSchool")+'</span><span><i class="need"></i>'+t("leg.needs")+'</span></div></div>';
  /* 3 · solo si falta cubrir: la excedencia que sale más barata */
  if(gaps.length){h+='<div class="card exc-card"><h3>'+t("plan2.excT")+'</h3><p>'+t("plan2.excNoPay",{n:gaps.length})+'</p>'+(who==="me"?'<div class="row"><button class="btn ghost" data-act="applyExc"'+dis+'>'+t("plan.askExc",{n:gaps.length})+'</button></div>':'')+'</div>'}
  h+='<details class="card"><summary>'+t("plan.method")+'</summary><label class="fld" style="margin-top:var(--s2)">'+t("plan.criteria")+'<select id="strategy"><option value="cover">'+t("plan.cover")+'</option><option value="together">'+esc(t("plan.together",{o:otherName()}))+'</option></select></label><p class="caption" style="margin:var(--s2) 0 0">'+t("plan.how")+'</p></details>'+
    '<details class="card"><summary>'+t("law.title")+'</summary>'+legalHtml()+'</details>';
  $("planOut").innerHTML=(lget("relevo-days-later")?'<div class="card intro"><h3>'+t("days.laterT")+'</h3><p>'+t("days.laterP")+'</p><div class="row"><input id="daysLaterIn" type="number" inputmode="numeric" min="0" max="60" value="'+MY.total+'" aria-label="'+esc(t("set.days"))+'" style="max-width:120px"><button class="btn pri" data-act="daysLaterOk">'+t("days.save")+'</button></div></div>':'')+h;
  var sg=$("strategy");if(sg)sg.value=STR;$("planBanner").innerHTML='';
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-gomonth]");if(!b)return;CM=+b.dataset.gomonth;VIEW="month";goTab("calendario")});

/* ---- Años: se puede ver cualquier año entre 2020 y 2035 ---- */
var YMIN=2020,YMAX=2035;
function inY(s){return typeof s==="string"&&s.slice(0,4)===String(YEAR)}
function mvY(){var pl=MY.pl||[];return keys(MV).filter(function(s){return inY(s)&&wd(s)<5&&pl.indexOf(s)<0})}
function meY(){return keys(ME).filter(inY)}
function buildD(){D=[];var s=YEAR+"-01-01";while(s.slice(0,4)===String(YEAR)){D.push({s:s,w:wd(s)});s=addDays(s,1)}}
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return y+"-"+p2(mo)+"-"+p2(da)}
/* festivos de un año: los guardados para ese año o, si no hay, los de siempre (fijos + Viernes Santo y Lunes de Pascua) */
function holFor(y){var own=CFG.hol.filter(function(s){return s.slice(0,4)===String(y)});if(own.length)return own;
  var e=easter(y);return ["01-01","01-06","05-01","06-24","09-11","10-12","11-01","12-06","12-08","12-25"].map(function(md){return y+"-"+md}).concat([addDays(e,-2),addDays(e,1)]).sort()}
function setYear(y,keepMonth){y=Math.max(YMIN,Math.min(YMAX,y));if(y===YEAR)return false;YEAR=y;lset("relevo-year",String(y));buildD();if(!keepMonth)CM=0;drawAll();return true}
document.addEventListener("click",function(e){var b=e.target.closest("[data-ystep]");if(!b)return;setYear(YEAR+ +b.dataset.ystep,true)});
(function(){var y=parseInt(lget("relevo-year")||"",10);if(y>=YMIN&&y<=YMAX&&y!==YEAR){YEAR=y;buildD();try{drawAll()}catch(e){}}})();

/* ---- Citas médicas desde Google Calendar (dirección secreta iCal; se guarda solo en este móvil) ---- */
var GCAL_KEY="relevo-gcal-in",GCAL_AT="relevo-gcal-at";
var MED_RX=/(m[eé]dic|metge|metgessa|doctor|\bdra?\.|pediatr|ambulatori|vacun|centro de salud|centre de salut|urgencias|urg[eè]ncies|hospital|cl[ií]nica|dentista|odont|ortodonc|oftalm|oculista|otorrino|dermat|anal[ií]tica|an[àa]lisi|revisi[oó]n? m[eé]dica|logopeda|fisioterap|enfermer|infermer|matrona|ginec|traumat|al[·.]?lergi|alergi|pediatra|vaccin|doctor'?s|clinic|check-?up|gp appointment)/i;
function isMed(t){return MED_RX.test(t)||/\bCAP\b|\bCUAP\b|\bCS\b/.test(t)}
function icsUnfold(txt){return String(txt).replace(/\r\n/g,"\n").replace(/\n[ \t]/g,"")}
function icsVal(v){return v.replace(/\\n/gi," ").replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\")}
function icsDate(line){
  var m=/(?:;[^:]*)?:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?/.exec(line);if(!m)return null;
  if(!m[4])return{s:m[1]+"-"+m[2]+"-"+m[3],t:"",allDay:true};
  if(m[7]){var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5]));return{s:d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate()),t:p2(d.getHours())+":"+p2(d.getMinutes())}}
  return{s:m[1]+"-"+m[2]+"-"+m[3],t:m[4]+":"+m[5]};
}
function parseIcs(txt){
  var out=[];icsUnfold(txt).split("BEGIN:VEVENT").slice(1).forEach(function(b){b=b.split("END:VEVENT")[0];var f={};
    b.split("\n").forEach(function(l){var k=l.split(/[;:]/)[0];if(k==="SUMMARY"||k==="DESCRIPTION"||k==="LOCATION"||k==="UID"||k==="STATUS")f[k]=icsVal(l.slice(l.indexOf(":")+1));else if(k==="DTSTART"||k==="DTEND")f[k]=icsDate(l)});
    if(!f.DTSTART||f.STATUS==="CANCELLED")return;
    var e=f.DTEND||f.DTSTART,end=e.allDay?addDays(e.s,-1):e.s;if(end<f.DTSTART.s)end=f.DTSTART.s;
    out.push({uid:f.UID||(f.SUMMARY+f.DTSTART.s),sum:f.SUMMARY||"",txt:[f.SUMMARY,f.DESCRIPTION,f.LOCATION].join(" "),s:f.DTSTART.s,e:end,a:f.DTSTART.t||"",b:e.allDay?"":(e.t||"")})});
  return out;
}
function fold(x){return String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}
async function gcalImport(manual){
  var url=lget(GCAL_KEY);if(!url){if(manual)msg(t("gin.needUrl"));return}
  if(!canWrite){if(manual)msg(t("msg.readonly"));return}
  var st=$("ginStatus");if(st)st.textContent=t("gin.reading");
  try{
    var r=await fetch(url.replace(/^webcal:/i,"https:"),{cache:"no-store"});if(!r.ok)throw new Error("http "+r.status);
    var evs=parseIcs(await r.text()),from=addDays(TODAY,-60),to=addDays(TODAY,550),have={},nK=0,nB=0,par=isParent();
    keys(KEV).forEach(function(id){if(KEV[id].src)have[KEV[id].src]=1});(MY.busy||[]).forEach(function(x){if(x.src)have[x.src]=1});
    var ks=kidsList();
    evs.forEach(function(ev){
      if(ev.s<from||ev.s>to||!isMed(ev.txt))return;var src="gcal:"+ev.uid+":"+ev.s;if(have[src])return;have[src]=1;
      var k=ks.filter(function(x){return new RegExp("(^|[^a-z])"+fold(x.name).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)").test(fold(ev.txt))})[0];
      var lab=(ev.sum||t("type2.med")).slice(0,40);
      if(k&&par){var id=uid();KEV[id]=normKev({kid:k.name,type:"med",s:ev.s,e:ev.e,a:ev.a,b:ev.b,l:lab,src:src});saveKev(id);nK++}
      else{MY.busy=MY.busy||[];MY.busy.push({s:ev.s,a:ev.a,b:ev.b,l:lab,src:src});nB++}
    });
    var m2=nK+nB?t("gin.done",{n:nK+nB,k:nK,b:nB}):t("gin.none");lset("relevo-gcal-res",m2);
    if(nB)saveMine();lset(GCAL_AT,String(Date.now()));drawAll();st=$("ginStatus");if(st)st.textContent=m2;if(manual||nK+nB)msg(m2);
  }catch(e){var em=/Failed to fetch|NetworkError|TypeError/.test(String(e))&&!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())?t("gin.webOnly"):t("gin.err");if(st)st.textContent=em;if(manual)msg(em)}
}
function gcalImportHtml(){var url=lget(GCAL_KEY)||"",at=+lget(GCAL_AT)||0;
  return '<h3 style="margin-top:var(--s4)">'+t("gin.title")+'</h3><p class="muted small">'+t("gin.lead")+'</p>'+
    '<label class="fld">'+t("gin.url")+'<input id="ginUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://calendar.google.com/calendar/ical/…/basic.ics" value="'+esc(url)+'"></label>'+
    '<p class="caption" style="margin:var(--s2) 0">'+t("gin.how")+'</p>'+
    '<div class="row"><button class="btn pri" data-act="ginRun">'+t("gin.run")+'</button>'+(url?'<button class="btn danger" data-act="ginForget">'+t("gin.forget")+'</button>':'')+'</div>'+
    '<p class="small muted" id="ginStatus" aria-live="polite">'+(at?esc(t("gin.last",{d:new Date(at).toLocaleString(LANG==="en"?"en-GB":LANG==="ca"?"ca-ES":"es-ES",{dateStyle:"medium",timeStyle:"short"})})+(lget("relevo-gcal-res")?" · "+lget("relevo-gcal-res"):"")):'')+'</p>'}
document.addEventListener("change",function(e){if(e.target.id==="ginUrl"){var v=e.target.value.trim();if(v&&!/^(https?|webcal):\/\/.+\.ics(\?.*)?$/i.test(v)&&!/calendar\.google\.com\/calendar\/ical\//i.test(v)){msg(t("gin.badUrl"));return}if(v)lset(GCAL_KEY,v);else try{localStorage.removeItem(GCAL_KEY)}catch(x){}}});
document.addEventListener("click",function(e){var a=e.target.closest("[data-act]");if(!a)return;
  if(a.dataset.act==="ginRun"){var i=$("ginUrl");if(i&&i.value.trim())lset(GCAL_KEY,i.value.trim());gcalImport(true)}
  else if(a.dataset.act==="ginForget"){try{localStorage.removeItem(GCAL_KEY);localStorage.removeItem(GCAL_AT);localStorage.removeItem("relevo-gcal-res")}catch(x){}drawAll();msg(t("gin.forgot"))}});
/* al abrir la app, como mucho una vez cada 6 horas */
setTimeout(function(){var at=+lget(GCAL_AT)||0;if(lget(GCAL_KEY)&&Date.now()-at>6*3600e3)gcalImport(false)},4000);

/* ==== Selección de días: tocar selecciona; abajo, acciones con nombre (patrón de galerías y calendarios móviles) ==== */
var SEL={};
function selKeys(){return keys(SEL).sort()}
function toggleSel(s){
  if(!isParent()){openSheet(s);return}
  if(SEL[s])delete SEL[s];else SEL[s]=1;
  vib(10);drawMonths();drawDock();
}
function rangeTxt(ds){if(!ds.length)return"";if(ds.length===1)return fmtLong(ds[0]);var runs=1;for(var i=1;i<ds.length;i++)if(addDays(ds[i-1],1)!==ds[i])runs++;return runs===1?fmtR(ds[0],ds[ds.length-1]):fmtR(ds[0],ds[ds.length-1])+" · "+t("sel.spread",{n:runs})}
function drawDock(){
  var bar=$("modeBar");bar.className="selbar";
  var ds=selKeys(),par=isParent();
  if(!ds.length){
    var nv=mvY().length,ne=meY().length,nl=CFG.loc.filter(inY).length;
    bar.innerHTML='<div class="sb-hint"><span class="sb-tap" aria-hidden="true">'+IC.tap+'</span><span>'+t(par?"sel.hint":"sel.hintFam")+'</span></div>'+
      (par?'<div class="sb-cnt"><span><i class="lk ln me"></i>'+esc(t("cnt.of",{n:nv,t:MY.total}))+'</span><span><i class="lk ln me ex"></i>'+esc(ne?t("sel.excN",{n:ne}):t("sel.excNone"))+'</span></div>':'');
    return;
  }
  if(typeof SELSTEP!=="undefined"&&SELSTEP&&ds.length===1){var kl=t(SELSTEP.kind==="mv"?"sel.vac":"sel.exc");
    if(SELSTEP.mode==="ask"){bar.innerHTML='<div class="sb-head"><div><b>'+esc(t("sel.oneOrMany",{k:kl}))+'</b><span>'+esc(fmtLong(ds[0]))+'</span></div><button class="ib-sm" data-selact="clear" aria-label="'+esc(t("sel.cancel"))+'">'+IC.x+'</button></div><div class="sb-acts two"><button class="sb-act" data-selact="one">'+esc(t("sel.justThis"))+'</button><button class="sb-act req" data-selact="range">'+esc(t("sel.severalDays"))+'</button></div>';return}
    bar.innerHTML='<div class="sb-head"><div><b>'+esc(t("sel.rangeT",{k:kl}))+'</b><span>'+esc(t("sel.rangeHint"))+'</span></div><button class="ib-sm" data-selact="stepBack" aria-label="'+esc(t("onb.back"))+'">'+IC.left+'</button></div><div class="grid2 sb-range"><label class="fld">'+t("care.from")+'<input type="date" id="selFrom" value="'+ds[0]+'"></label><label class="fld">'+t("care.to")+'<input type="date" id="selTo" min="'+ds[0]+'" value="'+ds[0]+'"></label></div><button class="btn pri wide" data-selact="rangeOk">'+esc(t("sel.markRange",{k:kl}))+'</button>';return}
  var all=function(set){return ds.every(function(s){return set[s]})};
  var allLoc=ds.every(function(s){return CFG.loc.indexOf(s)>-1});
  var btn=function(act,lab,cls,ic){return '<button class="sb-act'+(cls?' '+cls:'')+'" data-selact="'+act+'">'+(ic||'')+'<span>'+esc(lab)+'</span></button>'};
  bar.innerHTML='<div class="sb-head"><div><b>'+esc(t(ds.length===1?"sel.one":"sel.n",{n:ds.length}))+'</b><span>'+esc(rangeTxt(ds))+'</span></div><button class="ib-sm" data-selact="clear" aria-label="'+esc(t("sel.cancel"))+'">'+IC.x+'</button></div>'+
    '<div class="sb-acts">'+
      btn("mv",t(all(MV)?"sel.unVac":"sel.vac"),"mv",'<i class="sw lk ln me"></i>')+
      btn("me",t(all(ME)?"sel.unExc":"sel.exc"),"me",'<i class="sw lk ln me ex"></i>')+
      btn("req",t("sel.req"),"req",IC.plus)+
    '</div>';
  var h=bar.querySelector(".sb-acts button");if(h&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest(".dc")){}/* el foco se queda en el día */
}
function applySel(kind){
  var ds=selKeys();if(!ds.length||!guard())return;
  var prev={mv:clone(MV),me:clone(ME),loc:CFG.loc.slice()},n=0,skip=0;
  if(kind==="loc"){var allLoc=ds.every(function(s){return CFG.loc.indexOf(s)>-1});
    ds.forEach(function(s){var i=CFG.loc.indexOf(s);if(allLoc){if(i>-1){CFG.loc.splice(i,1);n++}}else if(i<0){if(wd(s)>=5||CFG.loc.filter(inY).length>=2){skip++;return}CFG.loc.push(s);delete MV[s];delete ME[s];POP[s]=1;n++}});saveCfg();
  }else{
    var set=kind==="mv"?MV:ME,oth=kind==="mv"?ME:MV,add=!ds.every(function(s){return set[s]});
    ds.forEach(function(s){if(add){if(!canOff(s)){skip++;return}if(!set[s]){set[s]=1;delete oth[s];POP[s]=1;n++}}else if(set[s]){delete set[s];n++}});
    if(!add)kind="un"+kind;
  }
  saveMine();SEL={};vib(14);drawAll();
  var txt=t((n===1?"sel.done1.":"sel.done.")+kind,{n:n})+(skip?" "+t("sel.skipped",{n:skip}):"");
  msg(txt,undo(function(){MV=prev.mv;ME=prev.me;CFG.loc=prev.loc;saveMine();saveCfg();drawAll()}));
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-selact]");if(!b)return;var k=b.dataset.selact,ds=selKeys();
  if(k==="clear"){SEL={};drawMonths();drawDock()}
  else if(k==="view"){SEL={};drawMonths();drawDock();openSheet(ds[0])}
  else if(k==="req"){SEL={};newReqFor(ds[0],ds[ds.length-1])}
  else applySel(k);
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!e.defaultPrevented&&keys(SEL).length&&!SHEET){SEL={};drawMonths();drawDock()}});

/* ---- Leyenda en dos grupos con muestras reales ---- */
function legend(){
  var ps=people(),cols=["var(--mv)","var(--wv)","var(--p3)"];
  var who=ps.map(function(p,i){return '<span><i class="sw" style="--c:'+cols[Math.min(i,2)]+'"></i>'+esc(p.me&&!MY.name?p.name:String(p.name).trim().split(/\s+/)[0])+'</span>'});
  if(ps.length<2)who.push('<span><i class="sw" style="--c:var(--wv)"></i>'+t("partner")+'</span>');
  who.push('<span><i class="sw ex" style="--c:var(--mv)"></i>'+t("leg.exc2")+'</span>');
  return '<div class="leg"><p class="leg-h">'+t("leg.whoOff")+'</p><div class="leg-row">'+who.join("")+'</div>'+
    '<p class="leg-h">'+t("leg.kids")+'</p><div class="leg-row">'+
      '<span><i class="sw sch"></i>'+t("leg.noSchool")+'</span>'+
      '<span><i class="sw need"><b>!</b></i>'+t("leg.needs")+'</span>'+
      '<span><i class="sw"><i class="rq ok who" aria-hidden="true"></i></i>'+t("leg.covered2")+'</span>'+
      '<span><i class="sw" style="--c:var(--hol)"></i>'+t("leg.hol")+'</span>'+
    '</div></div>';
}

/* ---- Primera visita a cada pestaña: qué es y para qué sirve ---- */
function showIntro(){
  var tab=TAB;if(tab==="calendario"||tab==="ajustes"||tab==="perfil"||GATE||ONB!=null)return;
  var sec=$("v-"+tab),old=sec&&sec.querySelector(".intro");if(old)old.remove();
  if(!sec||lget("relevo-intro-"+tab))return;
  var d=document.createElement("div");d.className="card intro";d.setAttribute("role","note");
  d.innerHTML='<h3>'+t("intro."+tab+".t")+'</h3><p>'+t("intro."+tab+".p")+'</p><button class="btn sm tert" data-intro="'+tab+'">'+t("intro.ok")+'</button>';
  /* el título puede ir dentro de un contenedor (en Niños, #kidsMain) */
  var h=sec.querySelector("h2");if(h)h.after(d);else sec.prepend(d);
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-intro]");if(!b)return;lset("relevo-intro-"+b.dataset.intro,"1");b.closest(".intro").remove()});

/* ---- Onboarding: se ve siempre la primera vez, enseña haciendo y conecta Google Calendar ---- */
var ONBD=null;
function onbSteps(){return ONBD&&ONBD.kind==="family"?["hi","who","how","gcal"]:["hi","who","days","how","gcal"]}
function maybeOnb(){if(!lget(onbKey())){ONB=0;lset("relevo-tip","1");drawOnb()}}
function drawOnb(){
  if(!ONBD)ONBD={kind:(MY.role?(isParentRole(MY.role)?"parent":"family"):(isParent()?"parent":"family")),name:MY.name||(USER&&USER.email?cap(USER.email.split("@")[0]):""),role:MY.role&&!isParentRole(MY.role)?MY.role:"grandma",days:MY.total,url:lget(GCAL_KEY)||""};
  var st=onbSteps(),n=Math.min(ONB,st.length-1),k=st[n],el=$("onb"),body="",last=n===st.length-1;
  if(k==="hi")body=''+artIcon("relay")+'<h2 id="onbT">'+t("onb2.hiT")+'</h2><p>'+t("onb2.hiP")+'</p><ul class="onb-list">'+
    [["calendario","onb2.cal"],["escuelas","onb2.kids"],["cuidadores","onb2.care"]].map(function(x){return '<li><span class="ic" aria-hidden="true">'+IC[x[0]]+'</span><span><b>'+t(x[1]+"T")+'</b>'+t(x[1]+"P")+'</span></li>'}).join("")+'</ul>';
  else if(k==="who")body='<h2 id="onbT">'+t("onb2.whoT")+'</h2><label class="fld">'+t("set.name")+'<input id="oName" autocomplete="given-name" maxlength="40" value="'+esc(ONBD.name)+'"></label>'+
    '<div class="onb-choice" role="radiogroup" aria-label="'+esc(t("onb2.whoT"))+'">'+
      '<button type="button" role="radio" aria-checked="'+(ONBD.kind==="parent")+'" data-okind="parent"><b>'+t("onb2.parT")+'</b><span>'+t("onb2.parP")+'</span></button>'+
      '<button type="button" role="radio" aria-checked="'+(ONBD.kind==="family")+'" data-okind="family"><b>'+t("onb2.famT")+'</b><span>'+t("onb2.famP")+'</span></button></div>'+
    (ONBD.kind==="family"?'<label class="fld">'+t("prof.role")+'<select id="oRole">'+roleOptions(ONBD.role,false)+'</select></label>'+(people().some(function(p){return p.parent})?'<label class="fld">'+t("tree.side")+'<select id="oSide">'+sideOptions(ONBD.side||"")+'</select></label><p class="caption">'+t("onb2.sideHint")+'</p>':''):(remote&&!isParent()?'<p class="small muted">'+t("onb2.askAccess")+'</p>':''));
  else if(k==="days")body=''+artIcon("days")+'<h2 id="onbT">'+t("onb2.daysT")+'</h2><p>'+t("onb2.daysP")+'</p><label class="fld">'+t("set.days")+'<input id="oDays" type="number" inputmode="numeric" min="0" max="60" value="'+ONBD.days+'"></label>';
  else if(k==="how")body='<h2 id="onbT">'+t(ONBD.kind==="family"?"onb2.howFamT":"onb2.howT")+'</h2><p>'+t(ONBD.kind==="family"?"onb2.howFamP":"onb2.howP")+'</p>'+
    '<div class="onb-demo" aria-hidden="true"><div class="od-row'+(ONBD.kind==="family"?'':' od-drag')+'">'+[12,13,14,15,16].map(function(d,i){return '<span class="d od'+i+'">'+d+'</span>'}).join("")+(ONBD.kind==="family"?'':'<span class="od-finger"></span>')+'</div>'+
    (ONBD.kind==="family"?'':'<div class="od-bar"><b>'+t("sel.n",{n:2})+'</b><div class="od-acts"><span>'+t("sel.vac")+'</span><span>'+t("sel.exc")+'</span><span>'+t("sel.req")+'</span></div></div>')+'</div>';
  else if(k==="gcal")body='<h2 id="onbT">'+t("onb2.gcalT")+'</h2><p>'+t("onb2.gcalP")+'</p><label class="fld">'+t("gin.url")+'<input id="oGcal" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://calendar.google.com/calendar/ical/…/basic.ics" value="'+esc(ONBD.url)+'"></label><p class="caption">'+t("gin.how")+'</p>';
  el.innerHTML='<div class="onb-top"><button class="btn sm ghost" data-onb="skip">'+t("onb2.skip")+'</button></div>'+
    '<div class="onb-body" aria-live="polite">'+body+'</div>'+
    '<div class="onb-foot"><div class="dots" role="img" aria-label="'+esc(t("onb.step",{n:n+1,t:st.length}))+'">'+st.map(function(_,i){return '<i class="'+(i===n?'on':'')+'"></i>'}).join("")+'</div>'+
    '<div class="row" style="margin:0">'+(n>0?'<button class="btn ghost" data-onb="back">'+t("onb.back")+'</button>':'')+(k==="days"?'<button class="btn ghost" data-onb="later">'+t("onb2.later")+'</button>':'')+'<button class="btn pri" data-onb="'+(last?'done':'next')+'">'+t(last?(k==="gcal"&&!ONBD.url?"onb2.startNo":"onb.start"):"onb.next")+'</button></div></div>';
  el.hidden=false;document.body.style.overflow="hidden";
  var f=el.querySelector("#oName,#oDays,#oGcal")||el.querySelector('[data-onb="next"],[data-onb="done"]');if(f)f.focus();
}
function onbRead(){if(!ONBD)return;var a=$("oName"),b=$("oDays"),c=$("oRole"),g=$("oGcal");if(a)ONBD.name=a.value.trim();if(b){var v=parseInt(b.value,10);if(!isNaN(v))ONBD.days=Math.max(0,Math.min(60,v))}if(c)ONBD.role=c.value;var sd=$("oSide");if(sd)ONBD.side=sd.value;if(g)ONBD.url=g.value.trim()}
function endOnb(save){
  onbRead();var d=ONBD;ONB=null;ONBD=null;lset(onbKey(),"1");$("onb").hidden=true;$("onb").innerHTML="";document.body.style.overflow="";syncModal();
  if(save&&d&&canWrite){
    MY.name=d.name||MY.name;if(d.kind==="parent"){if(d.daysLater)lset("relevo-days-later","1");else{MY.total=d.days;try{localStorage.removeItem("relevo-days-later")}catch(x){}}}
    if(d.url&&/(^(https?|webcal):\/\/.+\.ics)|calendar\.google\.com\/calendar\/ical\//i.test(d.url)){lset(GCAL_KEY,d.url);setTimeout(function(){gcalImport(false)},800)}
    if(d.kind==="family"&&d.side!=null)MY.side=d.side;
    saveMine();setRole(d.kind==="parent"?(isParentRole(MY.role)?MY.role:"parent"):d.role);
  }
  drawAll();autoPlan();
}
document.addEventListener("click",function(e){
  var c=e.target.closest("[data-okind]");if(c&&ONBD){onbRead();ONBD.kind=c.dataset.okind;drawOnb();var b=document.querySelector('[data-okind="'+ONBD.kind+'"]');if(b)b.focus();return}
  var b2=e.target.closest("[data-onb]");if(!b2)return;e.stopImmediatePropagation();var k=b2.dataset.onb;onbRead();
  if(k==="skip")endOnb(false);else if(k==="later"){ONBD.daysLater=true;ONB++;drawOnb()}else if(k==="next"){ONB++;drawOnb()}else if(k==="back"){ONB--;drawOnb()}else if(k==="done")endOnb(true);
},true);
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="onbAgain"]');if(!a)return;ONB=0;ONBD=null;drawOnb()});
/* Hoy */
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="goToday"]');if(!a)return;var y=+TODAY.slice(0,4),m=+TODAY.slice(5,7)-1;if(y<YMIN||y>YMAX)return;YEAR=y;lset("relevo-year",String(y));buildD();CM=m;VIEW="month";lset("vac27-view",VIEW);drawAll()});

/* tras abrir WhatsApp, decir qué ha pasado y qué falta */
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="ask"]');if(!a)return;var c=CON[a.dataset.c];if(c)setTimeout(function(){notice(t("msg.waOpened",{n:c.name}))},600)});
/* ==== Peticiones de cuidado v21: una lista de prioridad que ordenan los padres; a quien tiene Relevo se le pide en la app ==== */
var ANS={};
function isMemberId(x){return typeof x==="string"&&x.indexOf("u:")===0}
function askList(){
  var mem=people().filter(function(p){return !p.parent&&!p.me}).map(function(p){return "u:"+p.id});
  var all=mem.concat(conList()),pr=(CFG.prio||[]).filter(function(x){return all.indexOf(x)>-1});
  all.forEach(function(x){if(pr.indexOf(x)<0)pr.push(x)});return pr;
}
function candidates(r){
  var a=toMin(r.t1),b=toMin(r.t2);if(a==null){a=W0;b=W1}if(b==null||b<=a)b=Math.min(a+120,1440);
  return askList().filter(function(id){if(!isMemberId(id))return true;for(var s=r.s;s<=r.e;s=addDays(s,1))if(!freeDuring(id.slice(2),s,a,b))return false;return true});
}
function ansFor(id,c){return isMemberId(c)?ANS[id+"__"+c.slice(2)]:null}
/* pedir automáticamente al siguiente que tenga la app */
function autoAsk(id){
  var r=REQ[id];if(!r||r.status!=="open"||!isParent()||!canWrite||pendingAsk(r))return false;
  var nx=nextContact(r);if(!nx||!isMemberId(nx))return false;
  r.asks.push({c:nx,at:new Date().toISOString(),r:"pending"});saveReq(id);
  notifyPush(nx.slice(2),t("push.askT",{n:myName()}),t("push.askB",{t:r.title,w:reqWhen(r)}));
  return true;
}
/* los padres recogen las respuestas que dan los familiares en su app */
function processAnswers(){
  if(!isParent()||!canWrite)return;
  keys(REQ).forEach(function(id){var r=REQ[id];if(r.status!=="open")return;var pa=pendingAsk(r);if(!pa||!isMemberId(pa.c))return;var an=ansFor(id,pa.c);if(!an)return;
    pa.r=an.r==="yes"?"yes":"no";if(pa.r==="yes"){r.status="covered";r.cov=pa.c}saveReq(id);if(pa.r==="no")autoAsk(id)});
}
function carerOf(k){
  if(!k.rq||!k.rq.id)return "";var r=REQ[k.rq.id];if(!r)return "";
  if(r.status==="covered"&&r.cov)return cName(r.cov);
  var pa=pendingAsk(r),an=pa&&ansFor(k.rq.id,pa.c);return an&&an.r==="yes"?cName(pa.c):"";
}
/* lista de prioridad: familiares con la app y contactos, en el orden de los padres */
function drawAskList(){
  var el=$("contacts");if(!el)return;var L=askList(),par=isParent();
  if(!L.length){el.innerHTML='<p class="muted small" style="margin:0">'+t("care.noContacts")+'</p>';return}
  el.innerHTML=L.map(function(id,i){var mem=isMemberId(id),c=mem?null:CON[id],nm=cName(id),p=mem?(people().filter(function(x){return "u:"+x.id===id})[0]||{}):null;
    var sub=mem?treeSub(p.role,(p.doc||{}).side):(c.role?treeSub(c.role,c.side):c.rel);
    return '<div class="contact"><div class="t"><span class="prio'+(i===0?' p1':'')+'">'+esc(t("care.prio",{n:i+1}))+'</span><b>'+esc(nm)+'</b><span>'+esc(sub||"")+'</span>'+
      '<span class="via '+(mem?'app':'wa')+'">'+esc(mem?t("care.viaApp"):t("care.viaWa",{p:c.phone}))+'</span>'+
      (!mem&&par&&relRole(c.role)&&people().some(function(x){return x.parent})?'<select data-cside="'+esc(id)+'" aria-label="'+esc(t("tree.side")+": "+nm)+'">'+sideOptions(c.side)+'</select>':'')+'</div>'+
      (par?'<button class="ib-sm" data-act="prioUp" data-id="'+esc(id)+'" aria-label="'+esc(t("care.up",{n:nm}))+'"'+(i===0?' disabled':'')+'>'+IC.up+'</button><button class="ib-sm" data-act="prioDown" data-id="'+esc(id)+'" aria-label="'+esc(t("care.down",{n:nm}))+'"'+(i===L.length-1?' disabled':'')+'>'+IC.down+'</button>'+(mem?'':'<button class="ib-sm" data-act="conDel" data-id="'+esc(id)+'" aria-label="'+esc(t("care.del",{n:nm}))+'">'+IC.x+'</button>'):'')+'</div>'}).join("");
}
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="prioUp"],[data-act="prioDown"]');if(!a)return;e.stopImmediatePropagation();if(!guard())return;
  var L=askList(),id=a.dataset.id,i=L.indexOf(id),j=a.dataset.act==="prioUp"?i-1:i+1;if(i<0||j<0||j>=L.length)return;var tmp=L[i];L[i]=L[j];L[j]=tmp;CFG.prio=L;saveCfg();drawAll();
  var nb=document.querySelector('[data-act="'+a.dataset.act+'"][data-id="'+id+'"]');if(nb&&!nb.disabled)nb.focus()},true);

/* tarjetas de petición: qué está pasando y qué falta, en una frase */
function covCard(id,idx){
  var r=REQ[id],eid=esc(id),k=r.kid||kidLabel(),w=t("cv.range",{a:fmtLong(r.s),b:fmtLong(r.e)});
  if(r.t1)w+=" · "+(r.t2?r.t1+"–"+r.t2:r.t1);
  return '<div class="card ev-carer" id="req-'+eid+'" style="--i:'+idx+'">'+
    '<h3>'+esc(t("cv.title",{n:cName(r.cov),k:k}))+'</h3>'+
    '<p class="ev-when">'+esc(cap(w))+'</p>'+
    '<span class="pill ok ev-pill">'+esc(t("care.covered"))+'</span>'+
    '<div class="ev-acts">'+(calContact(r)?'<button class="btn wa wide" data-act="calSend" data-id="'+eid+'">'+IC.wa+esc(t("v30.calSend",{n:cName(r.cov)}))+'</button>':'')+
    '<button class="btn tert danger-t" data-act="covRemove" data-id="'+eid+'">'+esc(t("cv.remove"))+'</button></div></div>';
}
function reqCard(id,idx){
  if(isParent()&&REQ[id]&&REQ[id].status==="covered"&&REQ[id].cov)return covCard(id,idx);
  var r=REQ[id],par=isParent(),eid=esc(id),pa=pendingAsk(r),nx=par&&!pa&&r.status==="open"?nextContact(r):null;
  var h='<div class="card'+(r.status==="open"?' hero':'')+(r.status==="covered"&&r.cov?' ev-carer':' ev-none')+'" id="req-'+eid+'" style="--i:'+idx+'">';
  h+='<div class="cardhead"><h3 class="big" style="font:var(--t-h6)">'+esc(r.title)+'</h3><span class="pill '+(r.status==="covered"?'ok':'req')+'">'+t(r.status==="covered"?"care.covered":"care.open")+'</span></div>';
  h+='<p class="muted small" style="margin:0">'+esc(cap(reqWhen(r)))+'</p>';
  if(r.asks.length)h+='<ol class="steps">'+r.asks.map(function(a){var an=ansFor(id,a.c),st=an&&a.r==="pending"?an.r:a.r;return '<li><i class="dot round" style="--c:'+(st==="yes"?'var(--ok)':st==="no"?'var(--muted)':'var(--req)')+'" aria-hidden="true"></i>'+esc(t(isMemberId(a.c)?"care.stepApp":"care.stepWa",{n:cName(a.c)}))+' · '+t(st==="yes"?"care.can":st==="no"?"care.cannot":(a.sent===false?"v29.notSent":"care.waiting"))+'</li>'}).join("")+'</ol>';
  var del=par?'<button class="btn tert" data-act="reqDel" data-id="'+eid+'">'+t("care.delete")+'</button>':'';
  if(!par){
    var mine=r.asks.filter(function(a){return a.c==="u:"+MEID}).pop(),my=ANS[id+"__"+MEID];
    if(r.status==="covered")h+='<p class="state">'+esc(r.cov==="u:"+MEID?t("care.youStay"):t("care.staysX",{n:cName(r.cov)}))+'</p>';
    else if(my)h+='<p class="state">'+esc(t(my.r==="yes"?"care.youSaidYes":"care.youSaidNo"))+'</p>';
    else if(mine&&mine.r==="pending")h+='<p class="state">'+esc(t("care.askedYou",{n:nameOf(r.by)||t("partner"),k:r.kid||kidLabel()}))+'</p><div class="row"><button class="btn pri" data-act="ansMe2" data-v="yes" data-id="'+eid+'">'+IC.check+t("care.can2")+'</button><button class="btn" data-act="ansMe2" data-v="no" data-id="'+eid+'">'+t("care.cannot2")+'</button></div>';
    return h+'</div>';
  }
  if(r.status==="covered")h+='<p class="state">'+esc(t("care.staysCal",{n:cName(r.cov)}))+'</p>'+(calContact(r)?'<div class="row"><button class="btn wa wide" data-act="calSend" data-id="'+eid+'">'+IC.wa+esc(t("v30.calSend",{n:cName(r.cov)}))+'</button></div>':'')+'<div class="row" style="margin-top:var(--s2)"><button class="btn tert" data-act="reqReopen" data-id="'+eid+'">'+t("care.reopen")+'</button>'+del+'</div>';
  else if(pa&&isMemberId(pa.c)){var an=ansFor(id,pa.c);
    h+='<p class="state">'+esc(an?t(an.r==="yes"?"care.saidYes":"care.saidNo",{n:cName(pa.c)}):t("care.waitApp",{n:cName(pa.c)}))+'</p><div class="row"><button class="btn ghost sm" data-act="askNext" data-id="'+eid+'">'+t("care.askOther")+'</button>'+del+'</div>'}
  else if(pa&&pa.sent===false)h+='<p class="state">'+esc(t("v29.readySend",{n:cName(pa.c)}))+'</p><div class="row"><button class="btn wa wide" data-act="ask" data-id="'+eid+'" data-c="'+esc(pa.c)+'">'+IC.wa+esc(t("care.ask",{n:cName(pa.c)}))+'</button></div><div class="row" style="margin-top:var(--s2)">'+del+'</div>';
  else if(pa)h+='<p class="state">'+esc(t("care.waitWa",{n:cName(pa.c)}))+'</p><div class="row"><button class="btn pri" data-act="ansYes" data-id="'+eid+'">'+IC.check+t("care.yes")+'</button><button class="btn" data-act="ansNo" data-id="'+eid+'">'+t("care.no")+'</button></div><div class="row" style="margin-top:var(--s2)"><button class="btn tert" data-act="ask" data-id="'+eid+'" data-c="'+esc(pa.c)+'">'+t("care.writeAgain")+'</button>'+del+'</div>';
  else if(nx&&isMemberId(nx))h+='<div class="row"><button class="btn pri wide" data-act="askIn" data-id="'+eid+'" data-c="'+esc(nx)+'">'+IC.plus+esc(t("care.inapp",{n:cName(nx)}))+'</button></div><div class="row" style="margin-top:var(--s2)">'+del+'</div>';
  else if(nx)h+='<p class="state">'+esc(t("care.noApp",{n:cName(nx)}))+'</p><div class="row"><button class="btn wa wide" data-act="ask" data-id="'+eid+'" data-c="'+esc(nx)+'">'+IC.wa+esc(t("care.ask",{n:cName(nx)}))+'</button></div><div class="row" style="margin-top:var(--s2)">'+del+'</div>';
  else if(candidates(r).length)h+='<p class="state">'+esc(t("v31.allAsked"))+'</p><div class="row"><button class="btn pri wide" data-act="reqRestart" data-id="'+eid+'">'+t("v31.restart",{n:cName(candidates(r)[0])})+'</button></div><div class="row" style="margin-top:var(--s2)">'+del+'</div>';
  else h+='<p class="small muted" style="margin-top:var(--s2)">'+t(askList().length?"care.allAsked":"care.addFirst")+'</p><div class="row">'+del+'</div>';
  return h+'</div>';
}
function drawReqCards(){
  var el=$("reqList");if(!el)return;var par=isParent();
  var ids=keys(REQ).filter(function(id){var r=REQ[id];if(r.status==="cancelled")return false;if(par)return true;return r.asks.some(function(a){return a.c==="u:"+MEID})||r.cov==="u:"+MEID});
  ids.sort(function(a,b){var A=REQ[a],B=REQ[b];if((A.status==="open")!==(B.status==="open"))return A.status==="open"?-1:1;return A.s<B.s?-1:1});
  if(ids.length)el.innerHTML=ids.map(reqCard).join("");
}
document.addEventListener("click",function(e){
  var a=e.target.closest('[data-act="ansMe2"],[data-act="askNext"],[data-act="askIn"]');if(!a)return;e.stopImmediatePropagation();var id=a.dataset.id,r=REQ[id];if(!r)return;
  if(a.dataset.act==="ansMe2"){var v=a.dataset.v==="yes"?"yes":"no",k=id+"__"+MEID;ANS[k]={r:v,at:new Date().toISOString()};put("answers/"+k,ANS[k]);vib(v==="yes"?[12,60,24]:10);
    notifyPush(r.by,t(v==="yes"?"push.yesT":"push.noT",{n:myName()}),t("push.ansB",{t:r.title,w:reqWhen(r)}));drawAll();notice(t(v==="yes"?"msg.thanks2":"msg.declined2"));return}
  if(!guard())return;
  if(a.dataset.act==="askNext"){var pa=pendingAsk(r);if(pa)pa.r="no";saveReq(id);if(!autoAsk(id))drawAll();else{drawAll();var p2=pendingAsk(r);if(p2)notice(t("msg.askedIn",{n:cName(p2.c)}))}return}
  if(a.dataset.act==="askIn"){r.asks.push({c:a.dataset.c,at:new Date().toISOString(),r:"pending"});saveReq(id);notifyPush(a.dataset.c.slice(2),t("push.askT",{n:myName()}),t("push.askB",{t:r.title,w:reqWhen(r)}));drawAll();notice(t("msg.askedIn",{n:cName(a.dataset.c)}))}
},true);
/* aviso arriba del calendario para quien tiene una petición por responder */
function showAskBanner(){
  var sec=$("v-calendario"),old=sec&&sec.querySelector(".askban");if(old)old.remove();if(!sec||isParent()||TAB!=="calendario")return;
  var mine=keys(REQ).filter(function(id){var r=REQ[id];return r.status==="open"&&!ANS[id+"__"+MEID]&&r.asks.some(function(a){return a.c==="u:"+MEID&&a.r==="pending"})});
  if(!mine.length)return;var r=REQ[mine[0]],d=document.createElement("div");d.className="card askban hero";
  d.innerHTML='<h3>'+esc(t("care.askBanT",{n:nameOf(r.by)||t("partner")}))+'</h3><p>'+esc(r.title+" · "+cap(reqWhen(r)))+'</p><div class="row"><button class="btn pri" data-act="ansMe2" data-v="yes" data-id="'+esc(mine[0])+'">'+IC.check+t("care.can2")+'</button><button class="btn" data-act="ansMe2" data-v="no" data-id="'+esc(mine[0])+'">'+t("care.cannot2")+'</button></div>';
  sec.prepend(d);
}

/* ==== Notificaciones push (Firebase Cloud Messaging) ==== */
async function pushInit(){
  var C=window.Capacitor;if(!remote||!CONF.push||!(C&&C.isNativePlatform&&C.isNativePlatform()))return;
  var P=C.Plugins&&C.Plugins.PushNotifications;if(!P)return;
  try{var p=await P.checkPermissions();if(p.receive!=="granted")p=await P.requestPermissions();if(p.receive!=="granted")return;
    await P.removeAllListeners();
    P.addListener("registration",function(tk){sb.from("push_tokens").upsert({user_id:MEID,family_id:FAM,token:tk.value,updated_at:new Date().toISOString()}).then(function(){})});
    P.addListener("pushNotificationActionPerformed",function(){goTab(isParent()?"cuidadores":"calendario")});
    await P.register();
  }catch(e){}
}
function notifyPush(uid,title,body){if(!remote||!CONF.push||!uid||uid===MEID)return;try{sb.functions.invoke("notify",{body:{to:uid,title:title,body:body}}).catch(function(){})}catch(e){}}

/* ==== Vacaciones o excedencia de un solo día: ¿este día o varios? ==== */
var SELSTEP=null;
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-selact]");if(!b)return;var k=b.dataset.selact,ds=selKeys();
  if(k==="one"){e.stopImmediatePropagation();var kd=SELSTEP.kind;SELSTEP=null;applySel(kd);return}
  if(k==="range"){e.stopImmediatePropagation();SELSTEP.mode="range";drawDock();var i=$("selTo");if(i)i.focus();return}
  if(k==="rangeOk"){e.stopImmediatePropagation();var a=$("selFrom").value,z=$("selTo").value;if(!isDate(a)||!isDate(z)||z<a){msg(t("sel.badRange"));return}SEL={};for(var s=a;s<=z;s=addDays(s,1))SEL[s]=1;var kd2=SELSTEP.kind;SELSTEP=null;applySel(kd2);return}
  if(k==="stepBack"){e.stopImmediatePropagation();SELSTEP=null;drawDock();return}
  if(k==="clear")SELSTEP=null;
},true);

document.addEventListener("click",function(e){var a=e.target.closest('[data-act="daysLaterOk"]');if(!a)return;var v=parseInt($("daysLaterIn").value,10);if(isNaN(v))return;MY.total=Math.max(0,Math.min(60,v));try{localStorage.removeItem("relevo-days-later")}catch(x){}saveMine();drawAll();msg(t("msg.done"))});
/* ==== Familia v22: lado de cada familiar (lo corrigen los padres), quitar a alguien, eliminar la cuenta ==== */
function memberSide(u){var d=PPL[u]||{};return String((CFG.sides||{})[u]||d.side||"")}
function membersHtml(par){
  if(!remote)return "";var ids=keys(MROLE).filter(function(u){return u!==MEID});if(!ids.length)return "";
  var nPar=keys(MROLE).filter(function(u){return MROLE[u]==="parent"}).length,hasPar=people().some(function(p){return p.parent});
  return '<h4 class="sub-h">'+t("fam.members")+'</h4><div class="list mlist">'+ids.map(function(u){var full=MROLE[u]==="parent",d=PPL[u]||{},rl=roleOf(d),asks=!full&&isParentRole(d.role),eu=esc(u);
    return '<div class="mrow"><span class="mt"><b>'+esc(nameOf(u))+'</b><span class="small muted">'+esc(treeSub(rl,memberSide(u)))+' · '+t(full?"fam.full":"fam.view")+(asks?' · '+t("fam.asks"):'')+'</span>'+
      (par&&!full&&relRole(rl)&&hasPar?'<label class="fld mside">'+t("tree.side")+'<select data-mside="'+eu+'">'+sideOptions(memberSide(u))+'</select></label>':'')+'</span>'+
      (par?'<span class="mact"><button class="btn sm '+(full?'danger':'ghost')+'" data-act="setAccess" data-u="'+eu+'" data-v="'+(full?'family':'parent')+'"'+(!full&&nPar>=2?' disabled':'')+'>'+t(full?"fam.take":"fam.give")+'</button>'+
        (full?'':'<button class="btn sm danger" data-act="removeMember" data-u="'+eu+'">'+t("fam.remove")+'</button>')+'</span>':'')+'</div>'}).join("")+'</div>'+(par&&nPar>=2?'<p class="caption">'+t("fam.max")+'</p>':'');
}
function setAccess(u,v){if(!isParent()||!MROLE[u])return;
  sb.from("members").update({role:v}).eq("user_id",u).then(function(x){if(x.error){msg(/dos personas|two/i.test(x.error.message||"")||v==="parent"?t("fam.max"):t("msg.saveErr"));return}MROLE[u]=v;drawAll();msg(t(v==="parent"?"fam.given":"fam.taken",{n:nameOf(u)}))})}
document.addEventListener("change",function(e){var x=e.target;if(!x.dataset||!x.dataset.mside)return;if(!guard())return;CFG.sides=CFG.sides||{};CFG.sides[x.dataset.mside]=x.value;saveCfg();drawAll()});
document.addEventListener("click",function(e){
  var a=e.target.closest('[data-act="removeMember"]');if(a){e.stopImmediatePropagation();if(!guard())return;var u=a.dataset.u,n=nameOf(u);
    var box=a.closest(".mrow");if(box.querySelector(".confirm"))return;var c=document.createElement("div");c.className="confirm";
    c.innerHTML='<p>'+esc(t("fam.removeQ",{n:n}))+'</p><div class="row"><button class="btn danger" data-act="removeMemberOk" data-u="'+esc(u)+'">'+t("fam.removeOk")+'</button><button class="btn ghost" data-act="confirmNo">'+t("exc.no")+'</button></div>';box.appendChild(c);c.querySelector("button").focus();return}
  var b=e.target.closest('[data-act="removeMemberOk"]');if(b){e.stopImmediatePropagation();var u2=b.dataset.u,n2=nameOf(u2);
    sb.from("members").delete().eq("user_id",u2).then(function(x){if(x.error){msg(t("msg.saveErr"));return}delete MROLE[u2];delete PPL[u2];drawAll();msg(t("fam.removed",{n:n2}))});return}
  var no=e.target.closest('[data-act="confirmNo"]');if(no){e.stopImmediatePropagation();no.closest(".confirm").remove();return}
  /* eliminar la cuenta: siempre con una segunda confirmación */
  var d=e.target.closest('[data-act="delAcc"]');if(d){e.stopImmediatePropagation();openDelAcc();return}
  if(e.target.closest('[data-act="delAccNo"]')){e.stopImmediatePropagation();closeDelAcc();return}
  var ok=e.target.closest('[data-act="delAccOk"]');if(ok){e.stopImmediatePropagation();ok.disabled=true;
    var wipe=function(){try{Object.keys(localStorage).filter(function(k){return /^(vac27|relevo)-/.test(k)}).forEach(function(k){localStorage.removeItem(k)})}catch(x){}};
    if(!remote){wipe();location.reload();return}
    ok.querySelector("span").textContent=t("acc.deleting");var er=$("delAccErr");if(er)er.hidden=true;
    sb.functions.invoke("delete-account",{body:{confirm:"DELETE"}}).then(async function(r){if(r.error||!r.data||!r.data.deleted){delAccFail(ok);return}
      try{await sb.auth.signOut()}catch(x){}wipe();alert(t("acc.deleted"));location.reload()}).catch(function(){delAccFail(ok)});
  }
},true);

/* ==== Calendario v23: la barra sigue tras marcar, leyenda aparte y solo con lo visible, menú de vista ==== */
var SELDONE=null,SELMORE=false;
var _drawDock0=drawDock;
drawDock=function(){
  var dock=$("dock"),bar=$("modeBar"),ds=selKeys();
  if(SELDONE&&!ds.length){bar.className="selbar";dock.hidden=false;
    bar.innerHTML='<div class="sb-done" role="status"><span class="ok-ic" aria-hidden="true">'+IC.check+'</span><b>'+esc(SELDONE.txt)+'</b></div><p class="sb-q">'+t("sel.more")+'</p>'+
      '<div class="sb-acts three"><button class="sb-act req" data-selact="done">'+t("sel.doneBtn")+'</button><button class="sb-act" data-selact="more">'+t("sel.moreYes")+'</button><button class="sb-act" data-selact="undo">'+t("msg.undo")+'</button></div>';return}
  if(SELMORE&&!ds.length){bar.className="selbar";dock.hidden=false;bar.innerHTML='<div class="sb-head"><div><b>'+t("sel.tapMore")+'</b></div><button class="btn sm ghost" data-selact="done">'+t("sel.doneBtn")+'</button></div>';return}
  dock.hidden=!ds.length;if(!ds.length){bar.innerHTML="";return}
  _drawDock0();
};
var _applySel0=applySel;
applySel=function(kind){
  var prev={mv:clone(MV),me:clone(ME)},before=mvY().length+meY().length;
  var _msg=msg;msg=function(txt,act){SELDONE={txt:txt,undo:act&&act.fn}};
  try{_applySel0(kind)}finally{msg=_msg}
  SELMORE=false;drawDock();
};
document.addEventListener("click",function(e){var b=e.target.closest("[data-selact]");if(!b)return;var k=b.dataset.selact;
  if(k==="more"){e.stopImmediatePropagation();SELDONE=null;SELMORE=true;drawDock();return}
  if(k==="undo"){e.stopImmediatePropagation();var f=SELDONE&&SELDONE.undo;SELDONE=null;SELMORE=false;if(f)f();drawDock();return}
  if(k==="done"){e.stopImmediatePropagation();SELDONE=null;SELMORE=false;drawDock();return}
},true);
/* tocar un día nuevo tras marcar empieza otra selección */
var _toggleSel0=toggleSel;toggleSel=function(s){SELDONE=null;_toggleSel0(s)};

/* leyenda: solo lo que aparece en el mes que se ve */
function legendItems(){
  var has={},ps=people(),y=YEAR,m=CM;
  D.forEach(function(x){var s=x.s;if(VIEW==="month"&&+s.slice(5,7)-1!==m)return;var k=cellClass(s);
    if(MV[s])has.me=1;if(OV[s])has.partner=1;if(ME[s]||OE[s])has.exc=1;if(HS[s]===1)has.hol=1;if(k.cf)has.sch=1;if(/\bneed\b/.test(k.c))has.need=1;if(carerOf(k)||(k.rq&&k.rq.ok))has.cov=1;});
  var out=[],cols=["var(--mv)","var(--wv)","var(--p3)"],nm=function(p){return esc(p.me&&!MY.name?p.name:String(p.name).trim().split(/\s+/)[0])};
  if(has.me&&ps[0])out.push('<span><i class="lk ln me"></i>'+nm(ps[0])+'</span>');
  if(has.partner)out.push('<span><i class="lk ln pa"></i>'+(ps[1]?nm(ps[1]):t("partner"))+'</span>');
  if(has.exc)out.push('<span><i class="lk ln me ex"></i>'+t("leg.exc2")+'</span>');
  if(has.hol)out.push('<span><i class="lk ln hol"></i>'+t("leg.hol")+'</span>');
  if(has.sch)out.push('<span><i class="lk ln ns"></i>'+t("leg.noSchool")+'</span>');
  if(has.need)out.push('<span><i class="lk ln unc"></i>'+t("leg.needs")+'</span>');
  if(has.cov)out.push('<span><i class="lk ln cov"></i>'+t("leg.covered2")+'</span>');
  return out;
}
function legend(){return ""}
function drawLegend(){
  var w=$("legWrap");if(!w)return;var it=TAB==="calendario"?legendItems():[];
  if(!it.length){w.hidden=true;w.innerHTML="";return}
  var open=lget("relevo-leg")!=="0";w.hidden=false;
  w.innerHTML='<details class="leg-dd"'+(open?' open':'')+'><summary>'+t("leg.title")+' <span class="leg-n">'+it.length+'</span></summary><div class="leg-row">'+it.join("")+'</div></details>';
}
document.addEventListener("toggle",function(e){if(e.target.classList&&e.target.classList.contains("leg-dd"))lset("relevo-leg",e.target.open?"1":"0")},true);

/* menú de vista (hamburguesa): Mes · Año · Hoy */
function calMenuHtml(){return '<div class="calmenu-wrap"><button class="ib" id="calMenuBtn" aria-haspopup="menu" aria-expanded="false" aria-controls="calMenu" aria-label="'+esc(t("cal.menu"))+'">'+IC.menu+'</button>'+
  '<div class="calmenu" id="calMenu" role="menu" hidden>'+
  '<button role="menuitemradio" aria-checked="'+(VIEW==="month")+'" data-calview="month">'+IC.calendario+'<span>'+t("cal.vMonth")+'</span></button>'+
  '<button role="menuitemradio" aria-checked="'+(VIEW==="year")+'" data-calview="year">'+IC.grid+'<span>'+t("cal.vYear")+'</span></button>'+'</div></div>'}
function toggleCalMenu(open){var m=$("calMenu"),b=$("calMenuBtn");if(!m)return;open=open==null?m.hidden:open;m.hidden=!open;b.setAttribute("aria-expanded",String(open));if(open){var f=m.querySelector('[aria-checked="true"]')||m.querySelector("button");f.focus()}}
document.addEventListener("click",function(e){
  if(e.target.closest("#calMenuBtn")){e.stopImmediatePropagation();toggleCalMenu();return}
  var v=e.target.closest("[data-calview]");if(v){e.stopImmediatePropagation();VIEW=v.dataset.calview;lset("vac27-view",VIEW);SEL={};SELDONE=null;SELMORE=false;drawAll();var b=$("calMenuBtn");if(b)b.focus();return}
  if(!e.target.closest("#calMenu")){var m=$("calMenu");if(m&&!m.hidden)toggleCalMenu(false)}
},true);
document.addEventListener("keydown",function(e){var m=$("calMenu");if(!m||m.hidden)return;var items=[].slice.call(m.querySelectorAll("button")),i=items.indexOf(document.activeElement);
  if(e.key==="Escape"){toggleCalMenu(false);$("calMenuBtn").focus()}else if(e.key==="ArrowDown"){e.preventDefault();items[(i+1)%items.length].focus()}else if(e.key==="ArrowUp"){e.preventDefault();items[(i+items.length-1)%items.length].focus()}});

/* ==== Momentos de relevo: la alegría llega cuando el testigo pasa, no en cada toque ==== */
var RELAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="ra" d="M6.2 15.5A7 7 0 0 1 12 5h1.5"/><path class="ra" d="M11.5 3.2 14 5l-2.5 1.8"/><path class="rb" d="M17.8 8.5A7 7 0 0 1 12 19h-1.5"/><path class="rb" d="M12.5 20.8 10 19l2.5-1.8"/><circle cx="12" cy="12" r="1.6"/></svg>';
function batonSeen(k){return (lget("relevo-baton")||"").split(",").indexOf(k)>-1}
function batonMark(k){var a=(lget("relevo-baton")||"").split(",").filter(Boolean);if(a.indexOf(k)<0){a.push(k);lset("relevo-baton",a.slice(-200).join(","))}}
/* 1 · una petición queda cubierta: el testigo cambia de manos una vez */
var _reqCard0=reqCard;
reqCard=function(id,idx){
  var h=_reqCard0(id,idx),r=REQ[id];if(!r||r.status!=="covered"||!r.cov)return h;
  var fresh=!batonSeen("r:"+id);if(fresh){batonMark("r:"+id);if(isParent())vib([12,60,24])}
  return h.replace('<p class="state">','<p class="state relay-done"><span class="baton'+(fresh?' go':'')+'">'+RELAY+'</span>');
};
/* 3 · marcar días que dejan un mes cubierto */
function needIn(m){var n=0;D.forEach(function(x){if(+x.s.slice(5,7)-1===m&&/\bneed\b/.test(cellClass(x.s).c))n++});return n}
var _applySel1=applySel;
applySel=function(kind){
  var m=CM,before=needIn(m);_applySel1(kind);recalc();var after=needIn(m);
  if(before>0&&after===0&&SELDONE){SELDONE.txt+=" "+t("joy.monthCovered",{m:L().months[m]});SELDONE.joy=true;vib([12,60,24]);drawDock()}
};
var _drawDock1=drawDock;
drawDock=function(){_drawDock1();if(SELDONE&&SELDONE.joy){var ic=document.querySelector("#modeBar .ok-ic");if(ic&&!ic.classList.contains("baton")){ic.classList.add("baton","go");ic.innerHTML=RELAY}}};
/* 4 · todo el año cubierto: una vez por año */
var _drawPlan1=drawPlan;
drawPlan=function(){
  _drawPlan1();var u=document.querySelector("#planOut .unc .unc-sum b");if(!u||u.textContent!=="0"||!NS)return;
  var k="y:"+YEAR,fresh=!batonSeen(k);if(fresh)batonMark(k);
  var card=u.closest(".unc");card.classList.add("unc-all");
  card.querySelector("h3").insertAdjacentHTML("afterend",'<p class="relay-done all"><span class="baton'+(fresh?' go':'')+'">'+RELAY+'</span><span>'+t("joy.yearCovered",{y:YEAR})+'</span></p>');
};

/* ==== Activación v24: llegar cuanto antes a «estos días no los cubre nadie» ==== */
/* 1 · en la introducción, los hijos y su cole (con «Más tarde») */
onbSteps=function(){return ONBD&&ONBD.kind==="family"?["hi","who","how","gcal"]:["hi","who","kids","days","how","gcal"]};
var _drawOnb0=drawOnb;
drawOnb=function(){
  if(!ONBD){_drawOnb0();return drawOnb()}
  var st=onbSteps(),n=Math.min(ONB,st.length-1),k=st[n];
  _drawOnb0();
  var body=document.querySelector("#onb .onb-body");if(!body)return;
  if(k==="hi"){var p=body.querySelector("p");if(p)p.insertAdjacentHTML("afterend",'<p class="caption onb-time">'+t("onb3.time",{n:st.length})+'</p>')}
  if(k==="kids"){
    ONBD.kids=ONBD.kids&&ONBD.kids.length?ONBD.kids:[{n:"",s:""}];
    var sch=keys(SCH).map(function(id){return SCH[id].name}).filter(Boolean);
    body.innerHTML=''+artIcon("school")+'<h2 id="onbT">'+t("onb3.kidsT")+'</h2><p>'+t("onb3.kidsP")+'</p>'+
      '<div class="onb-kids">'+ONBD.kids.map(function(x,i){return '<div class="okid"><label class="fld">'+t("kids.childName")+'<input data-okn="'+i+'" maxlength="30" value="'+esc(x.n)+'" autocomplete="off"></label><label class="fld">'+t("kids.childSchool")+'<input data-oks="'+i+'" maxlength="80" list="oSchools" value="'+esc(x.s)+'" autocomplete="off"></label></div>'}).join("")+'</div>'+
      '<datalist id="oSchools">'+sch.map(function(s){return '<option value="'+esc(s)+'">'}).join("")+'</datalist>'+
      (ONBD.kids.length<4?'<button class="btn ghost sm" data-onbx="addkid" type="button">'+t("onb3.addKid")+'</button>':'')+'<p class="caption">'+t("onb3.kidsHint")+'</p>';
    var row=document.querySelector("#onb .onb-foot .row"),nx=row&&row.querySelector('[data-onb="next"]');
    if(nx&&!row.querySelector('[data-onb="later"]'))nx.insertAdjacentHTML("beforebegin",'<button class="btn ghost" data-onbx="later">'+t("onb2.later")+'</button>');
    var f=body.querySelector("[data-okn]");if(f)f.focus();
  }
};
var _onbRead0=onbRead;
onbRead=function(){_onbRead0();if(!ONBD)return;[].forEach.call(document.querySelectorAll("[data-okn]"),function(i){var k=+i.dataset.okn;ONBD.kids[k]=ONBD.kids[k]||{n:"",s:""};ONBD.kids[k].n=i.value.trim()});[].forEach.call(document.querySelectorAll("[data-oks]"),function(i){var k=+i.dataset.oks;ONBD.kids[k]=ONBD.kids[k]||{n:"",s:""};ONBD.kids[k].s=i.value.trim()})};
document.addEventListener("click",function(e){
  var b=e.target.closest('[data-onbx="addkid"]');if(b){e.stopImmediatePropagation();onbRead();ONBD.kids.push({n:"",s:ONBD.kids[ONBD.kids.length-1].s});drawOnb();var all=document.querySelectorAll("[data-okn]");all[all.length-1].focus();return}
  var l=e.target.closest('[data-onbx="later"]');if(l&&ONBD&&onbSteps()[ONB]==="kids"){e.stopImmediatePropagation();onbRead();ONBD.kids=[];ONB++;drawOnb()}
},true);
function onbSaveKids(list){
  var n=0;(list||[]).forEach(function(x){if(!x.n||kidByName(x.n))return;
    var id=keys(SCH).filter(function(i){return x.s&&String(SCH[i].name).toLowerCase()===x.s.toLowerCase()})[0];
    if(!id){id=uid();SCH[id]={name:x.s,kid:"",events:[]}}
    var have=String(SCH[id].kid||"").split(/\s*,\s*/).filter(Boolean);have.push(x.n);SCH[id].kid=have.join(", ");saveSchool(id);n++});
  if(n)recalc();return n;
}
var _endOnb0=endOnb;
endOnb=function(save){onbRead();var kids=ONBD&&ONBD.kind==="parent"?ONBD.kids:null;_endOnb0(save);if(save&&kids&&canWrite&&isParent()&&onbSaveKids(kids))drawAll()};

/* 2 · «Primeros pasos» en el calendario, hasta completarlos */
function setupItems(){
  var ks=kidsList().length>0,o=remote?!!other():true;
  return [["kids",ks],["school",NS>0],["days",mvY().length>0||meY().length>0],["partner",o],["contacts",askList().length>0]].filter(function(x){return x[0]!=="partner"||remote});
}
/* lista de primeros pasos: arriba del todo, plegada (acordeón del DS) hasta que todo está hecho */
var SETUPOPEN=false;
function showSetup(){
  var sec=$("v-calendario"),old=sec&&sec.querySelector(".setup");if(old)old.remove();
  if(!sec||TAB!=="calendario"||!isParent()||ONB!=null||lget("relevo-setup-hide-"+MEID))return;
  var it=setupItems(),done=it.filter(function(x){return x[1]}).length;if(done===it.length)return;
  var d=document.createElement("section");d.className="card setup rl-acc__item"+(SETUPOPEN?" is-open":"");d.setAttribute("aria-labelledby","setupT");
  d.innerHTML='<h2 class="rl-acc__head"><button type="button" class="setup-trig" id="setupT" data-setup="toggle" aria-expanded="'+SETUPOPEN+'" aria-controls="setupPanel">'+
      '<span class="setup-titles"><span class="setup-title">'+t("setup.title")+'</span><span class="setup-n">'+t("setup.prog",{d:done,t:it.length})+'</span></span>'+
      '<svg class="setup-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2>'+
    '<div class="setup-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+it.length+'" aria-valuenow="'+done+'" aria-label="'+esc(t("setup.title"))+'"><i style="width:'+Math.round(done/it.length*100)+'%"></i></div>'+
    '<div class="setup-panel" id="setupPanel" role="region" aria-labelledby="setupT"'+(SETUPOPEN?'':' hidden')+'>'+
    '<ol class="setup-list">'+it.map(function(x){return '<li class="'+(x[1]?'ok':'')+'">'+(x[1]?'<span class="ck" aria-hidden="true">'+IC.check+'</span><span>'+t("setup."+x[0])+'</span><span class="sr">'+t("setup.done")+'</span>':'<button class="tbtn2" data-setup="'+x[0]+'"><span class="ck" aria-hidden="true"></span><span><b>'+t("setup."+x[0])+'</b><small>'+t("setup."+x[0]+"P")+'</small></span>'+IC.chev+'</button>')+'</li>'}).join("")+'</ol>'+
    '<button class="btn tert sm" data-setup="hide">'+t("setup.hide")+'</button></div>';
  sec.insertBefore(d,sec.firstChild);
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-setup]");if(!b)return;var k=b.dataset.setup;
  if(k==="toggle"){SETUPOPEN=!SETUPOPEN;var sc=b.closest(".setup");sc.classList.toggle("is-open",SETUPOPEN);b.setAttribute("aria-expanded",SETUPOPEN);$("setupPanel").hidden=!SETUPOPEN;return}
  if(k==="hide"){lset("relevo-setup-hide-"+MEID,"1");b.closest(".setup").remove();msg(t("setup.hidden"));return}
  if(k==="kids"){goTab("escuelas");openKidForm()}
  else if(k==="school"){var k0=kidsList()[0];goTab("escuelas");if(k0){KIDSEL=k0.name;drawAll();var f=document.querySelector('[data-act="schFile"]');if(f)f.scrollIntoView({block:"center"})}}
  else if(k==="days"){var c=document.querySelector("#mcard button.dc:not(.wk)");if(c){c.focus();c.scrollIntoView({block:"center"})}msg(t("setup.daysTip"))}
  else if(k==="partner"){goTab("ajustes");var pb=$("partnerBox");if(pb){pb.open=true;pb.scrollIntoView({block:"center"})}}
  else if(k==="contacts"){CARESEC="contacts";lset("relevo-care-sec","contacts");goTab("cuidadores");openContactForm()}
});
var _showIntro0=showIntro;showIntro=function(){_showIntro0();showSetup()};

/* 3 · estados vacíos con una acción clara */
var _drawPlan2=drawPlan;
drawPlan=function(){_drawPlan2();if(NS)return;var u=document.querySelector("#planOut .unc");if(u&&!u.querySelector("[data-setup]"))u.insertAdjacentHTML("beforeend",'<button class="btn pri" data-setup="'+(kidsList().length?"school":"kids")+'">'+t(kidsList().length?"empty.addSchoolCal":"empty.addKid")+'</button>')};
var _drawAskList0=drawAskList;
drawAskList=function(){_drawAskList0();if(askList().length)return;var el=$("contacts");if(el)el.innerHTML='<div class="empty-cta">'+($("reqList").querySelector(".card.empty")?"":artIcon("care"))+'<p class="muted small">'+t("empty.contactsP")+'</p></div>'};

/* ==== Pedir cuidador v25: eliges de tu lista a quién pedírselo; sin formularios ni «compromisos» ==== */
var SELPICK=false;
function freeAll(id,a,b){if(!isMemberId(id))return null;for(var s=a;s<=b;s=addDays(s,1))if(!freeDuring(id.slice(2),s,W0,W1))return false;return true}
function pickerHtml(from,to){
  var L=askList();
  if(!L.length)return '<p class="pick-empty">'+t("pick.none")+'</p><button class="btn pri" data-setup="contacts">'+t("pick.addFirst")+'</button>';
  return '<ul class="pick-list">'+L.map(function(id,i){var mem=isMemberId(id),nm=cName(id),fr=freeAll(id,from,to),p=mem?(people().filter(function(x){return "u:"+x.id===id})[0]||{}):null,c=mem?null:CON[id];
    var sub=mem?treeSub(p.role,memberSide(p.id)):(c.role?treeSub(c.role,c.side):c.rel)||"";
    return '<li><button class="pick" data-pick="'+esc(id)+'" data-from="'+from+'" data-to="'+to+'"><span class="av contact-av" aria-hidden="true">'+esc(initials(nm))+'</span><span class="pk-t"><b>'+esc(nm)+'</b><small>'+esc(sub)+(sub?' · ':'')+esc(t(mem?"pick.viaApp":"pick.viaWa"))+'</small></span>'+
      (fr===false?'<span class="pill">'+t("pick.busy")+'</span>':fr===true?'<span class="pill ok">'+t("pick.free")+'</span>':'')+'<span class="pk-n" aria-hidden="true">'+(i+1)+'</span></button></li>'}).join("")+'</ul><p class="caption">'+t("pick.order")+'</p>';
}
function askPerson(from,to,cid){
  if(!guard())return null;
  var bx=$("askNew"),wf=$("anWhat")&&$("anWhat").value.trim();if(bx)delete bx.dataset.what;
  var id=uid(),r=normReq({title:wf||t("req.defTitle",{k:kidLabel()}),s:from,e:to,by:MEID,status:"open",asks:[{c:cid,at:new Date().toISOString(),r:"pending",sent:isMemberId(cid)}]});REQ[id]=r;saveReq(id);
  if(isMemberId(cid)){notifyPush(cid.slice(2),t("push.askT",{n:myName()}),t("push.askB",{t:r.title,w:reqWhen(r)}));return t("pick.sentApp",{n:cName(cid)})}
  return t("v29.createdWa",{n:cName(cid)});
}
/* en el calendario: «Pedir cuidador» abre la lista en la misma barra */
var _drawDock2=drawDock;
drawDock=function(){
  var ds=selKeys();
  if(SELDONE&&SELDONE.req&&!ds.length){var dk=$("dock"),br=$("modeBar");dk.hidden=false;br.className="selbar";br.innerHTML='<div class="sb-done" role="status"><span class="ok-ic" aria-hidden="true">'+IC.check+'</span><b>'+esc(SELDONE.txt)+'</b></div><div class="sb-acts two" style="margin-top:var(--s2)"><button class="sb-act" data-selact="seeReq">'+t("pick.seeReq")+'</button><button class="sb-act req" data-selact="done">'+t("sel.doneBtn")+'</button></div>';return}
  if(!SELPICK||!ds.length){SELPICK=false;return _drawDock2()}
  var dock=$("dock"),bar=$("modeBar");dock.hidden=false;bar.className="selbar";
  bar.innerHTML='<div class="sb-head"><div><b>'+t("pick.title")+'</b><span>'+esc(rangeTxt(ds))+'</span></div><button class="ib-sm" data-selact="pickBack" aria-label="'+esc(t("onb.back"))+'">'+IC.left+'</button></div>'+pickerHtml(ds[0],ds[ds.length-1]);
};
document.addEventListener("click",function(e){
  var b=e.target.closest('[data-selact="req"],[data-selact="pickBack"]');
  var sr=e.target.closest('[data-selact="seeReq"]');if(sr){e.stopImmediatePropagation();SELDONE=null;goTab("cuidadores");return}
  if(b){e.stopImmediatePropagation();SELPICK=b.dataset.selact==="req";drawDock();var f=document.querySelector("#modeBar .pick");if(f&&SELPICK)f.focus();return}
  var p=e.target.closest("[data-pick]");if(!p)return;e.stopImmediatePropagation();
  var txt=askPerson(p.dataset.from,p.dataset.to,p.dataset.pick);if(!txt)return;
  if(p.closest("#modeBar")){SEL={};SELPICK=false;SELDONE={txt:txt,req:true};drawAll()}
  else{ASKNEW=false;drawAll();notice(txt);var c=$("reqList");if(c)c.scrollIntoView({block:"start"})}
},true);
/* en Cuidadores: un botón, las fechas y la lista */
var ASKNEW=false;
function drawAskNew(){
  var box=$("askNew");if(!box)return;var par=isParent();box.hidden=!par;if(!par)return;
  if(!ASKNEW){box.innerHTML='<button class="btn pri wide" data-asknew="open">'+IC.plus+t("sel.req")+'</button><p class="caption" style="margin:var(--s2) 0 0">'+t("pick.tipCal")+'</p>';return}
  var a=box.dataset.from||TODAY,z=box.dataset.to||a;
  box.innerHTML='<div class="sb-head"><div><b>'+t("pick.title")+'</b></div><button class="ib-sm" data-asknew="close" aria-label="'+esc(t("sel.cancel"))+'">'+IC.x+'</button></div>'+
    '<div class="grid2 sb-range"><label class="fld">'+t("care.from")+'<input type="date" id="anFrom" value="'+a+'"></label><label class="fld">'+t("care.to")+'<input type="date" id="anTo" min="'+a+'" value="'+z+'"></label></div><label class="fld">'+t("v29.whatFor")+'<input id="anWhat" maxlength="60" autocomplete="off" value="'+esc(box.dataset.what||"")+'"></label>'+pickerHtml(a,z<a?a:z);
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-asknew]");if(!b)return;ASKNEW=b.dataset.asknew==="open";drawAskNew();if(ASKNEW){var i=$("anFrom");if(i)i.focus()}});
document.addEventListener("change",function(e){if(e.target.id==="anFrom"||e.target.id==="anTo"){var box=$("askNew"),a=$("anFrom").value,z=$("anTo").value;if(!isDate(a))return;if(!isDate(z)||z<a)z=a;box.dataset.from=a;box.dataset.to=z;drawAskNew()}});
/* newReqFor (desde la ficha del día) también abre la lista */
newReqFor=function(s,e2){var box=$("askNew");if(box){box.dataset.from=s||TODAY;box.dataset.to=e2||s||TODAY}CARESEC="events";lset("relevo-care-sec","events");ASKNEW=true;goTab("cuidadores");var b=$("askNew");if(b)b.scrollIntoView({block:"start"})};

/* ==== v26 ==== */
/* ilustraciones: un icono de línea en una placa de marca, siempre con sentido */
function artIcon(k){return ""}/* ilustraciones apagadas por ahora (dic. 2026); la versión anterior sigue debajo */
function artIcon0(k){if(/^(relay|school|days|kids|care)$/.test(k))return '<span class="art art-img art-'+k+'" aria-hidden="true"><img src="icons/art-'+k+'.png" alt="" width="96" height="96"></span>';var m={relay:typeof RELAY!=="undefined"?RELAY:IC.calendario,school:IC.escuelas,days:IC.calendario,care:IC.cuidadores,plan:IC.plan};return '<span class="art art-'+k+'" aria-hidden="true">'+(m[k]||m.relay)+'</span>'}
function img(n,cls){var k={babysitter:"care",grandparents:"care",school:"school",backpack:"school",calendar:"days",suitcase:"days",family:"relay"}[n]||"relay";return artIcon(k)}
/* papeles: «Madre» o «Padre» (dos madres o dos padres valen); sin «Madre o padre» */
function roleOptions(sel,withParents){if(sel==="parent")sel="";return (withParents&&!sel?'<option value="" selected disabled>'+esc(t("role.pick"))+'</option>':'')+roleList().filter(function(r){return r!=="parent"&&(withParents||!isParentRole(r))}).map(function(r){return '<option value="'+r+'"'+(r===sel?' selected':'')+'>'+esc(roleName(r))+'</option>'}).join("")}
/* menú de personas: ir a tu perfil */
var _drawDropdown0=drawDropdown;
drawDropdown=function(){_drawDropdown0();var dd=$("dd"),first=dd.querySelector(".who-row");if(first){var b=document.createElement("button");b.className="who-row who-me";b.dataset.act="myProfile";b.innerHTML=first.innerHTML+'<span class="go" aria-hidden="true">'+IC.chev+'</span>';b.setAttribute("aria-label",t("people.myProfile"));first.replaceWith(b)}
};
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="myProfile"]');if(!a)return;e.stopImmediatePropagation();PREVTAB=TAB==="perfil"?PREVTAB:TAB;toggleDD(false);goTab("perfil");window.scrollTo(0,0)},true);
/* la barra de abajo siempre 8 px por encima del menú: se mide la altura real del menú */
function syncNavH(){var n=document.querySelector(".nav");if(n&&n.offsetHeight)document.documentElement.style.setProperty("--nav-real",n.offsetHeight+"px")}
window.addEventListener("resize",syncNavH);setTimeout(syncNavH,300);
var _drawDock3=drawDock;drawDock=function(){_drawDock3();syncNavH()};

/* ==== v28: onboarding corto, hijos con botón al alcance del pulgar, perfil aparte y Cuidadores con contactos y eventos ==== */
var PREVTAB="calendario";

/* ---- avisos y celebraciones que no cortan el flujo ---- */
function notice(text,kind){
  var el=$("notice");if(!el){el=document.createElement("div");el.id="notice";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el)}
  clearTimeout(el._t);el.className="notice "+(kind||"ok");
  el.innerHTML='<span class="n-ic" aria-hidden="true">'+(kind==="busy"?'<i class="spin"></i>':IC.check)+'</span><span class="n-t">'+esc(text)+'</span>';
  void el.offsetWidth;el.classList.add("show");
  el._t=setTimeout(function(){el.classList.remove("show")},kind==="busy"?7000:4200);
}
function joyKey(k){return "relevo-joy-"+MEID+"-"+k}
function celebrate(k,text){if(lget(joyKey(k)))return false;lset(joyKey(k),"1");notice(text,"joy");vib([12,60,24]);return true}
var JOY=[["kid",function(){return kidsList().length>0},"joy.kid"],["school",function(){return NS>0},"joy.school"],["days",function(){return mvY().length>0},"joy.days"],["contact",function(){return conList().length>0},"joy.contact"],["ask",function(){return keys(REQ).some(function(id){return REQ[id].asks.some(function(a){return a.sent!==false})})},"joy.ask"]];
/* la primera vez que se completa cada paso se felicita; a quien ya tenía datos no se le felicita de golpe */
function checkJoy(){
  if(ONB!=null||GATE||!MEID||SHEET)return;
  var init=lget("relevo-joy-init-"+MEID),first=null;
  JOY.forEach(function(j){if(lget(joyKey(j[0]))||!j[1]())return;lset(joyKey(j[0]),"1");if(init&&!first)first=j});
  if(!init){lset("relevo-joy-init-"+MEID,"1");return}
  if(first){notice(t(first[2]),"joy");vib([12,60,24])}
}

/* ---- hoja inferior para formularios: la acción al final y «Cancelar» debajo ---- */
var FS=null;
function openForm(o){
  closeForm(true);LASTFOCUS=document.activeElement;
  var bg=$("fsBg"),sh=$("fsheet");
  if(!bg){bg=document.createElement("div");bg.id="fsBg";bg.className="fs-bg";bg.hidden=true;document.body.appendChild(bg)}
  if(!sh){sh=document.createElement("div");sh.id="fsheet";sh.className="fs";sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.setAttribute("aria-labelledby","fsT");sh.hidden=true;document.body.appendChild(sh)}
  sh.innerHTML='<div class="grab" aria-hidden="true"></div><h2 id="fsT">'+esc(o.title)+'</h2><form id="fsForm" novalidate><div class="fs-body">'+o.html+'</div><p class="fs-err err-t" id="fsErr" role="alert" hidden></p><div class="fs-foot"><button class="btn '+(o.danger?'destroy':'pri')+' wide" type="submit">'+esc(o.ok)+'</button>'+(o.cancelSec!==false&&!o.nocancel?'<button class="btn wide" type="button" data-fs="cancel">'+esc(t("care.cancel"))+'</button>':'')+(o.extra||'')+(o.nocancel||o.cancelSec!==false?'':'<button class="btn tert wide" type="button" data-fs="cancel">'+esc(t("care.cancel"))+'</button>')+'</div></form>';
  bg.hidden=false;sh.hidden=false;FS=o;syncModal();
  if(o.focus!==false){var f=sh.querySelector("input,select");if(f)f.focus()}
}
function closeForm(quiet){
  var sh=$("fsheet");if(!sh||sh.hidden)return;
  sh.hidden=true;$("fsBg").hidden=true;sh.innerHTML="";FS=null;syncModal();
  if(!quiet&&LASTFOCUS&&document.contains(LASTFOCUS))try{LASTFOCUS.focus()}catch(x){}
}
function formErr(text){var e=$("fsErr");if(!e)return;e.hidden=!text;e.textContent=text||"";var f=$("fsForm");if(!f)return;var fl=[].slice.call(f.querySelectorAll("input:not([type=hidden]),select,textarea"));fl.forEach(function(i){i.removeAttribute("aria-invalid");if(text)i.setAttribute("aria-describedby","fsErr");else i.removeAttribute("aria-describedby")});if(!text)return;var bad=fl.filter(function(i){return i.required&&!String(i.value).trim()})[0]||fl.filter(function(i){return i.type==="tel"&&String(i.value).trim()})[0]||fl[0];if(bad){bad.setAttribute("aria-invalid","true");try{bad.focus({preventScroll:false})}catch(_){}}}
document.addEventListener("input",function(e){var i=e.target;if(i&&i.closest&&i.closest("#fsForm")&&i.getAttribute("aria-invalid")){i.removeAttribute("aria-invalid")}},true);
document.addEventListener("submit",function(e){
  if(e.target.id!=="fsForm")return;e.preventDefault();e.stopImmediatePropagation();if(!FS)return;
  var err=FS.onSubmit(e.target);if(err){formErr(err);return}closeForm();
},true);
document.addEventListener("focusin",function(e){
  var x=e.target;if(!x||!/^(INPUT|SELECT|TEXTAREA)$/.test(x.tagName)||!x.closest("#fsheet,#onb"))return;
  setTimeout(function(){try{x.scrollIntoView({block:"center",behavior:"smooth"})}catch(err){}},280);
});
document.addEventListener("click",function(e){
  var bg=e.target.id==="fsBg";if(bg){closeForm();return}
  var f=e.target.closest("[data-fs]");if(!f)return;
  if(f.dataset.fs==="cancel"){e.stopImmediatePropagation();closeForm()}else if(f.dataset.fs==="pickPhone"){e.stopImmediatePropagation();pickPhoneContact()}
},true);

/* ---- el botón principal de la pantalla, siempre en la zona del pulgar ---- */
function careReqIds(){
  var par=isParent(),ids=keys(REQ).filter(function(id){var r=REQ[id];if(r.status==="cancelled")return false;if(par)return true;return r.asks.some(function(a){return a.c==="u:"+MEID})||r.cov==="u:"+MEID});
  ids.sort(function(a,b){var A=REQ[a],B=REQ[b];if((A.status==="open")!==(B.status==="open"))return A.status==="open"?-1:1;return A.s<B.s?-1:1});return ids;
}
var CARESEC=lget("relevo-care-sec")||"";
function careSec(){if(!isParent())return "events";if(CARESEC==="contacts"||CARESEC==="events")return CARESEC;return askList().length?"events":"contacts"}
function fabSync(){
  var show=false,act="",label="";
  if(!GATE&&isParent()&&ONB==null){
    if(TAB==="escuelas"&&!KIDSEL&&kidsList().length>0){show=true;act="kidNew2";label=t("v28.addKid")}
    else if(TAB==="cuidadores"&&askList().length>0){
      if(careSec()==="contacts"){show=true;act="conNew2";label=t("v28.addContact")}
      else if(!ASKNEW&&careReqIds().length>0){show=true;act="askOpen2";label=t("sel.req")}
    }
  }
  var b=$("fab");if(!b){b=document.createElement("button");b.id="fab";b.type="button";b.className="btn pri fab";b.hidden=true;document.body.appendChild(b)}
  b.hidden=!show;if(show){b.dataset.act2=act;b.innerHTML=IC.plus+esc(label)}
  document.body.classList.toggle("has-fab",show);
}
function emptyCard(art,title,text,acts){return '<div class="card empty">'+artIcon(art)+'<h3 class="big">'+esc(title)+'</h3><p class="muted small">'+esc(text)+'</p>'+(acts?'<div class="empty-acts">'+acts+'</div>':'')+'</div>'}

/* ---- Hijos: una sola tarjeta cuando no hay ninguno; luego el botón abajo ---- */
function openKidForm(){
  if(!guard())return;
  openForm({title:t("v28.newKidT"),ok:t("v28.addKid"),
    html:'<label class="fld"><span>'+esc(t("kids.childName"))+'</span><input id="fkName" maxlength="30" autocomplete="off" required></label><label class="fld"><span>'+esc(t("kids.childSchool"))+'</span><input id="fkSchool" maxlength="80" autocomplete="off"></label>',
    onSubmit:function(){
      var nm=$("fkName").value.trim(),sn=$("fkSchool").value.trim();
      if(!nm)return t("v28.needName");
      if(kidByName(nm))return t("msg.kidDup");
      var first=kidsList().length===0;
      var id=keys(SCH).filter(function(i){return sn&&String(SCH[i].name).toLowerCase()===sn.toLowerCase()})[0];
      if(!id){id=uid();SCH[id]={name:sn,kid:"",events:[]}}
      var have=kidNames(id);have.push(nm);SCH[id].kid=have.join(", ");saveSchool(id);recalc();
      drawAll();if(!first)notice(t("v28.kidAdded",{n:nm}),"ok");
    }});
}
var _drawKids1=drawKids;
drawKids=function(){
  _drawKids1();
  var kn=$("kidNew");if(kn)kn.hidden=true;
  if(KIDSEL)return;
  var par=isParent();
  if(!kidsList().length)$("kidCards").innerHTML=emptyCard("kids",t("v28.kidsEmptyT"),t("v28.kidsEmptyP"),par?'<button class="btn pri wide" type="button" data-act2="kidNew2">'+esc(t("v28.addKid"))+'</button>':'');
};

/* ---- Contactos: hoja inferior, con contactos del teléfono si se puede ---- */
function canPickContacts(){var C=window.Capacitor;return !!((C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.ContactPicker)||(navigator.contacts&&navigator.contacts.select))}
async function pickPhoneContact(){
  var name="",tel="";
  try{
    var C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.ContactPicker;
    if(P){
      var r=await P.pick();name=(r&&r.name)||"";tel=(r&&r.number)||"";
    }else if(navigator.contacts&&navigator.contacts.select){
      var s=await navigator.contacts.select(["name","tel"],{multiple:false});
      if(s&&s[0]){name=(s[0].name&&s[0].name[0])||"";tel=(s[0].tel&&s[0].tel[0])||""}
    }
  }catch(err){return}
  var n=$("fcName"),p=$("fcPhone");if(!n||!p)return;
  if(name)n.value=name;if(tel)p.value=tel;formErr("");
  if(name||tel)notice(t("v28.fromPhoneOk",{n:name||t("v28.contact")}),"ok");
  if(!tel&&name)formErr(t("v28.noNumber"));
}
function contactFormHtml(){
  var pars=people().some(function(p){return p.parent});
  return (canPickContacts()?'<button class="btn wide pick-phone" type="button" data-fs="pickPhone" style="margin-bottom:var(--s3)">'+IC_BOOK+esc(t("v28.fromPhone"))+'</button>':'')+
    '<label class="fld"><span>'+esc(t("care.name"))+'</span><input id="fcName" maxlength="40" autocomplete="off" required></label>'+
    '<label class="fld"><span>'+esc(t("care.rel"))+'</span><select id="fcRole">'+roleOptions("grandma",false)+'</select></label>'+
    
    '<label class="fld"><span>'+esc(t("v28.phone"))+'</span><input id="fcPhone" type="tel" inputmode="tel" maxlength="24" autocomplete="off" required></label>';
}
function openContactForm(autoPick){
  if(!guard())return;
  openForm({title:t("v28.newContactT"),ok:t("v28.addContact"),html:contactFormHtml(),focus:!autoPick,
    onSubmit:function(){
      var nm=$("fcName").value.trim(),ph=$("fcPhone").value.trim();
      if(!nm)return t("v28.needName");
      if(waNumber(ph).length<8)return t("v28.badPhone");
      var role=$("fcRole").value,sd=$("fcSide");
      var cid=uid();CON[cid]={name:nm,rel:"",role:role,side:"",phone:ph,pr:conList().length+1};saveCon(cid);
      var first=conList().length===1;drawAll();if(!first)notice(t("msg.conAdded",{n:nm,p:CON[cid].pr}),"ok");
    }});
  var r=$("fcRole");if(r)r.addEventListener("change",function(){var f=$("fcSideF");if(f)f.hidden=!relRole(r.value)});
  var f0=$("fcSideF");if(f0)f0.hidden=!relRole($("fcRole").value);
  if(autoPick)setTimeout(pickPhoneContact,200);
}
/* quitar un contacto siempre pide confirmación */
document.addEventListener("click",function(e){
  var d=e.target.closest('[data-act="conDel"]');if(!d)return;e.stopImmediatePropagation();e.preventDefault();
  if(!guard())return;var id=d.dataset.id,c=CON[id];if(!c)return;
  openForm({title:t("v28.removeT",{n:c.name}),ok:t("v28.removeOk"),danger:true,focus:false,html:'<p class="sm" style="margin:0 0 var(--s3)">'+esc(t("v28.removeP",{n:c.name}))+'</p>',
    onSubmit:function(){var old=CON[id];if(!old)return;delete CON[id];delDoc("contacts/"+id);drawAll();msg(t("msg.conDel",{n:old.name}),undo(function(){CON[id]=old;saveCon(id);drawAll()}))}});
},true);

/* ---- Cuidadores: Contactos primero, Eventos después ---- */
drawCare=function(){
  if(isParent()&&!CARESEC){CARESEC=careSec();lset("relevo-care-sec",CARESEC)}
  var par=isParent(),sec=careSec(),nc=askList().length,ne=openReqs().length;
  var tabs=$("careTabs");
  if(tabs){tabs.hidden=!par;tabs.innerHTML=par?'<div class="seg2" role="tablist" aria-label="'+esc(t("nav.cuidadores"))+'">'+[["contacts",t("v28.tabContacts"),nc],["events",t("v28.tabEvents"),ne]].map(function(x){return '<button type="button" role="tab" id="ctab-'+x[0]+'" aria-selected="'+(sec===x[0])+'" aria-controls="care-'+x[0]+'" data-care="'+x[0]+'">'+esc(x[1])+(x[2]?' <span class="n">'+x[2]+'</span>':'')+'</button>'}).join("")+'</div>':''}
  $("care-contacts").hidden=!par||sec!=="contacts";
  $("care-events").hidden=par&&sec!=="events";
  $("careTree").hidden=true;
  $("circleCard").innerHTML='<div class="card"><h3>'+t("circle.title")+'</h3><p class="muted small">'+t("circle.lead")+'</p>'+(kidsList().length?circleHtml():'<p class="muted small">'+t("kids.none")+'</p>')+'</div>';requestAnimationFrame(treeLines);
};
var _askList1=drawAskList;
drawAskList=function(){
  var el=$("contacts");if(!el)return;
  if(!isParent()){el.innerHTML="";return}
  if(!askList().length){el.innerHTML=emptyCard("care",t("v28.cEmptyT"),t("v28.cEmptyP"),'<button class="btn pri wide" type="button" data-act2="conNew2">'+esc(t("v28.addContact"))+'</button>'+(canPickContacts()?'<button class="btn wide pick-phone" type="button" data-act2="conPhone2">'+IC_BOOK+esc(t("v28.fromPhone"))+'</button>':''));return}
  _askList1();
  el.insertAdjacentHTML("afterbegin",'<p class="lead">'+t("care.contactsLead")+'</p>');
};
drawReqCards=function(){
  var el=$("reqList");if(!el)return;var par=isParent(),ids=careReqIds();
  if(ids.length){el.innerHTML=ids.map(reqCard).join("");return}
  if(ASKNEW){el.innerHTML="";return}
  if(par&&!askList().length){el.innerHTML=emptyCard("events",t("v28.eNoContT"),t("v28.eNoContP"),'<button class="btn pri wide" type="button" data-care="contacts" data-open="1">'+esc(t("v28.addContact"))+'</button>');return}
  el.innerHTML=emptyCard("events",t("v28.eEmptyT"),t(par?"v28.eEmptyP":"care.emptyFam"),par?'<button class="btn pri wide" type="button" data-asknew="open">'+esc(t("sel.req"))+'</button>':'');
};
drawAskNew=function(){
  var box=$("askNew");if(!box)return;
  if(!isParent()||!ASKNEW){box.hidden=true;box.innerHTML="";return}
  box.hidden=false;var a=box.dataset.from||TODAY,z=box.dataset.to||a;
  box.innerHTML='<div class="sb-head"><div><b>'+t("pick.title")+'</b></div><button class="ib-sm" data-asknew="close" aria-label="'+esc(t("sel.cancel"))+'">'+IC.x+'</button></div>'+
    '<div class="grid2 sb-range"><label class="fld">'+t("care.from")+'<input type="date" id="anFrom" value="'+a+'"></label><label class="fld">'+t("care.to")+'<input type="date" id="anTo" min="'+a+'" value="'+z+'"></label></div><label class="fld">'+t("v29.whatFor")+'<input id="anWhat" maxlength="60" autocomplete="off" value="'+esc(box.dataset.what||"")+'"></label>'+pickerHtml(a,z<a?a:z);
};
document.addEventListener("click",function(e){
  var o=e.target.closest("[data-asknew]");
  if(o){e.stopImmediatePropagation();ASKNEW=o.dataset.asknew==="open";if(ASKNEW){CARESEC="events";lset("relevo-care-sec",CARESEC)}drawAll();if(ASKNEW){var b=$("askNew");if(b)b.scrollIntoView({block:"start"})}return}
  var c=e.target.closest("[data-care]");
  if(c){e.stopImmediatePropagation();CARESEC=c.dataset.care;lset("relevo-care-sec",CARESEC);ASKNEW=false;drawAll();if(c.dataset.open)openContactForm();return}
  var a=e.target.closest("[data-act2]");if(!a)return;e.stopImmediatePropagation();
  var k=a.dataset.act2;
  if(k==="kidNew2")openKidForm();
  else if(k==="conNew2")openContactForm();
  else if(k==="conPhone2")openContactForm(true);
  else if(k==="askOpen2"){CARESEC="events";lset("relevo-care-sec",CARESEC);ASKNEW=true;drawAll();var b2=$("askNew");if(b2)b2.scrollIntoView({block:"start"})}
  else if(k==="profBack"){goTab(PREVTAB&&PREVTAB!=="perfil"?PREVTAB:"calendario")}
},true);

/* ---- Onboarding corto: quién eres, tus hijos y tus días ---- */
var OB_PAR=["mother","father"],OB_FAM=["grandma","grandpa","aunt","uncle","sitter","other"];
function onbFam(){return !!ONBD&&OB_FAM.indexOf(ONBD.role)>-1}
onbSteps=function(){return onbFam()?["hi","who"]:["hi","who","kids","days"]};
function onbInit(){
  if(ONBD)return;var r=MY.role;if(r==="parent")r="";
  ONBD={role:r||"",name:MY.name||(USER&&USER.email?cap(USER.email.split("@")[0]):""),days:MY.total,daysSet:false,side:MY.side||"",kids:[],draft:{n:"",s:""}};
}
function onbBtn(kind,act,label,dis){return '<button type="button" class="btn'+(kind==="pri"?' pri':kind==="tert"?' tert':'')+' wide" data-ob="'+act+'"'+(dis?' disabled':'')+'>'+esc(label)+'</button>'}
function onbDaysOk(){var b=$("oDays");if(!b)return true;var v=parseInt(b.value,10);return b.value!==""&&!isNaN(v)&&v>=0&&v<=60}
function onbFoot(k){
  var st=onbSteps(),n=Math.min(ONB,st.length-1),last=n===st.length-1,d=ONBD,h="";
  if(k==="hi")h=onbBtn("pri","next",t("v28.start"));
  else if(k==="who")h=onbBtn("pri",last?"done":"next",last?t("v28.start"):t("v28.next"),!d.role);
  else if(k==="kids"){
    var typed=!!(d.draft.n&&d.draft.n.trim()),has=d.kids.length>0;
    h=onbBtn("pri","next",t("v28.next"),!typed&&!has);
    if(typed&&d.kids.length<3)h+=onbBtn("sec","addkid",t("v28.addAnother"));
    if(!typed&&!has)h+=onbBtn("tert","later",t("v28.later"));
  }else if(k==="days"){
    h=onbBtn("pri","done",t("v28.finish"),!onbDaysOk());
    h+=onbBtn("tert","later",t("v28.later"));
  }
  return h;
}
drawOnb=function(){
  onbInit();
  var st=onbSteps(),n=Math.min(ONB,st.length-1),k=st[n],el=$("onb"),d=ONBD,body="";
  var keep=el.querySelector(".onb-scroll"),top0=keep?keep.scrollTop:0,sameStep=el.dataset.obstep===k;
  if(k==="hi")body=artIcon("relay")+'<h2 id="onbT">'+t("v28.hiT")+'</h2><p>'+t("v28.hiP")+'</p><p class="caption">'+t("v28.hiTime")+'</p>';
  else if(k==="who"){
    var tile=function(r){return '<button type="button" role="radio" class="role" aria-checked="'+(d.role===r)+'" data-ob-role="'+r+'">'+esc(t("role."+r))+'</button>'};
    body='<h2 id="onbT">'+t("v28.whoT")+'</h2>'+
      '<label class="fld">'+t("set.name")+'<input id="oName" autocomplete="given-name" maxlength="40" value="'+esc(d.name)+'"></label>'+
      '<fieldset class="roleset"><legend>'+t("v28.parentH")+'</legend><p class="caption">'+t("v28.parentP")+'</p><div class="rolegrid" role="radiogroup" aria-label="'+esc(t("v28.parentH"))+'">'+OB_PAR.map(tile).join("")+'</div></fieldset>'+
      '<div class="rl-divider rl-divider--text or-div" role="separator" aria-label="'+esc(t("v40.or"))+'"><span aria-hidden="true">'+esc(t("v40.or"))+'</span></div>'+
      '<fieldset class="roleset"><legend>'+t("v28.famH")+'</legend><div class="rolegrid" role="radiogroup" aria-label="'+esc(t("v28.famH"))+'">'+OB_FAM.map(tile).join("")+'</div></fieldset>'+
      (onbFam()&&relRole(d.role)&&people().some(function(p){return p.parent})?'<label class="fld">'+t("tree.side")+'<select id="oSide">'+sideOptions(d.side||"")+'</select></label>':'');
  }else if(k==="kids"){
    body='<h2 id="onbT">'+t("v28.kidsT")+'</h2><p>'+t("v28.kidsP")+'</p>'+
      (d.kids.length?'<ul class="okids">'+d.kids.map(function(x,i){return '<li><span class="ck" aria-hidden="true">'+IC.check+'</span><span class="kt"><b>'+esc(x.n)+'</b>'+(x.s?'<small>'+esc(x.s)+'</small>':'')+'</span><button type="button" class="ib-sm" data-ob-rm="'+i+'" aria-label="'+esc(t("sched.del")+": "+x.n)+'">'+IC.x+'</button></li>'}).join("")+'</ul>':'')+
      '<div class="okid"><label class="fld">'+t("kids.childName")+'<input id="okN" maxlength="30" autocomplete="off" value="'+esc(d.draft.n)+'"></label>'+
      '<label class="fld">'+t("kids.childSchool")+'<input id="okS" maxlength="80" autocomplete="off" value="'+esc(d.draft.s)+'"></label><p class="err-t" id="okErr" role="alert" hidden></p></div>';
  }else if(k==="days"){
    body=artIcon("days")+'<h2 id="onbT">'+t("v28.daysT")+'</h2><p>'+t("v28.daysP")+'</p><label class="fld">'+t("set.days")+'<input id="oDays" type="number" inputmode="numeric" min="0" max="60" value="'+(d.days==null?"":d.days)+'"></label><p class="err-t" id="oDaysErr" role="alert" hidden>'+t("v28.daysErr")+'</p>';
  }
  el.innerHTML='<div class="onb-top"><span>'+(n>0?'<button type="button" class="btn tert" data-ob="back">'+t("v28.back")+'</button>':'')+'</span><button type="button" class="btn tert" data-ob="skip">'+t("v28.skip")+'</button></div>'+
    '<div class="onb-scroll"><div class="onb-body" aria-live="polite">'+body+'</div>'+
    '<div class="onb-foot"><div class="dots" role="img" aria-label="'+esc(t("onb.step",{n:n+1,t:st.length}))+'">'+st.map(function(_,i){return '<i class="'+(i===n?'on':'')+'"></i>'}).join("")+'</div><div class="onb-btns">'+onbFoot(k)+'</div></div></div>';
  el.dataset.obstep=k;el.hidden=false;document.body.style.overflow="hidden";
  var sc=el.querySelector(".onb-scroll");if(sc&&sameStep)sc.scrollTop=top0;
};
onbRead=function(){
  if(!ONBD)return;var a=$("oName"),b=$("oDays"),sd=$("oSide"),kn=$("okN"),ks=$("okS");
  if(a)ONBD.name=a.value.trim();
  if(b){var v=parseInt(b.value,10);if(!isNaN(v)&&v>=0&&v<=60){ONBD.days=v;ONBD.daysSet=true}}
  if(sd)ONBD.side=sd.value;
  if(kn)ONBD.draft.n=kn.value.trim();if(ks)ONBD.draft.s=ks.value.trim();
};
function onbCommitDraft(){
  var d=ONBD,nm=d.draft.n;if(!nm)return true;
  var low=nm.toLowerCase();
  if(d.kids.some(function(x){return x.n.toLowerCase()===low})||kidByName(nm)){var e=$("okErr");if(e){e.hidden=false;e.textContent=t("msg.kidDup")}return false}
  var first=d.kids.length===0&&kidsList().length===0;
  d.kids.push({n:nm,s:d.draft.s});d.draft={n:"",s:""};
  if(first&&celebrate("kid",t("joy.kid")));else notice(t("v28.kidAdded",{n:nm}),"ok");
  return true;
}
function onbSaveKids(list){
  var n=0;(list||[]).forEach(function(x){if(!x.n||kidByName(x.n))return;
    var id=keys(SCH).filter(function(i){return x.s&&String(SCH[i].name).toLowerCase()===x.s.toLowerCase()})[0];
    if(!id){id=uid();SCH[id]={name:x.s,kid:"",events:[]}}
    var have=String(SCH[id].kid||"").split(/\s*,\s*/).filter(Boolean);have.push(x.n);SCH[id].kid=have.join(", ");saveSchool(id);n++});
  if(n)recalc();return n;
}
endOnb=function(save){
  onbRead();if(ONBD&&ONBD.draft.n)onbCommitDraft();
  var d=ONBD;ONB=null;ONBD=null;lset(onbKey(),"1");$("onb").hidden=true;$("onb").innerHTML="";delete $("onb").dataset.obstep;document.body.style.overflow="";syncModal();
  if(save&&d&&canWrite){
    var fam=OB_FAM.indexOf(d.role)>-1;
    MY.name=d.name||MY.name;
    if(d.role&&!fam&&d.daysSet){MY.total=d.days;try{localStorage.removeItem("relevo-days-later")}catch(x){}}
    else if(d.role&&!fam&&!d.daysSet)lset("relevo-days-later","1");
    if(fam&&d.side!=null)MY.side=d.side;
    saveMine();if(d.role)setRole(d.role);
    if(d.role&&!fam&&d.kids.length&&isParent()&&onbSaveKids(d.kids))drawAll();
    if(d.role)setTimeout(function(){showBadge("onb")},300);
  }
  drawAll();autoPlan();
};
document.addEventListener("click",function(e){
  var r=e.target.closest("[data-ob-role]");
  if(r&&ONBD){e.stopImmediatePropagation();onbRead();ONBD.role=r.dataset.obRole;var sc=$("onb").querySelector(".onb-scroll"),y=sc?sc.scrollTop:0;drawOnb();var s2=$("onb").querySelector(".onb-scroll");if(s2)s2.scrollTop=y;var b=$("onb").querySelector('[data-ob-role="'+ONBD.role+'"]');if(b)b.focus({preventScroll:true});return}
  var rm=e.target.closest("[data-ob-rm]");
  if(rm&&ONBD){e.stopImmediatePropagation();onbRead();ONBD.kids.splice(+rm.dataset.obRm,1);drawOnb();return}
  var b2=e.target.closest("[data-ob]");if(!b2||ONB==null)return;e.stopImmediatePropagation();
  var k=b2.dataset.ob,st=onbSteps(),cur=st[Math.min(ONB,st.length-1)];onbRead();
  if(k==="skip"){endOnb(true);return}
  if(k==="back"){ONB=Math.max(0,ONB-1);drawOnb();return}
  if(k==="addkid"){if(onbCommitDraft()){drawOnb();var f=$("okN");if(f)f.focus()}return}
  if(k==="later"){if(cur==="days")ONBD.daysSet=false;ONB++;if(ONB>=onbSteps().length){endOnb(true)}else drawOnb();return}
  if(k==="next"){
    if(cur==="kids"&&!onbCommitDraft())return;
    if(cur==="who"&&!ONBD.role)return;
    ONB++;drawOnb();return;
  }
  if(k==="done"){
    if(cur==="days"){if(!onbDaysOk()){var er=$("oDaysErr");if(er)er.hidden=false;return}ONBD.daysSet=true}
    endOnb(true);
  }
},true);
document.addEventListener("input",function(e){
  var x=e.target;if(ONB==null||!ONBD)return;
  if(x.id==="okN"||x.id==="okS"){onbRead();var st=onbSteps();if(st[Math.min(ONB,st.length-1)]==="kids"){var e2=$("okErr");if(e2)e2.hidden=true;$("onb").querySelector(".onb-btns").innerHTML=onbFoot("kids")}}
  else if(x.id==="oDays"){var ok=onbDaysOk(),er=$("oDaysErr");if(er)er.hidden=ok||x.value==="";$("onb").querySelector(".onb-btns").innerHTML=onbFoot("days")}
});

/* ---- Perfil: se abre desde la esquina superior derecha, fuera de Ajustes ---- */
TABS.push("perfil");
document.addEventListener("click",function(e){
  var a=e.target.closest('[data-act="myProfile"]');if(!a)return;e.stopImmediatePropagation();
  PREVTAB=TAB==="perfil"?PREVTAB:TAB;toggleDD(false);goTab("perfil");window.scrollTo(0,0);
},true);

/* ==== v29: insignias a pantalla completa, fichas de contacto y mensaje de WhatsApp primero ==== */
var BADGES={kid:["kids","joy.kid.t","joy.kid"],school:["school","joy.school.t","joy.school"],days:["days","joy.days.t","joy.days"],contact:["care","joy.contact.t","joy.contact"],ask:["relay","joy.ask.t","joy.ask"],onb:["relay","v29.allSetT","v29.allSetP"]};
var _bdT=0;
function showBadge(k){
  var b=BADGES[k];if(!b)return;
  var el=$("achv");if(!el){el=document.createElement("div");el.id="achv";document.body.appendChild(el)}
  clearTimeout(_bdT);var conf="",PC=["var(--rl-yellow)","#FF9A5E","var(--rl-coral)","#FFB45E"];for(var i=0;i<28;i++){var sz=[4,4,6,6,8][i%5];conf+='<i style="--x:'+(Math.round(Math.random()*96)+2)+'%;--s:'+sz+'px;--d:'+(3.2+Math.random()*2.4).toFixed(2)+'s;--dl:'+(Math.random()*2.8).toFixed(2)+'s;--dx:'+(Math.round(Math.random()*48)-24)+'px;--h:'+(55+Math.round(Math.random()*35))+'vh;--c:'+PC[i%4]+'"></i>'}
  el.innerHTML='<div class="bd-parts" aria-hidden="true">'+conf+'</div><div class="bd-card" role="dialog" aria-modal="true" aria-labelledby="bdT"><div class="bd-medal has-art bd-medal--'+k+'" aria-hidden="true"><span class="bd-shine"></span>'+badgeArt(k)+'<span class="bd-glint g1"></span><span class="bd-glint g2"></span><span class="bd-glint g3"></span><span class="bd-glint g4"></span></div><h2 id="bdT"><span class="sr">'+esc(t("v29.unlocked"))+': </span>'+esc(t(b[1]))+'</h2><p class="bd-text">'+esc(t(b[2]))+'</p><button type="button" class="btn pri wide" data-bd="close">'+esc(t("v29.great"))+'</button></div>';
  el.className="achv show";vib([12,60,24]);
  var btn=el.querySelector("button");if(btn)btn.focus();
  _bdT=setTimeout(closeBadge,5600);
}
function closeBadge(){var el=$("achv");if(!el||!el.classList.contains("show"))return;clearTimeout(_bdT);el.classList.remove("show");el.classList.add("out");setTimeout(function(){if(el.classList.contains("out")){el.className="achv";el.innerHTML=""}},320)}
document.addEventListener("click",function(e){if(e.target.closest("#achv")){e.stopImmediatePropagation();closeBadge()}},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("achv")&&$("achv").classList.contains("show")){e.stopImmediatePropagation();closeBadge()}},true);
celebrate=function(k){if(lget(joyKey(k)))return false;lset(joyKey(k),"1");showBadge(k);return true};
checkJoy=function(){
  if(ONB!=null||GATE||!MEID||SHEET)return;
  var init=lget("relevo-joy-init-"+MEID),first=null;
  JOY.forEach(function(j){if(lget(joyKey(j[0]))||!j[1]())return;lset(joyKey(j[0]),"1");if(init&&!first)first=j});
  if(!init){lset("relevo-joy-init-"+MEID,"1");return}
  if(first)showBadge(first[0]);
};

/* ---- contactos: ficha en la lista; todo lo demás al tocarla ---- */
function movePrio(id,d){var L=askList(),i=L.indexOf(id),j=i+d;if(i<0||j<0||j>=L.length)return;var tmp=L[i];L[i]=L[j];L[j]=tmp;CFG.prio=L;saveCfg();drawAll()}
function syncPrio(){
  if(!FS||!FS.cid)return;var L=askList(),i=L.indexOf(FS.cid),el=$("fePrio");
  if(el)el.textContent=t("v29.prioLabel",{n:i+1,t:L.length});
  var up=document.querySelector('#fsheet [data-fs="prio"][data-dir="-1"]'),dn=document.querySelector('#fsheet [data-fs="prio"][data-dir="1"]');
  if(up)up.disabled=i<=0;if(dn)dn.disabled=i>=L.length-1;
}
function confirmRemoveContact(id){
  var c=CON[id];if(!c||!guard())return;
  openForm({title:t("v28.removeT",{n:c.name}),ok:t("v28.removeOk"),danger:true,focus:false,html:'<p class="sm" style="margin:0 0 var(--s3)">'+esc(t("v28.removeP",{n:c.name}))+'</p>',
    onSubmit:function(){var old=CON[id];if(!old)return;delete CON[id];delDoc("contacts/"+id);drawAll();msg(t("msg.conDel",{n:old.name}),undo(function(){CON[id]=old;saveCon(id);drawAll()}))}});
}
function openContactEdit(id){
  if(!isParent())return;var mem=isMemberId(id),c=mem?null:CON[id];if(!mem&&!c)return;
  var nm=cName(id);
  var prio='<div class="prio-row"><span id="fePrio" class="b"></span><span class="prio-btns"><button type="button" class="ib" data-fs="prio" data-dir="-1" aria-label="'+esc(t("v29.up"))+'">'+IC.up+'</button><button type="button" class="ib" data-fs="prio" data-dir="1" aria-label="'+esc(t("v29.down"))+'">'+IC.down+'</button></span></div><p class="caption" style="margin:0 0 var(--s3)">'+esc(t("v29.prioHint"))+'</p>';
  if(mem){
    openForm({title:nm,ok:t("v29.done"),nocancel:true,cid:id,focus:false,html:'<p class="sm" style="margin:0 0 var(--s3)">'+esc(t("v29.memberNote",{n:nm}))+'</p>'+prio,onSubmit:function(){}});
  }else{
    openForm({title:t("v29.editT"),ok:t("v29.save"),cid:id,focus:false,cancelSec:true,
      html:'<label class="fld"><span>'+esc(t("care.name"))+'</span><input id="feName" maxlength="40" autocomplete="off" value="'+esc(c.name)+'"></label>'+
        '<label class="fld"><span>'+esc(t("care.rel"))+'</span><select id="feRole">'+roleOptions(c.role||"other",false)+'</select></label>'+
        '<label class="fld"><span>'+esc(t("v28.phone"))+'</span><input id="fePhone" type="tel" inputmode="tel" maxlength="24" autocomplete="off" value="'+esc(c.phone)+'"></label>'+prio,
      extra:'<button type="button" class="btn tert wide danger-text" data-fs="remove">'+esc(t("v28.removeOk"))+'</button>',
      onSubmit:function(){
        var n2=$("feName").value.trim(),p2=$("fePhone").value.trim();
        if(!n2)return t("v28.needName");if(waNumber(p2).length<8)return t("v28.badPhone");
        var cc=CON[id];if(!cc)return;cc.name=n2;cc.phone=p2;cc.role=$("feRole").value;saveCon(id);drawAll();notice(t("v29.saved"),"ok");
      }});
  }
  syncPrio();
}
drawAskList=function(){
  var el=$("contacts");if(!el)return;
  if(!isParent()){el.innerHTML="";return}
  var L=askList();
  if(!L.length){el.innerHTML=emptyCard("care",t("v28.cEmptyT"),t("v28.cEmptyP"),'<button class="btn pri wide" type="button" data-act2="conNew2">'+esc(t("v28.addContact"))+'</button>'+(canPickContacts()?'<button class="btn wide pick-phone" type="button" data-act2="conPhone2">'+IC_BOOK+esc(t("v28.fromPhone"))+'</button>':''));return}
  el.innerHTML='<p class="lead">'+t("care.contactsLead")+'</p>'+L.map(function(id,i){
    var mem=isMemberId(id),c=mem?null:CON[id],nm=cName(id),p=mem?(people().filter(function(x){return "u:"+x.id===id})[0]||{}):null;
    var rel=mem?(p&&p.role?roleName(p.role):""):(c&&c.role?roleName(c.role):(c&&c.rel)||"");
    return '<button type="button" class="ccard" data-contact="'+esc(id)+'" aria-label="'+esc(nm+(rel?", "+rel:"")+", "+t("v29.prioLabel",{n:i+1,t:L.length}))+'"><span class="av contact-av" aria-hidden="true">'+esc(initials(nm))+'</span><span class="cc-t"><span class="cc-name"><b>'+esc(nm)+'</b>'+(rel?'<span class="pill rel">'+esc(rel)+'</span>':'')+'</span><span class="cc-sub">'+esc(t(mem?"v29.viaRelevo":"v29.viaWa"))+'</span></span><span class="prio-l p'+Math.min(i+1,4)+'" aria-hidden="true">'+esc(t("v29.prioShort",{n:i+1}))+'</span><span class="cc-go" aria-hidden="true">'+IC.chev+'</span></button>';
  }).join("");
};
document.addEventListener("click",function(e){
  var cc=e.target.closest("[data-contact]");if(cc){e.stopImmediatePropagation();openContactEdit(cc.dataset.contact);return}
  var f=e.target.closest("[data-fs]");if(!f)return;
  if(f.dataset.fs==="prio"){e.stopImmediatePropagation();if(FS&&FS.cid){movePrio(FS.cid,+f.dataset.dir);syncPrio()}}
  else if(f.dataset.fs==="remove"){e.stopImmediatePropagation();var id=FS&&FS.cid;closeForm(true);if(id)confirmRemoveContact(id)}
},true);

/* el «para qué» de la petición sobrevive a cambiar las fechas */
document.addEventListener("input",function(e){if(e.target.id==="anWhat"){var b=$("askNew");if(b)b.dataset.what=e.target.value}});

/* ==== v30: cuando un contacto dice que puede, le mandamos el evento para su calendario ==== */
function calContact(r){if(!r||!r.cov||isMemberId(r.cov))return null;var c=CON[r.cov];return c&&waNumber(c.phone).length>=8?c:null}
function calStamp(d,tm){return d.replace(/-/g,"")+(tm?"T"+tm.replace(":","")+"00":"")}
function calPlus(tm,h){var p=tm.split(":"),m=(+p[0]+h)*60+(+p[1]||0);if(m>=1440)m=1439;return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2)}
function calUrl(r){
  var k=r.kid||kidLabel(),ti=r.title.charAt(0).toLowerCase()+r.title.slice(1),dflt=r.title===t("req.defTitle",{k:k}),dates;
  if(r.t1){var t2=r.t2&&(r.s!==r.e||r.t2>r.t1)?r.t2:calPlus(r.t1,2);dates=calStamp(r.s,r.t1)+"/"+calStamp(r.e,t2)}
  else dates=calStamp(r.s)+"/"+calStamp(addDays(r.e,1));
  var q="action=TEMPLATE&text="+encodeURIComponent(t("v30.calTitle",{k:k}))+"&dates="+dates+
    "&details="+encodeURIComponent((dflt?"":t("v30.calWhy",{t:ti})+" ")+(r.note?r.note+" ":"")+t("v30.calThanks"));
  try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(tz)q+="&ctz="+encodeURIComponent(tz)}catch(e){}
  return "https://calendar.google.com/calendar/render?"+q;
}
function sendCal(id){
  var r=REQ[id],c=calContact(r);if(!c)return;
  notice(t("v30.calOpening",{n:c.name}),"busy");
  openWA("https://wa.me/"+waNumber(c.phone)+"?text="+encodeURIComponent(t("v30.calMsg",{n:c.name,k:r.kid||kidLabel(),w:(r.s===r.e?t("v29.onDay",{w:reqWhen(r)}):reqWhen(r)),u:calUrl(r)})));
}
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="calSend"]');if(!a)return;e.stopImmediatePropagation();sendCal(a.dataset.id)},true);
/* ==== v31: volver a pedir — quien ya no puede pasa a «no puede» y se puede empezar otra ronda ==== */
function clearAns(id,c){if(!isMemberId(c))return;var k=id+"__"+c.slice(2);if(ANS[k]){delete ANS[k];delDoc("answers/"+k)}}
document.addEventListener("click",function(e){
  var b=e.target.closest('[data-act="reqReopen"],[data-act="reqRestart"]');if(!b)return;e.stopImmediatePropagation();
  var id=b.dataset.id,r=REQ[id];if(!r||!guard())return;
  if(b.dataset.act==="reqReopen"){var old=r.cov;r.status="open";r.cov="";r.asks.forEach(function(x){if(x.c===old&&x.r==="yes"){x.r="no";clearAns(id,x.c)}});
    var nx=nextContact(r);notice(nx?t("msg.next",{n:cName(nx)}):t("v31.reopened"))}
  else{r.asks.forEach(function(x){clearAns(id,x.c)});r.asks=[];r.status="open";r.cov="";notice(t("msg.next",{n:cName(nextContact(r)||"")}))}
  saveReq(id);drawAll();
},true);

/* ==== v32: ficha del día con jerarquía, arrastrar para cerrar hojas, código de familia directo ==== */
var SHEETAT=0;
var _openSheet32=openSheet;openSheet=function(s){SHEETAT=Date.now();_openSheet32(s)};
var _openForm32=openForm;openForm=function(o){SHEETAT=Date.now();_openForm32(o)};
document.addEventListener("click",function(e){if((e.target.id==="sheetBg"||e.target.id==="fsBg")&&Date.now()-SHEETAT<500){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener("keydown",function(e){var d=e.target.closest&&e.target.closest("span.dc[data-d]");if(d&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openSheet(d.dataset.d)}});
function dayHas(s){return !!(MV[s]||ME[s]||OV[s]||OE[s]||RQD[s]||HS[s])}
var _toggleSel32=toggleSel;
toggleSel=function(s){
  if(HS[s]===1||(isParent()&&!keys(SEL).length&&!SELMORE&&dayHas(s))){SELDONE=null;drawDock();openSheet(s);return}
  _toggleSel32(s);
};
function reqTime(r){return r.t1?(r.t2?r.t1+"–"+r.t2:t("v32.from",{a:r.t1})):t("v32.allDay")}
renderSheet=function(){
  /* Ficha del día = DaySheet de @relevo/ui (ui/src/components/organisms/DaySheet.jsx):
     asa que cierra (sin icono de cerrar), día grande con punto coral y número, tira de la
     semana con las líneas del calendario en miniatura, tarjetas de «Todo el día» y línea de
     tiempo con «ahora». Las tarjetas son SheetCard / SheetRow y CoverageCard del DS. */
  var s=SHEET;if(!s)return;
  var loc=LANG==="en"?"en-GB":LANG==="ca"?"ca-ES":"es-ES",dt=new Date(s+"T12:00:00");
  var wdL=cap(dt.toLocaleDateString(loc,{weekday:"long"})),mon=cap(dt.toLocaleDateString(loc,{month:"long"}));
  var sub=[],cs=closedSchools(s),ps=people(),par=isParent(),all=[],timed=[];
  if(HS[s]===1)sub.push(t("sheet.hol"));else if(HS[s]===2)sub.push(t("sheet.loc"));else if(wd(s)>=5)sub.push(t("sheet.wk"));
  if(cs.length)sub.push(t("sheet.noSchool"));
  /* piezas del DS */
  var ICP={success:["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z","M8 12.5l2.7 2.7L16 10"],warning:["M12 4L2.5 20h19L12 4z","M12 10v4","M12 17v.5"],bell:["M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z","M10 20.5h4"],info:["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z","M12 11v5","M12 7.5v.5"]};
  function icon(n,sz){return '<svg class="rl-icon" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+(ICP[n]||[]).map(function(d){return '<path d="'+d+'"/>'}).join("")+'</svg>'}
  function label(tone,txt,ic){return '<span class="rl-label'+(tone&&tone!=="neutral"?' rl-label--'+tone:'')+'">'+(ic?icon(ic,14):'')+'<span class="rl-cap">'+esc(txt)+'</span></span>'}
  function personOf(p){return p.me?"me":p.parent?"partner":"person3"}
  function avatar(name,person,size,p){var ph=p&&photoOf(p);return '<span class="rl-avatar'+(person&&person!=="kid"?' rl-avatar--'+person:'')+'" style="--s:'+(size||40)+'px" role="img" aria-label="'+esc(name)+'">'+(ph?'<img src="'+esc(ph)+'" alt="">':'<span class="rl-cap">'+esc(initials(name))+'</span>')+'</span>'}
  function line(kind,mod){return '<span class="rl-srow__line rl-line rl-line--'+kind+(mod?' rl-line--'+mod:'')+'" aria-hidden="true"></span>'}
  function row(media,title,detail,ln,status){return '<div class="rl-srow">'+(media?'<div class="rl-srow__media">'+media+'</div>':'')+'<div class="rl-srow__text"><span class="rl-srow__title">'+title+'</span>'+(detail||ln?'<span class="rl-srow__detail">'+(ln||'')+esc(detail||'')+'</span>':'')+'</div>'+(status?'<div class="rl-srow__status">'+status+'</div>':'')+'</div>'}
  function card(title,rows){return '<section class="rl-scard">'+(title?'<div class="rl-scard__head"><h3 class="rl-scard__title">'+esc(title)+'</h3></div>':'')+'<div class="rl-scard__rows">'+rows+'</div></section>'}
  function btn(txt,attrs,variant,size,full){return '<button type="button" class="rl-btn rl-btn--'+(variant||"secondary")+' rl-btn--'+(size||"md")+(full?' rl-btn--full':'')+'" '+(attrs||'')+'><span class="rl-cap">'+esc(txt)+'</span></button>'}
  var STATUS={covered:["success","success"],uncovered:["danger","warning"],asking:["warning","bell"],asked:["accent","info"]};
  function coverL(st,txt,title,dates,who,note,acts){var S=STATUS[st];return '<article class="rl-cover rl-cover--'+st+'"><div class="rl-cover__head"><h3 class="rl-cover__title">'+esc(title)+'</h3><span class="rl-cover__status">'+label(S[0],txt,S[1])+'</span></div>'+(dates?'<p class="rl-cover__dates">'+esc(dates)+'</p>':'')+(who||note?'<div class="rl-cover__who">'+(who||'')+(note?'<span class="rl-cover__note rl-cap">'+esc(note)+'</span>':'')+'</div>':'')+(acts?'<div class="rl-cover__actions">'+acts+'</div>':'')+'</article>'}
  function put(m,h){(m<0?all:timed).push({m:m,h:h})}
  /* 1 · peticiones de ese día: quién cuida y a qué hora (CoverageCard) */
  var rqs=keys(REQ).filter(function(id){var r=REQ[id];return r.status!=="cancelled"&&r.s<=s&&s<=r.e});
  rqs.forEach(function(id){var r=REQ[id],ok=r.status==="covered"&&r.cov,pa=!ok&&pendingAsk(r),nm=ok?cName(r.cov):t("v32.open"),cc=ok&&calContact(r);
    var st=ok?"covered":pa?"asking":"uncovered",txt=ok?t("v32.carer"):pa?t("v32.waiting",{n:cName(pa.c)}):t("v32.pending");
    var acts=btn(t("ds.see"),'data-sheet="goreq" data-id="'+esc(id)+'"',"secondary","sm")+
      (cc?'<a class="rl-btn rl-btn--outlined rl-btn--sm rl-btn--neutral" href="tel:'+esc(String(cc.phone).replace(/[^\d+]/g,""))+'"><span class="rl-cap">'+esc(t("ds.call",{n:nm}))+'</span></a>':'');
    put(r.t1?toMin(r.t1):-1,coverL(st,txt,ok?nm:r.title,(ok?r.title+(r.t1?' · ':''):'')+(r.t1?reqTime(r):(ok?'':t("ds.allDay"))),ok?avatar(nm,"person4",32):'',null,acts))});
  /* 2 · madres y padres libres ese día */
  var off=ps.filter(function(p){var d=p.doc||{};return p.parent&&((d.mv||[]).indexOf(s)>-1||(d.me||[]).indexOf(s)>-1)});
  if(off.length)put(-1,card("",off.map(function(p){var d=p.doc||{},e=(d.me||[]).indexOf(s)>-1;
    return row(avatar(p.name,personOf(p),40,p),esc(p.name),roleName(p.role),line(p.me?"me":"partner",e?"leave":""),label("accent",t(e?"v32.exc":"v32.vac")))}).join("")));
  /* 3 · los niños: los huecos a su hora; si está cubierto, desde la entrada al cole */
  var firstGap=null,kidRows=[];
  dayNeeds(s).forEach(function(d){
    if(d.gaps.length){if(!firstGap)firstGap={k:d.kid.name,iv:d.gaps[0]};var fr=freeHelpers(s,d.gaps[0]).map(function(p){return p.name});
      put(d.gaps[0][0],coverL("uncovered",t("v32.pending"),d.kid.name,t("need.slot",{h:d.gaps.map(ivTxt).join(", ")})+(d.sick?' · '+t("cov.sick"):''),'',fr.length?t("need.free",{n:fr.join(", ")}):t("need.askOut"),''))}
    else{var parts=d.src.slice();d.by.forEach(function(x){parts.push((x.p.me?t("cov.you"):t("cov.with",{n:x.p.name}))+" "+x.ivs.map(ivTxt).join(", "))});
      var sc=SCH[d.kid.school],m0=d.src.indexOf(t("cov.school"))>-1?(toMin(sc&&sc.h1)||540):-1;
      var r0=row(avatar(d.kid.name,"kid",40),esc(d.kid.name),(d.sick?t("cov.sick")+" · ":"")+(parts.join(" · ")||t("need.ok")),'','');
      if(m0<0)kidRows.push(r0);else put(m0,card("",r0))}
  });
  /* 4 · cole cerrado (todo el día) */
  cs.forEach(function(x){kidRows.push(row('',esc(t("sheet.noSchool")+(x.sc.kid?t("sheet.for",{k:x.sc.kid}):'')),(x.sc.name||t("sheet.school"))+(x.ev.l?' · '+x.ev.l:''),line("noschool",""),label("warning",t("sheet.noSchool"))))});
  if(kidRows.length)put(-1,card("",kidRows.join("")));
  timed.sort(function(a,b){return a.m-b.m});
  /* línea de «ahora» si es hoy */
  var nowM=-1;if(s===TODAY){var n0=new Date();nowM=n0.getHours()*60+n0.getMinutes()}
  function nowRow(){var n=new Date();return '<li class="rl-tl__now"><span class="rl-tl__pill"><span class="rl-sr-only">'+esc(t("ds.now"))+', </span>'+p2(n.getHours())+':'+p2(n.getMinutes())+'</span><span class="rl-tl__nowline" aria-hidden="true"></span></li>'}
  var tl="",nowDone=nowM<0;
  timed.forEach(function(e){if(!nowDone&&e.m>nowM){tl+=nowRow();nowDone=true}tl+='<li class="rl-tl__item"><span class="rl-tl__time">'+fromMin(e.m)+'</span><div class="rl-tl__body">'+e.h+'</div></li>'});
  if(!nowDone&&timed.length)tl+=nowRow();
  /* el resto de adultos: cómo está cada uno ese día */
  var st=function(u){var b=busyOf(u,s),d=personDoc(u)||{};if((d.mv||[]).indexOf(s)>-1)return t("sheet.vac");if((d.me||[]).indexOf(s)>-1)return t("sheet.exc");if(!b.length)return t("sheet.free");return t("sheet.busy",{h:b.map(ivTxt).join(", ")})};
  var others=ps.filter(function(p){return off.indexOf(p)<0});
  /* tira de la semana: tres días a cada lado, con sus líneas */
  var week="";for(var o=-3;o<=3;o++){var d1=new Date(dt.getTime()+o*864e5),s1=d1.getFullYear()+"-"+p2(d1.getMonth()+1)+"-"+p2(d1.getDate()),k1=cellClass(s1);
    var lk=dayLines(s1,k1).slice(0,4).map(function(x){var a=x.split(" "),kind={me:"me",pa:"partner",hol:"holiday",ns:"noschool",cov:"covered",unc:"uncovered"}[a[0]],mod=a[1]==="ex"?"leave":a[1]==="part"?"part":"";return '<span class="rl-line rl-line--'+kind+(mod?' rl-line--'+mod:'')+'"></span>'}).join("");
    var rest=cellLabel(s1,k1).slice(fmtLong(s1).length);
    week+='<button type="button" class="rl-wstrip__day'+(s1===TODAY?' is-today':'')+'" aria-pressed="'+(s1===s)+'" data-wday="'+s1+'"><span class="rl-wstrip__wd">'+esc(cap(d1.toLocaleDateString(loc,{weekday:"short"}).replace(/\.$/,"")))+'</span><span class="rl-wstrip__n"><span class="rl-cap">'+d1.getDate()+'</span></span><span class="rl-sr-only"> '+esc(d1.toLocaleDateString(loc,{month:"long"})+rest+(s1===TODAY?', '+t("cal.today"):''))+'</span><span class="rl-wstrip__lines" aria-hidden="true">'+lk+'</span></button>'}
  var wk=canOff(s)&&par,wkd=wd(s)<5;
  var main=rqs.length?'':(par&&firstGap?btn(t("need.ask",{k:firstGap.k}),'data-act="needReq" data-s="'+s+'" data-k="'+esc(firstGap.k)+'" data-a="'+fromMin(firstGap.iv[0])+'" data-b="'+fromMin(firstGap.iv[1])+'"',"primary","md",true):(par?btn(t("sheet.need"),'data-sheet="newreq"',"secondary","md",true):''));
  var sh=$("sheet");
  sh.className="sheet rl-sheet rl-sheet--cards rl-sheet--day";sh.removeAttribute("aria-labelledby");sh.setAttribute("aria-label",cap(fmtLong(s)));
  sh.innerHTML='<button type="button" class="rl-sheet__handle" data-sheet="close" aria-label="'+esc(t("sheet.close"))+'"></button>'+
    '<div class="rl-sheet__head"><div class="rl-dsheet__head"><div class="rl-dsheet__date"><h2 class="rl-dsheet__wd" id="shTitle">'+esc(wdL)+'</h2><span class="rl-dsheet__num" aria-hidden="true">'+dt.getDate()+'</span></div>'+
      '<p class="rl-dsheet__sub">'+esc(mon+(sub.length?' · '+sub.join(" · "):''))+'</p></div></div>'+
    '<div class="rl-sheet__body">'+
      '<div class="rl-wstrip" role="group" aria-label="'+esc(t("ds.week"))+'">'+week+'</div>'+
      (all.length?'<section class="rl-dsheet__allday" aria-label="'+esc(t("ds.allDay"))+'"><h3 class="rl-dsheet__label">'+esc(t("ds.allDay"))+'</h3>'+all.map(function(e){return '<div>'+e.h+'</div>'}).join("")+'</section>':'')+
      (tl?'<ol class="rl-tl">'+tl+'</ol>':'')+
      (!all.length&&!tl?'<p class="rl-dsheet__sub">'+esc(t("ds.empty"))+'</p>':'')+
      (others.length?card(t(all.length||tl?"v32.others":"sheet.adults"),others.map(function(p){return row(avatar(p.name,personOf(p),40,p),esc(p.name),st(p.id),'','')}).join("")):'')+
      (wk?'<section class="dsec"><h3 class="dsec-h">'+t("v32.change")+'</h3><div class="acts"><button class="btn" data-sheet="mv" aria-pressed="'+!!MV[s]+'"><i class="lk ln me" aria-hidden="true"></i>'+t("mode.mv")+'</button><button class="btn" data-sheet="me" aria-pressed="'+!!ME[s]+'"><i class="lk ln me ex" aria-hidden="true"></i>'+t("mode.me")+'</button>'+(wkd?'<button class="btn" data-sheet="loc" aria-pressed="'+(HS[s]===2)+'"><i class="lk ln hol" aria-hidden="true"></i>'+t("sheet.loc")+'</button>':'')+'</div></section>':'')+
    '</div>'+
    (main?'<div class="rl-sheet__actions">'+main+'</div>':'');
};
/* el asa cierra al tocarla, pero no justo después de arrastrarla */
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".rl-sheet__handle")&&Date.now()-(window.SHEETDRAG||0)<400){e.stopImmediatePropagation();e.preventDefault()}},true);
/* tira de la semana: otro día sin cerrar la ficha */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#sheet [data-wday]");if(!b)return;SHEET=b.dataset.wday;renderSheet();var n=$("sheet").querySelector('[data-wday="'+SHEET+'"]');if(n)n.focus()});

/* perfil en pestañas: Perfil · Plan · Horario */
var PTAB="me";
function syncPtabs(){
  var par=isParent();if(!par&&PTAB==="plan")PTAB="me";
  var pt=$("ptab-plan");if(pt)pt.hidden=!par;
  ["me","plan","sched"].forEach(function(k){var b=$("ptab-"+k),pn=$("ppan-"+k);if(!b||!pn)return;var on=PTAB===k;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;pn.hidden=!on});
  if(PTAB==="plan"&&par)drawPlan();
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-ptab]");if(!b)return;PTAB=b.dataset.ptab;syncPtabs();window.scrollTo(0,0)});
document.addEventListener("keydown",function(e){var b=e.target.closest&&e.target.closest("[data-ptab]");if(!b)return;
  var L=[].slice.call(document.querySelectorAll("#ptabs [data-ptab]")).filter(function(x){return !x.hidden}),i=L.indexOf(b),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:L.length-1}[e.key];
  if(n==null)return;e.preventDefault();n=(n+L.length)%L.length;PTAB=L[n].dataset.ptab;syncPtabs();L[n].focus()});

/* atrás en la barra superior, a la izquierda (perfil y ficha de un hijo) */
function syncTopBack(){
  var b=$("topBack");if(!b)return;var k=GATE?null:TAB==="perfil"?"prof":(TAB==="escuelas"&&KIDSEL)?"kid":null;
  b.hidden=!k;document.body.classList.toggle("has-topback",!!k);if(!k)return;
  b.dataset.kind=k;$("topBackL").textContent=t(k==="prof"?"v28.back":"kids.back");
}
document.addEventListener("click",function(e){var b=e.target.closest("#topBack");if(!b)return;
  var tgt=document.querySelector(b.dataset.kind==="prof"?'[data-act2="profBack"]':'[data-act="kidBack"]');if(tgt)tgt.click();window.scrollTo(0,0)});
var _drawNavTB=drawNav;drawNav=function(){_drawNavTB();syncTopBack()};

/* hojas inferiores: arrastrar hacia abajo para cerrar (además de tocar fuera y Cancelar) */
(function(){
  var D=null;
  function closeOf(el){return el.id==="sheet"?closeSheet:function(){closeForm()}}
  function start(el,y,fromGrab){if(!fromGrab&&el.scrollTop>0)return;D={el:el,y0:y,dy:0,t0:Date.now(),on:false,grab:fromGrab}}
  function move(y,ev){if(!D)return;var dy=y-D.y0;
    if(!D.on){if(dy>8&&(D.grab||D.el.scrollTop<=0)){D.on=true;D.el.style.transition="none"}else if(dy<-4&&!D.grab){D=null;return}else return}
    D.dy=Math.max(0,dy);D.el.style.transform="translateY("+D.dy+"px)";if(ev&&ev.cancelable)ev.preventDefault()}
  function end(){if(!D)return;var d=D;D=null;if(!d.on)return;window.SHEETDRAG=Date.now();var v=d.dy/Math.max(1,Date.now()-d.t0),el=d.el;
    el.style.transition="transform .2s cubic-bezier(.2,.8,.2,1)";
    if(d.dy>Math.min(140,el.offsetHeight*.3)||v>.6){el.style.transform="translateY(100%)";setTimeout(function(){el.style.transition="";el.style.transform="";closeOf(el)()},180)}
    else{el.style.transform="";setTimeout(function(){el.style.transition=""},220)}}
  function sheetFrom(t){var el=t&&t.closest&&t.closest("#sheet,#fsheet");if(!el)return null;if(t.closest("input,select,textarea,[contenteditable]"))return null;return el}
  document.addEventListener("touchstart",function(e){var el=sheetFrom(e.target);if(!el||e.touches.length>1)return;start(el,e.touches[0].clientY,!!e.target.closest(".grab,.sheet-top,#fsT,.rl-sheet__handle,.rl-sheet__head"))},{passive:true});
  document.addEventListener("touchmove",function(e){if(D)move(e.touches[0].clientY,e)},{passive:false});
  document.addEventListener("touchend",end);document.addEventListener("touchcancel",end);
  document.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;var el=sheetFrom(e.target);if(el&&e.target.closest(".grab,.sheet-top,#fsT,.rl-sheet__handle,.rl-sheet__head"))start(el,e.clientY,true)});
  document.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"&&D)move(e.clientY,null)});
  document.addEventListener("pointerup",function(e){if(e.pointerType==="mouse")end()});
})();

/* «Ver código de familia» abre el código directamente */
/* QR del código: abre la app y rellena el código, o lleva a la descarga si no la tienen */
var JOIN_SCHEME="app.vacaciones.familia://join";
function joinLink(code){var base=CONF.joinUrl;return base?base+(base.indexOf("?")>-1?"&":"?")+"c="+encodeURIComponent(code):JOIN_SCHEME+"?c="+encodeURIComponent(code)}
function qrHtml(){if(!window.relevoQR||!FAM)return "";try{return '<figure class="qr-box">'+relevoQR(joinLink(FAM),{label:t("v36.qrLabel")})+'<figcaption>'+esc(t("v36.qrHint"))+'</figcaption></figure>'}catch(e){return ""}}
function takeJoinCode(url){var m=/[?&]c=([A-Za-z0-9]{6,12})/.exec(url||"");if(!m)return;var code=m[1].toUpperCase();
  if(FAM&&remote){notice(t(code===FAM?"v36.sameFam":"v36.inFam"));return}
  lset("relevo-join",code);if(GATE==="family"){GS.choice="join";showGate("family")}else if(GATE){GS.info=t("v36.joinAfter",{c:code});if(GATE==="welcome")showGate("login")}}
(function(){if(!isNat())return;var P=window.Capacitor.Plugins;if(!P.App)return;
  P.App.addListener("appUrlOpen",function(ev){var u=(ev&&ev.url)||"";if(u.indexOf(JOIN_SCHEME)===0)takeJoinCode(u)});
  if(P.App.getLaunchUrl)P.App.getLaunchUrl().then(function(r){var u=r&&r.url||"";if(u.indexOf(JOIN_SCHEME)===0)setTimeout(function(){takeJoinCode(u)},800)}).catch(function(){});
})();
var _showGate36=showGate;
showGate=function(kind,err){var pj=lget("relevo-join");if(kind==="family"&&pj&&!GS.choice)GS.choice="join";_showGate36(kind,err);var f=$("gCode");if(kind==="family"&&pj&&f&&!f.value){f.value=pj;try{localStorage.removeItem("relevo-join")}catch(x){}}};
function openCode(){
  openForm({title:t("set.codeLabel"),ok:t("set.send"),focus:false,
    html:qrHtml()+'<div class="code code-xl" aria-label="'+esc(t("set.codeLabel"))+'">'+esc(FAM)+'</div><p class="muted small" style="margin:var(--s3) 0 0">'+t("v32.codeP")+'</p><button class="btn wide" type="button" data-act="copyCode" style="margin-top:var(--s3)">'+t("set.copy")+'</button>',
    onSubmit:function(){var txt=t("msg.invite",{c:FAM});if(navigator.share){navigator.share({title:"Relevo",text:txt}).catch(function(){})}else copy(txt);return null}});
}
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="invite"]');if(!a||!remote||!FAM)return;e.stopImmediatePropagation();toggleDD(false);openCode()},true);

/* pantalla de inicio: se va cuando la app ya ha pintado */
(function(){var sp=document.getElementById("splash");if(!sp)return;var t0=window.__splash0||Date.now();
  function hide(){var w=Math.max(0,1800-(Date.now()-t0));setTimeout(function(){sp.classList.add("out");setTimeout(function(){sp.remove()},450)},w)}
  if(document.readyState==="complete")hide();else window.addEventListener("load",hide);
  setTimeout(function(){if(document.body.contains(sp))sp.remove()},6000);
})();


/* Google solo si está activado en Supabase; se vuelve a mostrar solo cuando se active */
var GOOGLE_ON=lget("relevo-google")!=="0";
(function(){if(!CONF.supabaseUrl||!CONF.supabaseAnonKey||!window.fetch)return;
  fetch(CONF.supabaseUrl+"/auth/v1/settings",{headers:{apikey:CONF.supabaseAnonKey}}).then(function(r){return r.json()}).then(function(d){var on=!!(d&&d.external&&d.external.google);GOOGLE_ON=on;lset("relevo-google",on?"1":"0");if(GATE)showGate(GATE)}).catch(function(){});
})();
var _showGate33=showGate;
showGate=function(kind,err){_showGate33(kind,err);if(!GOOGLE_ON){[].forEach.call(document.querySelectorAll("#gate .g-google,#gate .g-or"),function(x){x.remove()})}};
/* al terminar la introducción, siempre al calendario */
var _endOnb33=endOnb;endOnb=function(save){_endOnb33(save);if(TAB!=="calendario")goTab("calendario")};

/* insignias en cola: una cada vez y «Todo listo» siempre la última */
var BDQ=[],_showBadge0=showBadge,_closeBadge0=closeBadge;
function badgeBusy(){var el=$("achv");return !!(el&&(el.classList.contains("show")||el.classList.contains("out")))}
function badgeNext(){if(badgeBusy()||!BDQ.length)return;_showBadge0(BDQ.shift())}
showBadge=function(k){if(!BADGES[k]||BDQ.indexOf(k)>-1)return;BDQ.push(k);BDQ.sort(function(a,b){return (a==="onb")-(b==="onb")});setTimeout(badgeNext,0)};
closeBadge=function(){_closeBadge0();setTimeout(badgeNext,420)};
if("serviceWorker" in navigator&&location.protocol==="https:"&&location.hostname!=="localhost")navigator.serviceWorker.register("sw.js").catch(function(){});
/* ==== Ajustes APK (dic. 2026): teclado y centro de avisos ==== */
/* quitar un evento cubierto: se borra y se avisa al cuidador de que ya no hace falta */
document.addEventListener("click",function(e){var a=e.target.closest('[data-act="covRemove"]');if(!a)return;e.stopImmediatePropagation();if(!guard())return;
  var id=a.dataset.id,r=REQ[id];if(!r)return;var cid=r.cov,nm=cName(cid),k=r.kid||kidLabel(),when=r.s===r.e?t("v29.onDay",{w:reqWhen(r)}):reqWhen(r);
  if(isMemberId(cid))notifyPush(cid.slice(2),t("cv.pushT",{n:myName()}),t("cv.pushB",{t:r.title,w:reqWhen(r)}));
  delete REQ[id];delDoc("requests/"+id);drawAll();
  var c=CON[cid],num=c?waNumber(c.phone):"";
  if(!isMemberId(cid)&&num.length>=8){notice(t("cv.opening",{n:nm}),"busy");openWA("https://wa.me/"+num+"?text="+encodeURIComponent(t("cv.wa",{n:c.name,k:k,w:when})))}
  else notice(t(isMemberId(cid)?"cv.doneApp":"cv.done",{n:nm}),"ok");
},true);
(function(){
  /* textos */
  var TX={es:{"nav.new":"nuevos","prof.tabMe":"Perfil","prof.tabPlan":"Plan","prof.tabSched":"Horario","ds.allDay":"Todo el día","ds.now":"Ahora","ds.call":"Llamar a {n}","ds.empty":"Nada especial este día.","ds.see":"Ver","ds.off":"Libre","ds.week":"Semana","prof.plan":"Tu plan","cv.opening":"Abriendo WhatsApp para avisar a {n}…","cv.title":"{n} se queda con {k}","cv.range":"del {a} al {b}","cv.remove":"Quitar el evento","cv.wa":"Hola {n}, al final no hace falta que te quedes con {k} {w}. ¡Gracias igualmente!","cv.pushT":"{n} ya no necesita ayuda","cv.pushB":"{t}, {w}","cv.done":"Evento quitado. Avisa a {n} de que ya no hace falta.","cv.doneApp":"Evento quitado. Hemos avisado a {n}.","nc.title":"Avisos","nc.open":"Avisos","nc.openN":"Avisos, {n} sin leer","nc.empty":"No tienes avisos. Aquí verás quién te pide ayuda y quién responde.","nc.close":"Cerrar","nc.askT":"{n} te pide ayuda","nc.yesT":"{n} puede quedarse","nc.noT":"{n} no puede","nc.todo":"Pendiente de tu respuesta"},
    ca:{"nav.new":"nous","prof.tabMe":"Perfil","prof.tabPlan":"Pla","prof.tabSched":"Horari","ds.allDay":"Tot el dia","ds.now":"Ara","ds.call":"Trucar a {n}","ds.empty":"Res d'especial aquest dia.","ds.see":"Veure","ds.off":"Lliure","ds.week":"Setmana","prof.plan":"El teu pla","cv.opening":"Obrint WhatsApp per avisar {n}…","cv.title":"{n} es queda amb {k}","cv.range":"del {a} al {b}","cv.remove":"Treure l'esdeveniment","cv.wa":"Hola {n}, al final no cal que et quedis amb {k} {w}. Gràcies igualment!","cv.pushT":"{n} ja no necessita ajuda","cv.pushB":"{t}, {w}","cv.done":"Esdeveniment tret. Avisa {n} que ja no cal.","cv.doneApp":"Esdeveniment tret. Hem avisat {n}.","nc.title":"Avisos","nc.open":"Avisos","nc.openN":"Avisos, {n} sense llegir","nc.empty":"No tens avisos. Aquí veuràs qui et demana ajuda i qui respon.","nc.close":"Tanca","nc.askT":"{n} et demana ajuda","nc.yesT":"{n} es pot quedar","nc.noT":"{n} no pot","nc.todo":"Pendent de la teva resposta"},
    en:{"nav.new":"new","prof.tabMe":"Profile","prof.tabPlan":"Plan","prof.tabSched":"Schedule","ds.allDay":"All day","ds.now":"Now","ds.call":"Call {n}","ds.empty":"Nothing special this day.","ds.see":"View","ds.off":"Off","ds.week":"Week","prof.plan":"Your plan","cv.opening":"Opening WhatsApp to let {n} know…","cv.title":"{n} stays with {k}","cv.range":"from {a} to {b}","cv.remove":"Remove the event","cv.wa":"Hi {n}, in the end we don't need you to stay with {k} {w}. Thanks anyway!","cv.pushT":"{n} no longer needs help","cv.pushB":"{t}, {w}","cv.done":"Event removed. Let {n} know it's no longer needed.","cv.doneApp":"Event removed. We've let {n} know.","nc.title":"Notifications","nc.open":"Notifications","nc.openN":"Notifications, {n} unread","nc.empty":"No notifications yet. You'll see who asks you for help and who answers here.","nc.close":"Close","nc.askT":"{n} is asking for help","nc.yesT":"{n} can stay","nc.noT":"{n} can't","nc.todo":"Waiting for your answer"}};
  keys(TX).forEach(function(l){if(I18N[l])keys(TX[l]).forEach(function(k){I18N[l][k]=TX[l][k]})});

  /* teclado: con adjustResize la ventana encoge; la barra inferior se oculta en vez de subir */
  var maxH=window.innerHeight;
  function kb(){var h=window.innerHeight,f=document.activeElement,typing=f&&(/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)||f.isContentEditable);
    if(!typing||h>maxH)maxH=Math.max(maxH,h);
    document.body.classList.toggle("kb-open",!!typing&&h<maxH*0.8)}
  window.addEventListener("resize",kb);
  if(window.visualViewport)visualViewport.addEventListener("resize",kb);
  document.addEventListener("focusin",function(){setTimeout(kb,60)});
  document.addEventListener("focusout",function(){setTimeout(kb,60)});
  window.addEventListener("orientationchange",function(){maxH=0;setTimeout(function(){maxH=window.innerHeight;kb()},300)});

  /* centro de avisos: se deriva de las peticiones y respuestas que ya se sincronizan */
  var SEEN="relevo-nc-seen";
  function items(){
    var out=[];if(!MEID)return out;var me="u:"+MEID,par=isParent();
    keys(REQ).forEach(function(id){var r=REQ[id];if(!r||r.status==="cancelled")return;
      if(!par)r.asks.forEach(function(a){if(a.c!==me||!a.at)return;var ans=ANS[id+"__"+MEID];
        out.push({id:id,at:a.at,t:t("nc.askT",{n:nameOf(r.by)||t("partner")}),b:r.title+" · "+cap(reqWhen(r)),todo:a.r==="pending"&&!ans&&r.status==="open"})});
    });
    if(par)keys(ANS).forEach(function(k){var i=k.lastIndexOf("__"),id=k.slice(0,i),u=k.slice(i+2),an=ANS[k],r=REQ[id];if(!r||!an||!an.at||u===MEID||r.status==="cancelled")return;
      out.push({id:id,at:an.at,t:t(an.r==="yes"?"nc.yesT":"nc.noT",{n:nameOf(u)}),b:r.title+" · "+cap(reqWhen(r))})});
    out.sort(function(a,b){return a.at<b.at?1:-1});return out.slice(0,40);
  }
  function unread(){var s=lget(SEEN)||"";return items().filter(function(x){return x.at>s||x.todo}).length}
  function ago(iso){var d=(Date.now()-new Date(iso).getTime())/1000;if(!(d>=0))return "";
    var rtf=Intl.RelativeTimeFormat?new Intl.RelativeTimeFormat(LANG,{numeric:"auto"}):null;if(!rtf)return "";
    if(d<60)return rtf.format(0,"second");if(d<3600)return rtf.format(-Math.round(d/60),"minute");if(d<86400)return rtf.format(-Math.round(d/3600),"hour");if(d<86400*30)return rtf.format(-Math.round(d/86400),"day");
    return new Date(iso).toLocaleDateString(LANG)}
  function ensure(){
    if(!$("ncBtn")){var av=$("avs");if(!av)return;var b=document.createElement("button");b.type="button";b.id="ncBtn";b.className="nc-btn";b.setAttribute("aria-haspopup","dialog");av.parentNode.insertBefore(b,av)}
    if(!$("nc")){var bg=document.createElement("div");bg.className="nc-bg";bg.id="ncBg";bg.hidden=true;var p=document.createElement("div");p.className="nc";p.id="nc";p.setAttribute("role","dialog");p.setAttribute("aria-modal","true");p.setAttribute("aria-labelledby","ncT");p.hidden=true;document.body.appendChild(bg);document.body.appendChild(p)}
  }
  function badge(){ensure();var b=$("ncBtn");if(!b)return;b.hidden=!MEID||!!GATE;var n=unread();
    b.innerHTML=IC_BELL+(n?'<span class="nc-n" aria-hidden="true">'+(n>9?"9+":n)+'</span>':'');
    b.setAttribute("aria-label",n?t("nc.openN",{n:n}):t("nc.open"))}
  var NCOPEN=false,NCLAST=null;
  function render(){var p=$("nc"),s0=lget(SEEN)||"",L=items();
    p.innerHTML='<div class="nc-head"><h2 id="ncT" tabindex="-1">'+esc(t("nc.title"))+'</h2><button type="button" class="ib" data-nc="close" aria-label="'+esc(t("nc.close"))+'">'+IC.x+'</button></div>'+
      (L.length?'<ul class="nc-list">'+L.map(function(x){var un=x.at>s0||x.todo;return '<li><button type="button" class="nc-item'+(un?' unread':'')+'" data-nc="go" data-id="'+esc(x.id)+'"><i class="nc-dot" aria-hidden="true"></i><div><b>'+esc(x.t)+'</b><span>'+esc(x.b)+'</span>'+(x.todo?'<span>'+esc(t("nc.todo"))+'</span>':'')+'<time datetime="'+esc(x.at)+'">'+esc(ago(x.at))+'</time></div></button></li>'}).join("")+'</ul>':'<p class="nc-empty">'+esc(t("nc.empty"))+'</p>')}
  function open(){ensure();NCLAST=document.activeElement;NCOPEN=true;toggleDD(false);render();$("ncBg").hidden=false;$("nc").hidden=false;syncModal();
    var all=items();if(all.length)lset(SEEN,all[0].at>(lget(SEEN)||"")?all[0].at:lget(SEEN));
    var h=$("ncT");if(h)h.focus()}
  function close(){if(!NCOPEN)return;NCOPEN=false;$("ncBg").hidden=true;$("nc").hidden=true;syncModal();badge();if(NCLAST&&document.contains(NCLAST))NCLAST.focus()}
  var _sync=syncModal;syncModal=function(){_sync();if(NCOPEN)[document.querySelector("main"),$("dock"),$("navWrap")].forEach(function(x){if(x)x.inert=true})};
  document.addEventListener("click",function(e){
    if(e.target.closest("#ncBtn")){e.stopImmediatePropagation();open();return}
    if(e.target.closest("#ncBg")){e.stopImmediatePropagation();close();return}
    var a=e.target.closest("[data-nc]");if(!a)return;e.stopImmediatePropagation();
    if(a.dataset.nc==="close"){close();return}
    if(a.dataset.nc==="go"){var id=a.dataset.id;close();CARESEC="events";lset("relevo-care-sec",CARESEC);goTab("cuidadores");
      setTimeout(function(){var c=document.getElementById("req-"+id);if(c){c.scrollIntoView({block:"center"});c.setAttribute("tabindex","-1");c.focus({preventScroll:true})}},80)}
  },true);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&NCOPEN){e.stopImmediatePropagation();close()}},true);
  var _da=drawAll;drawAll=function(){var r=_da.apply(this,arguments);try{badge();if(NCOPEN)render()}catch(x){}return r};
  try{badge()}catch(x){}
})();
/* ==== v19: Calendario sin preguntas, Cuidadores en hoja, Google Calendar en dos pasos y desplegables propios ==== */
(function(){
  var X={
    es:{"nav.calendario":"Calendario","nav.cuidadores":"Cuidadores","v19.g1T":"Trae tus citas de Google","v19.g2T":"Ve Relevo en Google Calendar","v19.g2P":"Vuestras vacaciones, la agenda de los niños y quién cuida, en tu Google Calendar. Se actualiza sola cada pocas horas.","v19.stepOf":"Paso {n} de 2","v19.askOrder":"Pedir por orden","v19.orPick":"O elige a quién se lo pides:"},
    ca:{"nav.calendario":"Calendari","nav.cuidadores":"Cuidadors","v19.g1T":"Porta les teves cites de Google","v19.g2T":"Veu Relevo a Google Calendar","v19.g2P":"Les vostres vacances, l'agenda dels nens i qui en té cura, al teu Google Calendar. S'actualitza sola cada poques hores.","v19.stepOf":"Pas {n} de 2","v19.askOrder":"Demanar per ordre","v19.orPick":"O tria a qui li demanes:"},
    en:{"nav.calendario":"Calendar","nav.cuidadores":"Carers","v19.g1T":"Bring in your Google appointments","v19.g2T":"See Relevo in Google Calendar","v19.g2P":"Your vacations, the kids' schedule and who's looking after them, in your Google Calendar. It updates itself every few hours.","v19.stepOf":"Step {n} of 2","v19.askOrder":"Ask in order","v19.orPick":"Or choose who to ask:"}
  };
  for(var l in X)if(I18N[l])for(var k in X[l])I18N[l][k]=X[l][k];

  /* ---- Calendario: la barra de selección no aparece mientras se arrastra ---- */
  function dockH(){var d=$("dock");document.documentElement.style.setProperty("--dock-real",(d&&!d.hidden&&d.offsetHeight?d.offsetHeight:0)+"px")}
  var _dd=drawDock;drawDock=function(){
    if(G&&G.mode==="paint"){var d=$("dock");if(d)d.hidden=true;dockH();return}
    _dd();dockH();
  };
  /* mantener pulsado arma el arrastre: desde ese momento el dedo pinta días y la página no se desplaza */
  $("months").addEventListener("touchmove",function(e){if(G&&(G.armed||G.mode==="paint")&&e.cancelable)e.preventDefault()},{passive:false});

  /* ---- Enseñar «mantén y arrastra» en el momento de usarlo ---- */
  var TIPK="relevo-tip-drag";
  Object.assign(I18N.es,{"onb2.howP":"Toca un día para marcarlo. Para varios seguidos, mantén el dedo sobre el primero hasta que vibre y arrástralo hasta el último. Abajo eliges qué son.","msg.tip":"Toca un día para marcarlo. Para varios, mantén pulsado y arrastra.","v19.dragTip":"¿Varios días seguidos? Mantén pulsado el primero y arrastra.","v19.dragOk":"Entendido"});
  Object.assign(I18N.ca,{"onb2.howP":"Toca un dia per marcar-lo. Per a diversos seguits, mantén el dit sobre el primer fins que vibri i arrossega'l fins a l'últim. A sota tries què són.","msg.tip":"Toca un dia per marcar-lo. Per a diversos, mantén premut i arrossega.","v19.dragTip":"Diversos dies seguits? Mantén premut el primer i arrossega.","v19.dragOk":"Entesos"});
  Object.assign(I18N.en,{"onb2.howP":"Tap a day to mark it. For several in a row, hold your finger on the first until it vibrates, then drag to the last. Below, choose what they are.","msg.tip":"Tap a day to mark it. For several, hold and drag.","v19.dragTip":"Several days in a row? Hold the first one and drag.","v19.dragOk":"Got it"});
  var DRAG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.6 15a1.5 1.5 0 0 1 2.4-1.8L9 16"/><path d="M4 4.5h-2"/><path d="M20 4.5h2"/></svg>';
  /* quien ya arrastró una vez lo sabe: no se le vuelve a enseñar */
  document.addEventListener("pointerup",function(){if(G&&G.mode==="paint")lset(TIPK,"1")},true);
  var _ddTip=drawDock;drawDock=function(){
    _ddTip();
    var bar=$("modeBar"),ds=selKeys();
    if(lget(TIPK)||!isParent()||!ds.length||G||!bar||!bar.querySelector(".sb-head"))return;
    bar.querySelector(".sb-head").insertAdjacentHTML("afterend",'<div class="sb-tip" role="note"><span class="sb-tip__ic">'+DRAG_ICON+'</span><span class="sb-tip__t">'+esc(t("v19.dragTip"))+'</span><button type="button" class="btn tert sm" data-act="dragTipOk">'+esc(t("v19.dragOk"))+'</button></div>');
    dockH();
  };
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-act="dragTipOk"]');if(!b)return;e.stopImmediatePropagation();lset(TIPK,"1");var tip=b.closest(".sb-tip");if(tip)tip.remove();dockH()},true);

  /* tarjeta en el calendario la primera vez: enseña haciendo (sustituye al aviso de 4 s) */
  var COACHK="relevo-coach-days";
  Object.assign(I18N.es,{"v19.coachT":"Marca varios días de una vez"});
  Object.assign(I18N.ca,{"v19.coachT":"Marca diversos dies de cop"});
  Object.assign(I18N.en,{"v19.coachT":"Mark several days at once"});
  tipOnce=function(){};
  function drawCoach(){
    /* dic. 2026: la explicación de arrastrar es ahora un diálogo que sale al tocar el calendario la primera vez */
    var c0=$("dragCoach");if(c0)c0.remove();return;
    var sec=$("v-calendario"),c=$("dragCoach"),mh=$("mhead");
    var show=!GATE&&TAB==="calendario"&&VIEW==="month"&&isParent()&&canWrite&&!lget(TIPK)&&!lget(COACHK);
    if(!show){if(c)c.remove();return}
    if(c||!sec||!mh)return;
    c=document.createElement("div");c.id="dragCoach";c.className="coach";c.setAttribute("role","note");c.setAttribute("aria-labelledby","coachT");
    c.innerHTML='<h3 id="coachT">'+esc(t("v19.coachT"))+'</h3><p>'+esc(t("onb2.howP"))+'</p>'+
      '<div class="coach-demo od-drag" aria-hidden="true">'+[12,13,14,15,16].map(function(d,i){return '<span class="cd od'+i+'">'+d+'</span>'}).join("")+'<span class="od-finger"></span></div>'+
      '<div class="rl-actions"><button type="button" class="btn tert" data-act="coachOk">'+esc(t("v19.dragOk"))+'</button></div>';
    sec.insertBefore(c,mh);
  }
  var _daC=drawAll;drawAll=function(){var r=_daC.apply(this,arguments);try{drawCoach()}catch(x){}return r};
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-act="coachOk"]');if(!b)return;e.stopImmediatePropagation();lset(COACHK,"1");var c=$("dragCoach");if(c)c.remove();var m=$("mcard")||$("months");if(m&&m.focus)try{m.focus({preventScroll:true})}catch(x){}},true);
  document.addEventListener("pointerup",function(){if(G&&G.mode==="paint")setTimeout(function(){var c=$("dragCoach");if(c)c.remove()},0)},true);

  /* ---- Tras elegir, un aviso y nada más ---- */
  var _ap=applySel;applySel=function(kind){
    _ap(kind);var d=SELDONE;if(!d)return;SELDONE=null;SELMORE=false;drawDock();
    msg(d.txt,d.undo?undo(d.undo):null);
  };
  function askInOrder(s,e2,what){
    if(!guard())return null;
    var id=uid();REQ[id]=normReq({title:what||t("req.defTitle",{k:kidLabel()}),s:s,e:e2||s,by:MEID,status:"open",asks:[]});saveReq(id);
    var auto=autoAsk(id),p1=pendingAsk(REQ[id]),nx=nextContact(REQ[id]);
    return auto&&p1?t("msg.askedIn",{n:cName(p1.c)}):nx?t("msg.reqWa",{n:cName(nx)}):t("msg.reqSavedNo");
  }
  /* «Pedir cuidador» en la barra del calendario: se pide por orden de prioridad, sin más pasos */
  window.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest('#modeBar [data-selact="req"]');if(!b)return;
    e.stopImmediatePropagation();e.preventDefault();
    var ds=selKeys();if(!ds.length)return;
    var txt=askInOrder(ds[0],ds[ds.length-1]);if(txt==null)return;
    SEL={};SELPICK=false;SELDONE=null;vib(14);drawAll();notice(txt);
  },true);

  /* ---- Cuidadores: pedir cuidador en una hoja inferior ---- */
  function askBody(a,z,what){
    return '<div class="grid2"><label class="fld">'+t("care.from")+'<input type="date" id="anFrom" value="'+a+'" required></label><label class="fld">'+t("care.to")+'<input type="date" id="anTo" min="'+a+'" value="'+z+'"></label></div>'+
      '<label class="fld">'+t("v29.whatFor")+'<input id="anWhat" maxlength="60" autocomplete="off" value="'+esc(what||"")+'"></label>'+
      (askList().length?'<p class="ask-or">'+esc(t("v19.orPick"))+'</p>':'')+'<div id="askPickWrap">'+pickerHtml(a,z)+'</div>';
  }
  function openAskSheet(a,z){
    a=a||TODAY;z=z&&z>=a?z:a;ASKNEW=false;
    openForm({title:t("sel.req"),html:askBody(a,z,""),ok:t("v19.askOrder"),focus:false,
      onSubmit:function(){
        var f=$("anFrom").value,to=$("anTo").value||f;if(!isDate(f))return t("msg.needDate");if(to<f)to=f;
        var txt=askInOrder(f,to,$("anWhat").value.trim());if(txt==null)return null;
        CARESEC="events";lset("relevo-care-sec",CARESEC);setTimeout(function(){drawAll();notice(txt)},0);
      }});
  }
  window.addEventListener("click",function(e){
    var o=e.target.closest&&e.target.closest('[data-asknew="open"],[data-act2="askOpen2"]');
    if(o){e.stopImmediatePropagation();e.preventDefault();CARESEC="events";lset("relevo-care-sec",CARESEC);openAskSheet();return}
    var p=e.target.closest&&e.target.closest("#fsheet [data-pick]");if(!p)return;
    e.stopImmediatePropagation();e.preventDefault();
    var f=$("anFrom").value,to=$("anTo").value||f;if(!isDate(f)){formErr(t("msg.needDate"));return}if(to<f)to=f;
    var txt=askPerson(f,to,p.dataset.pick);if(!txt)return;
    closeForm();CARESEC="events";lset("relevo-care-sec",CARESEC);drawAll();notice(txt);
  },true);
  document.addEventListener("change",function(e){
    if(!e.target.closest||!e.target.closest("#fsheet")||(e.target.id!=="anFrom"&&e.target.id!=="anTo"))return;
    var a=$("anFrom").value,z=$("anTo").value;if(!isDate(a))return;if(!isDate(z)||z<a){z=a;$("anTo").value=a}$("anTo").min=a;
    var w=$("askPickWrap");if(w)w.innerHTML=pickerHtml(a,z);
  });
  newReqFor=function(s,e2){CARESEC="events";lset("relevo-care-sec",CARESEC);goTab("cuidadores");openAskSheet(s,e2)};

  /* ---- Cuidadores: contactos con la Card del sistema (cabecera: avatar, título, subtítulo y etiqueta) ---- */
  var _dal=drawAskList;drawAskList=function(){
    _dal.apply(this,arguments);
    [].forEach.call(document.querySelectorAll("#contacts button.ccard"),function(b){
      var id=b.dataset.contact,nm=b.querySelector(".cc-name b"),rel=b.querySelector(".cc-name .pill"),sub=b.querySelector(".cc-sub"),pr=b.querySelector(".prio-l"),av=b.querySelector(".av");
      var a=document.createElement("article");a.className="rl-card rl-card--interactive ccard2";
      var subTxt=[rel&&rel.textContent,sub&&sub.textContent].filter(Boolean).join(" · ");
      a.innerHTML='<header class="rl-card__head">'+(av?av.outerHTML:'')+'<div class="rl-card__titles"><h3 class="rl-card__title"><button type="button" class="rl-card__link" data-contact="'+esc(id)+'" aria-label="'+esc(b.getAttribute("aria-label")||"")+'"></button></h3><p class="rl-card__sub"></p></div>'+(pr?'<span class="rl-lbl '+(pr.classList.contains("p1")?'is-accent':'')+'" aria-hidden="true"></span>':'')+'</header>';
      a.querySelector(".rl-card__link").textContent=nm?nm.textContent:"";a.querySelector(".rl-card__sub").textContent=subTxt;if(pr)a.querySelector(".rl-lbl").textContent=pr.textContent;
      b.replaceWith(a);
    });
  };
  /* ---- Google Calendar en dos pasos: primero traer tus citas, después ver Relevo en Google ---- */
  /* Stepper vertical del DS: punto numerado (o ✓ si está hecho), raíl que une los pasos y estado en palabras */
  function step(n,title,body,state){
    var done=state==="done",cur=state==="current";
    return '<li class="vstep is-'+(state||"todo")+'"'+(cur?' aria-current="step"':'')+'><div class="vstep__rail" aria-hidden="true"><span class="vstep__dot">'+(done?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':n)+'</span><span class="vstep__line"></span></div>'+
      '<div class="vstep__body"><p class="vstep__over">'+esc(t("v19.stepOf",{n:n}))+' · '+esc(t(done?"v40.stepDone":cur?"v40.stepNow":"v40.stepNext"))+'</p><h3 class="vstep__title">'+esc(title)+'</h3><div class="vstep__content">'+body+'</div></div></li>'}
  function importBody(){var url=lget(GCAL_KEY)||"",at=+lget(GCAL_AT)||0;
    return '<p class="muted small">'+t("gin.lead")+'</p>'+
      '<label class="fld">'+t("gin.url")+'<input id="ginUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://calendar.google.com/calendar/ical/…/basic.ics" value="'+esc(url)+'"></label>'+
      '<p class="caption">'+t("gin.how")+'</p>'+
      '<div class="rl-actions"><button class="btn pri wide" data-act="ginRun">'+t("gin.run")+'</button>'+(url?'<button class="btn tert wide" data-act="ginForget">'+t("gin.forget")+'</button>':'')+'</div>'+
      '<p class="small muted" id="ginStatus" aria-live="polite">'+(at?esc(t("gin.last",{d:new Date(at).toLocaleString(LANG==="en"?"en-GB":LANG==="ca"?"ca-ES":"es-ES",{dateStyle:"medium",timeStyle:"short"})})+(lget("relevo-gcal-res")?" · "+lget("relevo-gcal-res"):"")):'')+'</p>'}
  function exportBody(){var u=icsUrl(),par=isParent();
    var h='<p class="muted small">'+t("v19.g2P")+'</p>';
    if(!remote)return h+'<p class="muted small">'+t("set.noSync")+'</p>';
    if(u)return h+'<div class="rl-actions"><a class="btn wide" href="https://calendar.google.com/calendar/render?cid='+encodeURIComponent(u.replace(/^https:/,"webcal:"))+'" target="_blank" rel="noopener">'+t("gcal.open")+'</a><button class="btn tert wide" data-act="gcalCopy">'+t("gcal.copy")+'</button></div><p class="caption">'+t("gcal.steps")+'</p>'+(par?'<button class="btn tert sm" data-act="gcalNew">'+t("gcal.renew")+'</button>':'');
    return h+(par?'<div class="rl-actions"><button class="btn wide" data-act="gcalNew">'+t("gcal.create")+'</button></div><p class="caption">'+t("gcal.needFn")+'</p>':'<p class="small muted">'+t("gcal.askParent")+'</p>');
  }
  var _ds=drawSettings;drawSettings=function(){
    var g=$("gcal"),keep=g&&g.contains(document.activeElement)&&document.activeElement.id==="ginUrl"?document.activeElement.value:null;
    _ds.apply(this,arguments);
    if(!g)return;
    var d1=!!lget(GCAL_KEY),d2=!!(remote&&icsUrl());
    g.innerHTML='<ol class="vstepper">'+step(1,t("v19.g1T"),importBody(),d1?"done":"current")+step(2,t("v19.g2T"),exportBody(),d2?"done":d1?"current":"todo")+'</ol>';
    if(keep!=null){var i=$("ginUrl");if(i){i.value=keep;i.focus()}}
  };

  /* ---- Ficha del día, para leer de un vistazo: adultos, niños y quién cuida (DaySheet del DS) ---- */
  var _rs=renderSheet;renderSheet=function(){
    _rs.apply(this,arguments);
    var s=SHEET,sh=$("sheet"),body=sh&&sh.querySelector(".rl-sheet__body");if(!s||!body)return;
    var par=isParent(),ps=people();
    function lab(tone,txt){return '<span class="rl-label'+(tone&&tone!=="neutral"?' rl-label--'+tone:'')+'"><span class="rl-cap">'+esc(txt)+'</span></span>'}
    function av(name,person,p){var ph=p&&photoOf(p);return '<span class="rl-avatar'+(person&&person!=="kid"?' rl-avatar--'+person:'')+'" style="--s:40px" role="img" aria-label="'+esc(name)+'">'+(ph?'<img src="'+esc(ph)+'" alt="">':'<span class="rl-cap">'+esc(initials(name))+'</span>')+'</span>'}
    function ln(kind,mod){return '<span class="rl-srow__line rl-line rl-line--'+kind+(mod?' rl-line--'+mod:'')+'" aria-hidden="true"></span>'}
    function row(media,title,detail,line,status){return '<div class="rl-srow"><div class="rl-srow__media">'+media+'</div><div class="rl-srow__text"><span class="rl-srow__title">'+esc(title)+'</span>'+(detail||line?'<span class="rl-srow__detail">'+(line||'')+esc(detail||'')+'</span>':'')+'</div>'+(status?'<div class="rl-srow__status">'+status+'</div>':'')+'</div>'}
    function card(title,rows){return '<section class="rl-scard"><div class="rl-scard__head"><h3 class="rl-scard__title">'+esc(title)+'</h3></div><div class="rl-scard__rows">'+rows+'</div></section>'}
    /* las tarjetas de peticiones que ya pinta la ficha (CoverageCard), separadas por estado */
    var covs=[].slice.call(body.querySelectorAll(".rl-cover")).filter(function(c){return c.querySelector('[data-sheet="goreq"]')});
    var first=covs.filter(function(c){return !c.classList.contains("rl-cover--covered")}).map(function(c){return c.outerHTML}).join("");
    var last=covs.filter(function(c){return c.classList.contains("rl-cover--covered")}).map(function(c){return c.outerHTML}).join("");
    /* los adultos: quién libra y por qué, quién trabaja y cuándo */
    var adults=ps.map(function(p){var d=p.doc||personDoc(p.id)||{},v=(d.mv||[]).indexOf(s)>-1,e=(d.me||[]).indexOf(s)>-1,b=v||e?[]:busyOf(p.id,s);
      var person=p.me?"me":p.parent?"partner":"person3",nm=p.me&&!MY.name?t("v19.you"):p.name;
      var status=v?lab("accent",t("v32.vac")):e?lab("accent",t("v32.exc")):b.length?lab("neutral",t("busy.busy")):lab("success",cap(t("sheet.free")));
      var detail=[roleName(p.role),b.length?b.map(ivTxt).join(", "):""].filter(Boolean).join(" · ");
      return row(av(nm,person,p),nm,detail,(v||e)&&p.parent?ln(p.me?"me":"partner",e?"leave":""):'',status)}).join("");
    /* los niños: dónde están y con quién */
    var kids=dayNeeds(s).map(function(d){var parts=[];
      if(d.sick)parts.push(cap(t("cov.sick")));
      d.src.forEach(function(x){var sc=SCH[d.kid.school];parts.push(x===t("cov.school")&&sc&&sc.h1&&sc.h2?x+" "+sc.h1+"–"+sc.h2:x)});
      d.by.forEach(function(x){parts.push((x.p.me?t("cov.you"):t("cov.with",{n:x.p.name}))+" "+x.ivs.map(ivTxt).join(", "))});
      if(d.gaps.length)parts.push(t("need.slot",{h:d.gaps.map(ivTxt).join(", ")}));
      var txt=parts.join(" · ");txt=txt?cap(txt):"";
      return row(av(d.kid.name,"kid"),d.kid.name,txt,'',d.gaps.length?lab("danger",t("care.open")):lab("success",t("care.covered")))}).join("");
    closedSchools(s).forEach(function(x){kids+=row('',t("sheet.noSchool")+(x.sc.kid?t("sheet.for",{k:x.sc.kid}):''),(x.sc.name||t("sheet.school"))+(x.ev.l?' · '+x.ev.l:''),ln("noschool",""),lab("warning",t("sheet.noSchool")))});
    var strip=body.querySelector(".rl-wstrip");
    body.innerHTML=(strip?strip.outerHTML:'')+first+card(t("sheet.adults"),adults)+(kids?card(t("sheet.kids"),kids):'')+last;
    /* pedir cuidador: acción terciaria, sin «Cambiar este día» */
    var acts=sh.querySelector(".rl-sheet__actions");if(acts)acts.remove();
    var hasReq=covs.length,gap=dayNeeds(s).filter(function(d){return d.gaps.length})[0];
    if(par&&!hasReq&&canWrite){
      var b=gap?'<button type="button" class="rl-btn rl-btn--tertiary rl-btn--md rl-btn--full" data-act="needReq" data-s="'+s+'" data-k="'+esc(gap.kid.name)+'" data-a="'+fromMin(gap.gaps[0][0])+'" data-b="'+fromMin(gap.gaps[0][1])+'"><span class="rl-cap">'+esc(t("need.ask",{k:gap.kid.name}))+'</span></button>'
        :'<button type="button" class="rl-btn rl-btn--tertiary rl-btn--md rl-btn--full" data-sheet="newreq"><span class="rl-cap">'+esc(t("sheet.need"))+'</span></button>';
      sh.insertAdjacentHTML("beforeend",'<div class="rl-sheet__actions">'+b+'</div>');
    }
  };
  Object.assign(I18N.es,{"v19.you":"Tú"});Object.assign(I18N.ca,{"v19.you":"Tu"});Object.assign(I18N.en,{"v19.you":"You"});

  /* ---- Desplegables propios (Select + Menu del sistema), sin el selector nativo del móvil ---- */
  var SID=0,OPEN=null;
  var CHEV='<svg class="rl-selbtn__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function labelFor(s){
    if(s.id){var l=document.querySelector('label[for="'+s.id+'"]');if(l)return l}
    var w=s.closest("label");return w||null;
  }
  function optText(s){var o=s.options[s.selectedIndex];return o?o.textContent:""}
  function sync(s){var b=s&&s._rlBtn;if(!b)return;b.querySelector(".rl-selbtn__v").textContent=optText(s);b.disabled=s.disabled;
    var o=s.options[s.selectedIndex];b.classList.toggle("is-ph",!!(o&&o.disabled&&!o.value))}
  function enhance(s){
    if(s._rlBtn||s.multiple||s.hasAttribute("data-native"))return;
    var b=document.createElement("button");b.type="button";b.className="rl-selbtn";b.setAttribute("aria-haspopup","listbox");b.setAttribute("aria-expanded","false");
    var vid="rlsv"+(++SID);b.innerHTML='<span class="rl-selbtn__v" id="'+vid+'"></span>'+CHEV;
    var l=labelFor(s);if(l){if(!l.id)l.id="rlsl"+SID;b.setAttribute("aria-labelledby",l.id+" "+vid)}
    else if(s.getAttribute("aria-label"))b.setAttribute("aria-label",s.getAttribute("aria-label"));
    if(s.getAttribute("aria-invalid"))b.setAttribute("aria-invalid",s.getAttribute("aria-invalid"));
    s.parentNode.insertBefore(b,s);s._rlBtn=b;b._rlSel=s;s.classList.add("rl-sel-native");s.tabIndex=-1;s.setAttribute("aria-hidden","true");
    sync(s);
  }
  function scan(root){(root||document).querySelectorAll("select").forEach(enhance)}
  var desc=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),di=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");
  Object.defineProperty(HTMLSelectElement.prototype,"value",{configurable:true,enumerable:desc.enumerable,get:desc.get,set:function(v){desc.set.call(this,v);sync(this)}});
  Object.defineProperty(HTMLSelectElement.prototype,"selectedIndex",{configurable:true,enumerable:di.enumerable,get:di.get,set:function(v){di.set.call(this,v);sync(this)}});
  new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.tagName==="SELECT")enhance(n);else if(n.querySelector)scan(n);if(n.tagName==="OPTION"&&n.parentNode)sync(n.parentNode)})})}).observe(document.body,{childList:true,subtree:true});
  document.addEventListener("change",function(e){if(e.target.tagName==="SELECT")sync(e.target)},true);
  /* la etiqueta lleva al botón, no al select escondido */
  document.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("label[for]");if(!l)return;var s=document.getElementById(l.htmlFor);if(s&&s._rlBtn){e.preventDefault();s._rlBtn.focus()}},true);
  document.addEventListener("focusin",function(e){var s=e.target;if(s.tagName==="SELECT"&&s._rlBtn)s._rlBtn.focus()});

  function close(focus){if(!OPEN)return;var o=OPEN;OPEN=null;o.list.remove();o.btn.setAttribute("aria-expanded","false");o.btn.removeAttribute("aria-controls");if(focus)o.btn.focus()}
  function place(o){
    var r=o.btn.getBoundingClientRect(),vh=window.innerHeight,lh=o.list.offsetHeight,below=vh-r.bottom-16,up=below<Math.min(lh,240)&&r.top>below;
    o.list.style.left=Math.max(16,Math.min(r.left,window.innerWidth-16-o.list.offsetWidth))+"px";
    o.list.style.minWidth=r.width+"px";o.list.style.maxWidth=Math.max(r.width,Math.min(320,window.innerWidth-32))+"px";
    var max=Math.max(160,(up?r.top:vh-r.bottom)-24);o.list.style.maxHeight=max+"px";
    if(up){o.list.style.top="";o.list.style.bottom=(vh-r.top+4)+"px"}else{o.list.style.bottom="";o.list.style.top=(r.bottom+4)+"px"}
  }
  function open(b){
    var s=b._rlSel;if(!s||s.disabled)return;close();
    var list=document.createElement("ul");list.className="rl-menu rl-sellist";list.setAttribute("role","listbox");list.id="rlsl-list";
    var lb=b.getAttribute("aria-labelledby");if(lb)list.setAttribute("aria-labelledby",lb.split(" ")[0]);
    [].forEach.call(s.options,function(o,i){if(o.disabled&&!o.value)return;
      var li=document.createElement("li");li.setAttribute("role","option");li.className="rl-menu__item";li.tabIndex=-1;li.dataset.i=i;
      li.setAttribute("aria-selected",String(i===s.selectedIndex));if(o.disabled)li.setAttribute("aria-disabled","true");
      li.innerHTML='<span class="rl-cap"></span><svg class="rl-sellist__ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';li.firstChild.textContent=o.textContent;list.appendChild(li)});
    document.body.appendChild(list);OPEN={btn:b,sel:s,list:list};b.setAttribute("aria-expanded","true");b.setAttribute("aria-controls",list.id);
    place(OPEN);var cur=list.querySelector('[aria-selected="true"]')||list.querySelector('[role="option"]:not([aria-disabled])');if(cur){cur.focus();cur.scrollIntoView({block:"nearest"})}
  }
  function choose(li){
    if(!OPEN||!li||li.getAttribute("aria-disabled"))return;var s=OPEN.sel,i=+li.dataset.i,changed=i!==s.selectedIndex;
    close(true);if(!changed)return;s.selectedIndex=i;
    s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}));
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest(".rl-selbtn");
    if(b){e.stopPropagation();if(OPEN&&OPEN.btn===b)close(true);else open(b);return}
    var li=e.target.closest&&e.target.closest(".rl-sellist [role=option]");
    if(li){e.stopPropagation();choose(li);return}
    if(OPEN&&!e.target.closest(".rl-sellist"))close();
  },true);
  window.addEventListener("keydown",function(e){
    var b=e.target.closest&&e.target.closest(".rl-selbtn");
    if(b&&!OPEN&&(e.key==="ArrowDown"||e.key==="ArrowUp"||(e.altKey&&e.key==="ArrowDown"))){e.preventDefault();open(b);return}
    if(!OPEN||!e.target.closest||!e.target.closest(".rl-sellist"))return;
    var items=[].slice.call(OPEN.list.querySelectorAll('[role=option]:not([aria-disabled])')),i=items.indexOf(document.activeElement),to=null;
    if(e.key==="ArrowDown")to=Math.min(items.length-1,i+1);else if(e.key==="ArrowUp")to=Math.max(0,i-1);else if(e.key==="Home")to=0;else if(e.key==="End")to=items.length-1;
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();choose(document.activeElement);return}
    else if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();close(true);return}
    else if(e.key==="Tab"){e.preventDefault();close(true);return}
    if(to!=null){e.preventDefault();items[to].focus()}
  },true);
  window.addEventListener("resize",function(){if(OPEN)place(OPEN)});
  document.addEventListener("scroll",function(e){if(OPEN&&!(e.target.closest&&e.target.closest(".rl-sellist")))close()},true);
  scan();
})();
/* ==== APK dic. 2026 (v40): ilustraciones, ficha del día como centro de todo, diálogo de arrastrar, insignias ==== */
(function(){
  var X={
    es:{"v40.or":"o","v40.stepDone":"Hecho","v40.stepNow":"Ahora","v40.stepNext":"Después",
      "sel.hint":"Toca un día para verlo y cambiarlo. Para marcar varios, mantén pulsado y arrastra.",
      "kids.lead":"Extraescolares y casals. Relevo calcula cuándo necesitan a alguien y quién está libre. Las citas médicas y los días de enfermedad se añaden tocando el día en el calendario.",
      "intro.escuelas.p":"Una tarjeta por hijo. Tócala para ver su escuela, sus horarios, los días sin cole y sus extraescolares.",
      "v40.kidsH":"Con los niños","v40.school":"Cole","v40.gap":"Sin cubrir","v40.covered":"Cubierto","v40.pl":"Asuntos propios",
      "v40.addH":"Añadir a este día","v40.dayH":"Tu día","v40.forKids":"Para los niños","v40.med":"Cita médica","v40.sick":"Enfermedad",
      "v40.medT":"Cita médica","v40.sickT":"Día de enfermedad","v40.who":"¿Para quién?","v40.at":"Hora","v40.end":"Hasta las","v40.where":"Dónde o con quién (opcional)","v40.wherePh":"Pediatra",
      "v40.notifyH":"¿Avisamos a alguien?","v40.nobody":"No, solo apuntarlo","v40.order":"Pedir por orden: el primero que pueda","v40.noContacts":"Añade contactos en Cuidadores para poder avisarles desde aquí.",
      "v40.needTime":"Pon la hora de la cita.","v40.badRange":"La hora de fin tiene que ser después.","v40.saved":"Apuntado. Lo verás en el calendario.",
      "v40.sickReq":"Día de enfermedad de {k}","v40.medReq":"Cita médica de {k}","v40.marked":"Marcado: {k}","v40.unmarked":"Quitado: {k}",
      "v40.allDay":"Todo el día","v40.noSchoolWhy":"Sin cole","v40.ask":"Pedir cuidador","v40.coachP":"Toca un día para ver quién está con los niños y cambiarlo. Para marcar varios seguidos, mantén el dedo sobre el primero hasta que vibre y arrastra hasta el último.",
      "v40.badgesH":"Tus insignias","v40.earned":"Conseguida","v40.how.onb":"Termina la bienvenida","v40.how.kid":"Añade a tu primer hijo","v40.how.school":"Añade el calendario del cole","v40.how.days":"Marca tus primeros días libres","v40.how.contact":"Añade a una persona de confianza","v40.how.ask":"Pide ayuda por primera vez","v40.locked":"Por conseguir","v40.stay":"Me quedo yo","v40.stayDone":"Te quedas con {k}.","v40.pickOne":"Elegir a quién","v40.whom":"A quién"},
    ca:{"v40.or":"o","v40.stepDone":"Fet","v40.stepNow":"Ara","v40.stepNext":"Després",
      "sel.hint":"Toca un dia per veure'l i canviar-lo. Per marcar-ne diversos, mantén premut i arrossega.",
      "kids.lead":"Extraescolars i casals. Relevo calcula quan necessiten algú i qui està lliure. Les visites mèdiques i els dies de malaltia s'afegeixen tocant el dia al calendari.",
      "intro.escuelas.p":"Una targeta per fill. Toca-la per veure'n l'escola, els horaris, els dies sense escola i les extraescolars.",
      "v40.kidsH":"Amb els nens","v40.school":"Escola","v40.gap":"Sense cobrir","v40.covered":"Cobert","v40.pl":"Assumptes propis",
      "v40.addH":"Afegir a aquest dia","v40.dayH":"El teu dia","v40.forKids":"Per als nens","v40.med":"Visita mèdica","v40.sick":"Malaltia",
      "v40.medT":"Visita mèdica","v40.sickT":"Dia de malaltia","v40.who":"Per a qui?","v40.at":"Hora","v40.end":"Fins a les","v40.where":"On o amb qui (opcional)","v40.wherePh":"Pediatra",
      "v40.notifyH":"Avisem algú?","v40.nobody":"No, només apuntar-ho","v40.order":"Demanar per ordre: el primer que pugui","v40.noContacts":"Afegeix contactes a Cuidadors per poder avisar-los des d'aquí.",
      "v40.needTime":"Posa l'hora de la visita.","v40.badRange":"L'hora de final ha de ser després.","v40.saved":"Apuntat. Ho veuràs al calendari.",
      "v40.sickReq":"Dia de malaltia de {k}","v40.medReq":"Visita mèdica de {k}","v40.marked":"Marcat: {k}","v40.unmarked":"Tret: {k}",
      "v40.allDay":"Tot el dia","v40.noSchoolWhy":"Sense escola","v40.ask":"Demanar cuidador","v40.coachP":"Toca un dia per veure qui és amb els nens i canviar-lo. Per marcar-ne diversos seguits, mantén el dit sobre el primer fins que vibri i arrossega fins a l'últim.",
      "v40.badgesH":"Les teves insígnies","v40.earned":"Aconseguida","v40.how.onb":"Acaba la benvinguda","v40.how.kid":"Afegeix el teu primer fill","v40.how.school":"Afegeix el calendari de l'escola","v40.how.days":"Marca els teus primers dies lliures","v40.how.contact":"Afegeix una persona de confiança","v40.how.ask":"Demana ajuda per primer cop","v40.locked":"Per aconseguir","v40.stay":"M'hi quedo jo","v40.stayDone":"Et quedes amb {k}.","v40.pickOne":"Triar a qui","v40.whom":"A qui"},
    en:{"v40.or":"or","v40.stepDone":"Done","v40.stepNow":"Now","v40.stepNext":"Next",
      "sel.hint":"Tap a day to see and change it. To mark several, hold and drag.",
      "kids.lead":"After-school clubs and day camps. Relevo works out when they need someone and who's free. Add doctor's appointments and sick days by tapping the day in the calendar.",
      "intro.escuelas.p":"One card per child. Tap it to see their school, hours, no-school days and activities.",
      "v40.kidsH":"With the kids","v40.school":"School","v40.gap":"Not covered","v40.covered":"Covered","v40.pl":"Personal day",
      "v40.addH":"Add to this day","v40.dayH":"Your day","v40.forKids":"For the kids","v40.med":"Doctor's appointment","v40.sick":"Sick day",
      "v40.medT":"Doctor's appointment","v40.sickT":"Sick day","v40.who":"For whom?","v40.at":"Time","v40.end":"Until","v40.where":"Where or with whom (optional)","v40.wherePh":"Paediatrician",
      "v40.notifyH":"Let someone know?","v40.nobody":"No, just note it","v40.order":"Ask in order: whoever can first","v40.noContacts":"Add contacts in Carers to let them know from here.",
      "v40.needTime":"Add the appointment time.","v40.badRange":"The end time has to be later.","v40.saved":"Noted. You'll see it on the calendar.",
      "v40.sickReq":"{k}'s sick day","v40.medReq":"{k}'s doctor's appointment","v40.marked":"Marked: {k}","v40.unmarked":"Removed: {k}",
      "v40.allDay":"All day","v40.noSchoolWhy":"No school","v40.ask":"Ask for a carer","v40.coachP":"Tap a day to see who's with the kids and change it. To mark several in a row, hold your finger on the first until it vibrates, then drag to the last.",
      "v40.badgesH":"Your badges","v40.earned":"Earned","v40.how.onb":"Finish the welcome","v40.how.kid":"Add your first child","v40.how.school":"Add the school calendar","v40.how.days":"Mark your first days off","v40.how.contact":"Add someone you trust","v40.how.ask":"Ask for help for the first time","v40.locked":"Not yet","v40.stay":"I'll stay","v40.stayDone":"You're staying with {k}.","v40.pickOne":"Choose who","v40.whom":"Who"}
  };
  for(var l in X)if(I18N[l])for(var k in X[l])I18N[l][k]=X[l][k];
  try{applyI18n()}catch(e){}

  /* ---- ilustraciones de los estados vacíos: hijos, contactos y eventos ---- */
  var ILL={kids:"empty-kids",care:"empty-care",events:"empty-events"};
  artIcon=function(k){var m=ILL[k];return m?'<span class="art art-img art-ill" aria-hidden="true"><img src="img/'+m+'.png" alt="" width="160" height="160" decoding="async"></span>':""};

  /* ---- utilidades de la ficha ---- */
  function loc(){return LANG==="en"?"en-GB":LANG==="ca"?"ca-ES":"es-ES"}
  function hrs(m){var h=Math.round(m/30)/2;return h.toLocaleString(loc())+" h"}
  function sumIv(ivs){return ivs.reduce(function(a,iv){return a+Math.max(0,iv[1]-iv[0])},0)}
  function lab(tone,txt){return '<span class="rl-label'+(tone&&tone!=="neutral"?' rl-label--'+tone:'')+'"><span class="rl-cap">'+esc(txt)+'</span></span>'}
  function av(name,person,p,size){var ph=p&&photoOf(p);return '<span class="rl-avatar'+(person&&person!=="kid"?' rl-avatar--'+person:'')+'" style="--s:'+(size||40)+'px" role="img" aria-label="'+esc(name)+'">'+(ph?'<img src="'+esc(ph)+'" alt="">':'<span class="rl-cap">'+esc(initials(name))+'</span>')+'</span>'}
  function docOf(p){return p.me?mineDoc():(p.doc||personDoc(p.id)||{})}
  /* por qué está libre un adulto ese día (vacaciones, sin sueldo, asuntos propios, festivo) */
  function whyOff(p,s){var d=docOf(p);
    if((d.mv||[]).indexOf(s)>-1)return {k:(d.pl||[]).indexOf(s)>-1?"pl":"mv",t:(d.pl||[]).indexOf(s)>-1?t("v40.pl"):t("v32.vac")};
    if((d.me||[]).indexOf(s)>-1)return {k:"me",t:t("v32.exc")};
    if(HS[s]===1)return {k:"hol",t:t("sheet.hol")};if(HS[s]===2)return {k:"hol",t:t("sheet.loc")};if(wd(s)>=5)return {k:"wk",t:t("sheet.wk")};
    return null}
  function pname(p){return p.me?t("v19.you"):p.name}
  function personKind(p){return p.me?"me":p.parent?"partner":"covered"}

  function btn(txt,attrs,variant,size,icon){return '<button type="button" class="rl-btn rl-btn--'+(variant||"secondary")+' rl-btn--'+(size||"md")+'" '+(attrs||'')+'>'+(icon||'')+'<span class="rl-cap">'+esc(txt)+'</span></button>'}
  /* SheetRow del DS: media, título, detalle (con la línea del calendario que explica) y estado */
  function srow(media,title,detail,line,status,cls){return '<div class="rl-srow'+(cls?' '+cls:'')+'">'+(media?'<div class="rl-srow__media">'+media+'</div>':'')+'<div class="rl-srow__text"><span class="rl-srow__title">'+esc(title)+'</span>'+(detail||line?'<span class="rl-srow__detail">'+(line||'')+esc(detail||'')+'</span>':'')+'</div>'+(status?'<div class="rl-srow__status">'+status+'</div>':'')+'</div>'}
  /* SheetCard del DS: superficie crema, título Castoro h3, etiqueta a un lado */
  function scard(title,aside,rows,sub){return '<section class="rl-scard"><div class="rl-scard__head"><h3 class="rl-scard__title">'+esc(title)+'</h3>'+(aside?'<span class="rl-scard__aside">'+aside+'</span>':'')+'</div>'+(sub?'<p class="dx-ctx">'+esc(sub)+'</p>':'')+'<div class="rl-scard__rows">'+rows+'</div></section>'}
  function hasReqOn(s){return keys(REQ).some(function(id){var r=REQ[id];return r.status!=="cancelled"&&r.s<=s&&s<=r.e})}
  /* CoverageCard «Sin cubrir», primero, con «Pedir cuidador» y «Me quedo yo» */
  function uncoveredCards(s){
    if(hasReqOn(s))return "";var par=isParent()&&canWrite;
    return dayNeeds(s).filter(function(d){return d.gaps.length}).map(function(d){var iv=d.gaps[0],a=fromMin(iv[0]),b=fromMin(iv[1]),at='data-s="'+s+'" data-k="'+esc(d.kid.name)+'" data-a="'+a+'" data-b="'+b+'"';
      return '<article class="rl-cover rl-cover--uncovered"><div class="rl-cover__head"><h3 class="rl-cover__title">'+esc(d.kid.name)+'</h3><span class="rl-cover__status">'+lab("danger",t("v40.gap"))+'</span></div>'+
        '<p class="rl-cover__dates">'+esc(d.gaps.map(ivTxt).join(", ")+" · "+hrs(sumIv(d.gaps)))+'</p>'+
        (par?'<div class="rl-cover__actions">'+btn(t("v40.ask"),'data-act="needReq" '+at,"primary","md")+btn(t("v40.stay"),'data-dx="stay" '+at,"secondary","md")+'</div>':'')+'</article>'}).join("");
  }
  /* «Los niños»: por cada hijo, quién está con él, a qué horas, cuántas y por qué */
  function kidsBlock(s){
    var needs=dayNeeds(s);if(!needs.length)return "";
    var cls=closedSchools(s);
    var covReq=keys(REQ).filter(function(id){var r=REQ[id];return r.status==="covered"&&r.cov&&r.s<=s&&s<=r.e});
    return needs.map(function(d){
      var k=d.kid,sc=SCH[k.school],rows=[],ctx=[];
      if(d.sick)ctx.push(t("v40.sick"));
      if(wd(s)>=5)ctx.push(t("sheet.wk"));else if(HS[s]===1)ctx.push(t("sheet.hol"));else if(HS[s]===2)ctx.push(t("sheet.loc"));
      else if(schoolClosed(k.school,s)){var ev=cls.filter(function(x){return x.sc===sc})[0];ctx.push(t("v40.noSchoolWhy")+(ev&&ev.ev&&ev.ev.l?" · "+ev.ev.l:""))}
      if(d.src.indexOf(t("cov.school"))>-1){var a=toMin(sc&&sc.h1)||540,b=toMin(sc&&sc.h2)||1020;rows.push({m:a,h:srow('',sc&&sc.name||t("v40.school"),ivTxt([a,b])+" · "+hrs(b-a),'','')})}
      d.evs.forEach(function(e){if(e.type!=="extra"&&e.type!=="casal")return;var a=toMin(e.a),b=toMin(e.b);if(e.type==="casal"){if(a==null)a=540;if(b==null)b=1020}if(a==null||b==null||b<=a||d.sick)return;
        rows.push({m:a,h:srow('',e.l||t("type2."+e.type),ivTxt([a,b])+" · "+hrs(b-a),'','')})});
      d.by.forEach(function(x){var w=whyOff(x.p,s),m=sumIv(x.ivs);
        rows.push({m:x.ivs[0][0],h:srow(av(pname(x.p),x.p.me?"me":"partner",x.p,32),pname(x.p),x.ivs.map(ivTxt).join(", ")+" · "+hrs(m),ln(x.p.me?"me":"partner",w&&w.k==="me"?"leave":""),w?lab("accent",w.t):'')})});
      covReq.forEach(function(id){var r=REQ[id];if(r.kid&&r.kid.toLowerCase()!==k.name.toLowerCase())return;
        var tm=r.t1?(r.t2?r.t1+"–"+r.t2:t("v32.from",{a:r.t1})):t("v40.allDay"),nm=cName(r.cov);
        rows.push({m:r.t1?toMin(r.t1):0,h:srow(av(nm,"person4",null,32),nm,tm,ln("covered",""),lab("success",t("v32.carer")))})});
      d.evs.forEach(function(e){if(e.type!=="med")return;var a=toMin(e.a),b=toMin(e.b);
        rows.push({m:a==null?0:a,h:srow('',e.l||t("v40.med"),a!=null&&b!=null?ivTxt([a,b]):e.a||t("v40.allDay"),'',lab("neutral",t("v40.med")))})});
      d.gaps.forEach(function(iv){rows.push({m:iv[0],h:srow('',t("v40.gap"),ivTxt(iv)+" · "+hrs(iv[1]-iv[0]),ln("uncovered",""),'',"is-gap")})});
      rows.sort(function(a,b){return a.m-b.m});
      return scard(k.name,d.gaps.length?lab("danger",t("v40.gap")):lab("success",t("v40.covered")),rows.map(function(r){return r.h}).join(""),ctx.join(" · "));
    }).join("");
  }
  function ln(kind,mod){return '<span class="rl-srow__line rl-line rl-line--'+kind+(mod?' rl-line--'+mod:'')+'" aria-hidden="true"></span>'}
  /* «Los adultos»: cómo está cada uno ese día */
  function adultsBlock(s){
    var ps=people();if(!ps.length)return "";
    return scard(t("sheet.adults"),'',ps.map(function(p){
      var w=whyOff(p,s),b=w&&w.k!=="wk"&&w.k!=="hol"?[]:busyOf(p.id,s),nm=pname(p),off=w&&(w.k==="mv"||w.k==="me"||w.k==="pl");
      var st=off?lab("accent",w.t):b.length?lab("neutral",t("busy.busy")):lab("success",cap(t("sheet.free")));
      return srow(av(nm,p.me?"me":p.parent?"partner":"person3",p,32),nm,[roleName(p.role),b.length?b.map(ivTxt).join(", "):""].filter(Boolean).join(" · "),off&&p.parent?ln(p.me?"me":"partner",w.k==="me"?"leave":""):'',st)}).join(""));
  }
  /* «Añadir a este día»: tu día con ToggleButtons en mosaico; lo de los niños con botones secundarios */
  var ICMED='<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>';
  var ICSICK='<svg class="rl-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/><path d="M12 9v7"/></svg>';
  function addBlock(s){
    if(!isParent()||!canWrite)return "";
    var pl=MY.pl||[],cur=MV[s]?(pl.indexOf(s)>-1?"pl":"mv"):ME[s]?"me":"",free=canOff(s),isLoc=CFG.loc.indexOf(s)>-1,wkd=wd(s)<5&&HS[s]!==1;
    function tile(k,label,kind,mod,dis){var on=k==="loc"?isLoc:cur===k;return '<button type="button" class="dx-tile" data-dx="day" data-k="'+k+'" aria-pressed="'+on+'"'+(dis&&!on?' disabled':'')+'><span class="rl-line rl-line--'+kind+(mod?' rl-line--'+mod:'')+' dx-tile__line" aria-hidden="true"></span><span class="dx-tile__l rl-cap">'+esc(label)+'</span></button>'}
    var tiles=tile("mv",t("v32.vac"),"me","",!free)+tile("me",t("v32.exc"),"me","leave",!free)+tile("pl",t("v40.pl"),"me","",!free)+(wkd?tile("loc",t("sheet.loc"),"holiday","",CFG.loc.filter(inY).length>=2):'');
    var kidActs=kidsList().length?'<p class="rl-dsheet__label" id="dxKidA">'+esc(t("v40.forKids"))+'</p><div class="rl-actions dx-row" role="group" aria-labelledby="dxKidA">'+btn(t("v40.med"),'data-dx="med"',"secondary","md",ICMED)+btn(t("v40.sick"),'data-dx="sick"',"secondary","md",ICSICK)+'</div>':'';
    return '<h3 class="rl-dsheet__label dx-h" id="dxAddH">'+esc(t("v40.addH"))+'</h3>'+
      '<p class="rl-dsheet__label" id="dxDayH">'+esc(t("v40.dayH"))+'</p><div class="dx-tiles" role="group" aria-labelledby="dxDayH">'+tiles+'</div>'+kidActs+
      '<div class="rl-actions dx-row">'+btn(t("v40.ask"),'data-sheet="newreq"',"tertiary","md")+'</div>';
  }

  var _rs40=renderSheet;
  renderSheet=function(){
    _rs40.apply(this,arguments);
    var s=SHEET,sh=$("sheet"),body=sh&&sh.querySelector(".rl-sheet__body");if(!s||!body)return;
    var strip=body.querySelector(".rl-wstrip");
    /* peticiones (CoverageCard): sin cubrir y abiertas primero, cubiertas después */
    var cv=[].slice.call(body.querySelectorAll(".rl-cover")).filter(function(c){return c.querySelector('[data-sheet="goreq"]')});
    var open=cv.filter(function(c){return !c.classList.contains("rl-cover--covered")}).map(function(c){return c.outerHTML}).join(""),done=cv.filter(function(c){return c.classList.contains("rl-cover--covered")}).map(function(c){return c.outerHTML}).join("");
    var unc=uncoveredCards(s),kb=kidsBlock(s),ab=addBlock(s);
    body.innerHTML=(strip?strip.outerHTML:'')+unc+open+done+
      (kb?'<h3 class="rl-dsheet__label dx-h">'+esc(t("sheet.kids"))+'</h3>'+kb:'')+ab+adultsBlock(s)+
      (!kb&&!cv.length&&!ab?'<p class="rl-dsheet__sub">'+esc(t("ds.empty"))+'</p>':'');
    var acts=sh.querySelector(".rl-sheet__actions");if(acts)acts.remove();
  };

  /* marcar el propio día desde la ficha */
  function dxDay(s,k){
    if(!guard())return;
    var prev={mv:clone(MV),me:clone(ME),pl:(MY.pl||[]).slice(),loc:CFG.loc.slice()},pl=MY.pl=MY.pl||[],on;
    if(k==="loc"){if(!applyDay(s,"loc"))return;on=CFG.loc.indexOf(s)>-1}
    else{
      var isPl=pl.indexOf(s)>-1,cur=MV[s]?(isPl?"pl":"mv"):ME[s]?"me":"";
      function clear(){delete MV[s];delete ME[s];var i=pl.indexOf(s);if(i>-1)pl.splice(i,1)}
      if(cur===k){clear();on=false}
      else{if(!cur&&!canOff(s)){msg(t("msg.alreadyFree"));return}clear();if(k==="me")ME[s]=1;else{MV[s]=1;if(k==="pl")pl.push(s)}on=true}
      POP[s]=1;saveMine();
    }
    vib(10);drawAll();
    var b=$("sheet").querySelector('[data-dx="day"][data-k="'+k+'"]');if(b)try{b.focus({preventScroll:true})}catch(x){}
    var nm={mv:t("v32.vac"),me:t("v32.exc"),pl:t("v40.pl"),loc:t("sheet.loc")}[k];
    msg(t(on?"v40.marked":"v40.unmarked",{k:nm}),undo(function(){MV=prev.mv;ME=prev.me;MY.pl=prev.pl;CFG.loc=prev.loc;saveMine();saveCfg();drawAll()}));
  }

  /* pedir ayuda: por orden, o a alguien concreto (en la app o por WhatsApp) */
  function dxAsk(title,kid,s,e,t1,t2,cid){
    var id=uid(),r=normReq({title:title,kid:kid,s:s,e:e,t1:t1||"",t2:t2||"",by:MEID,status:"open",asks:[]});REQ[id]=r;
    if(cid&&cid!=="order"){
      var mem=isMemberId(cid);r.asks.push({c:cid,at:new Date().toISOString(),r:"pending",sent:mem});saveReq(id);
      if(mem){notifyPush(cid.slice(2),t("push.askT",{n:myName()}),t("push.askB",{t:r.title,w:reqWhen(r)}));return t("pick.sentApp",{n:cName(cid)})}
      var C=CON[cid],num=C?waNumber(C.phone):"";
      if(num.length>=8){setTimeout(function(){notice(t("v28.opening",{n:C.name}),"busy");openWA("https://wa.me/"+num+"?text="+encodeURIComponent(waText(r,C)))},0);return null}
      return t("v29.createdWa",{n:cName(cid)});
    }
    saveReq(id);var auto=autoAsk(id),p1=pendingAsk(REQ[id]),nx=nextContact(REQ[id]);
    return auto&&p1?t("msg.askedIn",{n:cName(p1.c)}):nx?t("msg.reqWa",{n:cName(nx)}):t("msg.reqSavedNo");
  }
  function notifyHtml(def){
    var L=askList();
    if(!L.length)return '<p class="caption dx-note">'+esc(t("v40.noContacts"))+'</p>';
    function opt(v,title,on){return '<label class="dx-radio"><input type="radio" name="dxWho" value="'+v+'"'+(on?' checked':'')+'><span class="dx-radio__t rl-cap">'+esc(title)+'</span></label>'}
    return '<fieldset class="dx-notify"><legend>'+esc(t("v40.notifyH"))+'</legend>'+opt("none",t("v40.nobody"),def==="none")+opt("order",t("v40.order"),def==="order")+opt("pick",t("v40.pickOne"),false)+
      '<label class="fld dx-pick" id="dxPickF" hidden><span>'+esc(t("v40.whom"))+'</span><select id="dxPick">'+L.map(function(id){return '<option value="'+esc(id)+'">'+esc(cName(id)+" · "+t(isMemberId(id)?"pick.viaApp":"pick.viaWa"))+'</option>'}).join("")+'</select></label></fieldset>';
  }
  document.addEventListener("change",function(e){if(e.target.name!=="dxWho")return;var f=$("dxPickF");if(f)f.hidden=e.target.value!=="pick"});
  /* cita médica o día de enfermedad, desde la ficha del día */
  function kidEventForm(kind,s){
    if(!guard())return;var ks=kidsList();if(!ks.length)return;
    var kidF=ks.length>1?'<label class="fld"><span>'+esc(t("v40.who"))+'</span><select id="dxKid">'+ks.map(function(k){return '<option value="'+esc(k.name)+'">'+esc(k.name)+'</option>'}).join("")+'</select></label>':'';
    var when=kind==="sick"?'<div class="grid2"><label class="fld"><span>'+esc(t("care.from"))+'</span><input type="date" id="dxFrom" value="'+s+'"></label><label class="fld"><span>'+esc(t("care.to"))+'</span><input type="date" id="dxTo" min="'+s+'" value="'+s+'"></label></div>'
      :'<div class="grid2"><label class="fld"><span>'+esc(t("v40.at"))+'</span><input type="time" id="dxA" required></label><label class="fld"><span>'+esc(t("v40.end"))+'</span><input type="time" id="dxB"></label></div>'+
       '<label class="fld"><span>'+esc(t("v40.where"))+'</span><input id="dxL" maxlength="40" autocomplete="off" placeholder="'+esc(t("v40.wherePh"))+'"></label>';
    openForm({title:t(kind==="sick"?"v40.sickT":"v40.medT")+" · "+cap(fmtLong(s)),ok:t("kids.save"),focus:false,
      html:kidF+when+notifyHtml(kind==="sick"&&askList().length?"order":"none"),
      onSubmit:function(){
        var kid=ks.length>1?$("dxKid").value:ks[0].name,a0=s,e0=s,ta="",tb="",lb="";
        if(kind==="sick"){a0=$("dxFrom").value||s;e0=$("dxTo").value||a0;if(!isDate(a0))return t("msg.needDate");if(e0<a0)e0=a0}
        else{ta=$("dxA").value;tb=$("dxB").value;lb=$("dxL").value.trim();if(!ta)return t("v40.needTime");if(!tb)tb=calPlus(ta,1);if(tb<=ta)return t("v40.badRange")}
        var id=uid();KEV[id]=normKev({kid:kid,type:kind,s:a0,e:e0,a:ta,b:tb,l:lb});saveKev(id);
        var w=document.querySelector('#fsheet input[name="dxWho"]:checked'),who=w?w.value:"none",txt=t("v40.saved");if(who==="pick")who=$("dxPick").value;
        if(who!=="none"){var title=t(kind==="sick"?"v40.sickReq":"v40.medReq",{k:kid});var r=dxAsk(title,kid,a0,e0,ta,tb,who);if(r==null)txt=null;else txt=r}
        drawAll();if(txt)setTimeout(function(){notice(txt,"ok")},0);
      }});
  }
  function calPlus(tm,h){var p=tm.split(":"),m=(+p[0]+h)*60+(+p[1]||0);if(m>=1440)m=1439;return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2)}
  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("#sheet [data-dx]");if(!b)return;e.stopImmediatePropagation();
    var s=SHEET,k=b.dataset.dx;if(!s)return;
    if(k==="day")dxDay(s,b.dataset.k);else if(k==="med"||k==="sick")kidEventForm(k,s);
    else if(k==="stay"){if(!guard())return;var kd=b.dataset.k,rid=uid();REQ[rid]=normReq({title:t("need.reqTitle",{k:kd}),kid:kd,s:s,e:s,t1:b.dataset.a,t2:b.dataset.b,by:MEID,status:"covered",cov:"u:"+MEID,asks:[]});saveReq(rid);vib(10);drawAll();
      msg(t("v40.stayDone",{k:kd}),undo(function(){delete REQ[rid];delDoc("requests/"+rid);drawAll()}))}
  },true);

  /* ---- tocar un día abre su ficha; arrastrar sigue marcando varios ---- */
  var COACH_K="relevo-coach-days",TIP_K="relevo-tip-drag",COACHOPEN=false;
  function coachDlg(){
    if(COACHOPEN)return;COACHOPEN=true;
    var last=document.activeElement,bg=document.createElement("div"),d=document.createElement("div");
    bg.className="dlg-bg";d.className="dlg rl-dialog";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","coachDT");d.setAttribute("aria-describedby","coachDP");
    d.innerHTML='<div class="coach-demo od-drag" aria-hidden="true">'+[12,13,14,15,16].map(function(n,i){return '<span class="cd od'+i+'">'+n+'</span>'}).join("")+'<span class="od-finger"></span></div>'+
      '<h3 class="rl-dialog__title" id="coachDT">'+esc(t("v19.coachT"))+'</h3><p class="rl-dialog__body" id="coachDP">'+esc(t("v40.coachP"))+'</p><div class="rl-dialog__actions"><button type="button" class="rl-btn rl-btn--primary rl-btn--md"><span class="rl-cap">'+esc(t("v19.dragOk"))+'</span></button></div>';
    document.body.appendChild(bg);document.body.appendChild(d);
    var shut=[document.querySelector("main"),$("dock"),$("navWrap")];shut.forEach(function(x){if(x)x.inert=true});
    function close(){lset(COACH_K,"1");COACHOPEN=false;d.classList.add("out");bg.classList.add("out");setTimeout(function(){bg.remove();d.remove()},200);shut.forEach(function(x){if(x)x.inert=false});try{syncModal()}catch(x){}if(last&&document.contains(last))try{last.focus({preventScroll:true})}catch(x){}}
    d.querySelector("button").addEventListener("click",close);bg.addEventListener("click",close);
    d.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}else if(e.key==="Tab"){e.preventDefault();d.querySelector("button").focus()}});
    vib(10);setTimeout(function(){var b=d.querySelector("button");if(b)b.focus()},60);
  }
  var _ts40=toggleSel;
  toggleSel=function(s){
    if(isParent()&&(keys(SEL).length||SELMORE)){_ts40(s);return}
    if(isParent()&&canWrite&&VIEW==="month"&&!lget(COACH_K)&&!lget(TIP_K)){coachDlg();return}
    SELDONE=null;drawDock();openSheet(s);
  };

  /* ---- insignias: una por logro, con forma e icono propios ---- */
  var BORDER=["onb","kid","school","days","contact","ask"],BID=0;
  var BICON={onb:["M6 21V4","M6 4h11l-2.5 4 2.5 4H6"],kid:["M12 3.5a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4z","M6 20.5c.6-4.2 3-6.5 6-6.5s5.4 2.3 6 6.5"],
    school:["M3 10l9-5.5 9 5.5","M5 10v10h14V10","M10 20v-5h4v5"],days:["M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z","M4 10h16","M8 3v4","M16 3v4","M9 15l2 2 4-4"],
    contact:["M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z","M2.5 19.5c1-3 3.5-4.5 6.5-4.5s5.5 1.5 6.5 4.5","M16 5.5a3 3 0 0 1 0 6","M18 15c2 .5 3 2 3.5 4"],
    ask:["M6.2 15.5A7 7 0 0 1 12 5h1.5","M11.5 3.2 14 5l-2.5 1.8","M17.8 8.5A7 7 0 0 1 12 19h-1.5","M12.5 20.8 10 19l2.5-1.8"]};
  function poly(n,r1,r2,rot){var p=[];for(var i=0;i<n*(r2?2:1);i++){var r=r2&&i%2?r2:r1,a=(rot||0)+i*Math.PI*2/(n*(r2?2:1));p.push((60+r*Math.sin(a)).toFixed(1)+","+(60-r*Math.cos(a)).toFixed(1))}return p.join(" ")}
  function shape(k,fill){
    if(k==="onb")return '<polygon points="'+poly(12,58,50)+'" fill="'+fill+'"/>';
    if(k==="kid")return '<circle cx="60" cy="60" r="56" fill="'+fill+'"/>';
    if(k==="school")return '<path d="M60 4L106 19V56C106 85 87 105 60 116C33 105 14 85 14 56V19Z" fill="'+fill+'"/>';
    if(k==="days")return '<polygon points="'+poly(6,58,0,Math.PI/6)+'" fill="'+fill+'"/>';
    if(k==="contact")return '<rect x="20" y="20" width="80" height="80" rx="20" transform="rotate(45 60 60)" fill="'+fill+'"/>';
    return '<polygon points="'+poly(8,58,0,Math.PI/8)+'" fill="'+fill+'"/>';
  }
  window.badgeArt=badgeArt;
  function badgeArt(k,flat){
    var id="bdg"+(++BID),ic=BICON[k]||BICON.onb;
    return '<svg class="bdg bdg--'+k+'" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD464"/><stop offset=".55" stop-color="#FF9A5E"/><stop offset="1" stop-color="#FF5E5E"/></linearGradient></defs>'+
      shape(k,flat?"#FF5E5E":"url(#"+id+")")+'<g transform="translate(60 60) scale(.8) translate(-60 -60)">'+shape(k,"#B0183D")+'</g>'+
      '<g transform="translate(36 36) scale(2)" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ic.map(function(d){return '<path d="'+d+'"/>'}).join("")+'</g></svg>';
  }
  function badgeGot(k){return k==="onb"?!!lget(onbKey()):!!lget(joyKey(k))}
  function drawBadges(){
    var host=$("ppan-me");if(!host||!MEID)return;
    var box=$("badgeBox");
    if(!box){box=document.createElement("section");box.id="badgeBox";box.className="card badges";box.setAttribute("aria-labelledby","badgesH");var pr=$("profile");if(pr&&pr.parentNode===host)host.insertBefore(box,pr.nextSibling);else host.insertBefore(box,host.firstChild)}
    var n=0,items=BORDER.map(function(k){var b=BADGES[k],got=badgeGot(k);if(got)n++;
      return '<li class="badge '+(got?'is-got':'is-locked')+'"><span class="badge__art">'+badgeArt(k,true)+'</span><span class="badge__t"><b>'+esc(t(b[1]))+'</b><span>'+esc(got?t("v40.earned"):t("v40.how."+k))+'</span></span></li>'}).join("");
    box.innerHTML='<div class="badges__head"><h3 id="badgesH">'+esc(t("v40.badgesH"))+'</h3>'+lab(n===BORDER.length?"success":"neutral",n+" / "+BORDER.length)+'</div><ul class="badges__grid">'+items+'</ul>';
  }
  var _da40=drawAll;drawAll=function(){var r=_da40.apply(this,arguments);try{drawBadges()}catch(x){}return r};
})();
init();
})();

