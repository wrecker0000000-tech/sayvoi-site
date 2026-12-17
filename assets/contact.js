(function(){
if(window.__svc)return;window.__svc=1;
var WA="https://wa.me/message/6ZZFHW44SB2VE1";
var FORM="https://docs.google.com/forms/d/e/1FAIpQLScWg4tmK4qSqg1NI65SraDVRheZSAhhif079fQ8SvuchGbLgA/viewform";
var T={en:{fab:"Chat with us",wa:"WhatsApp",waD:"Message us directly",ms:"Leave a message",msD:"We reply by email",ttl:"Leave us a message",open:"Open the form in a new tab",close:"Close",hint:"Reply within 1-2 working days"},
ar:{fab:"تواصل معنا",wa:"واتساب",waD:"راسلنا مباشرة",ms:"اترك رسالتك",msD:"نرد عليك بالبريد",ttl:"اترك رسالتك",open:"افتح الفورم في تبويب جديد",close:"إغلاق",hint:"نرد خلال يوم أو يومي عمل"}};
var css=".svc-fab{position:fixed;bottom:18px;inset-inline-end:18px;z-index:900;font-family:inherit}"+
".svc-b{display:flex;align-items:center;gap:8px;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:15px;color:#fff;background:linear-gradient(135deg,#7c4dff,#2f80ed);padding:12px 18px;border-radius:999px;box-shadow:0 8px 24px rgba(60,40,160,.35)}"+
".svc-b:focus-visible{outline:3px solid rgba(106,61,240,.45);outline-offset:2px}"+
".svc-p{position:absolute;bottom:58px;inset-inline-end:0;width:min(290px,calc(100vw - 36px));background:#fff;border:1px solid #dfe3f0;border-radius:18px;box-shadow:0 18px 48px rgba(40,30,110,.22);padding:8px;color:#1b2240}"+
".svc-p[hidden]{display:none}"+
".svc-i{display:flex;gap:12px;align-items:center;width:100%;text-align:start;text-decoration:none;color:inherit;background:transparent;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;font:inherit}"+
".svc-i:hover,.svc-i:focus-visible{background:#f3f0ff;outline:none}"+
".svc-i .e{font-size:22px}.svc-i b{display:block;font-size:15px}.svc-i small{color:#5b6482;font-size:12.5px}"+
".svc-h{margin:4px 12px 6px;font-size:12px;color:#5b6482}"+
".svc-m{position:fixed;inset:0;z-index:1000;background:rgba(15,15,40,.55);display:flex;align-items:center;justify-content:center;padding:14px}"+
".svc-m[hidden]{display:none}"+
".svc-d{background:#fff;border-radius:18px;width:min(640px,100%);height:min(86vh,720px);display:flex;flex-direction:column;overflow:hidden;color:#1b2240}"+
".svc-t{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-bottom:1px solid #dfe3f0}"+
".svc-t b{font-size:16px}.svc-t a{font-size:13px}.svc-x{border:1px solid #dfe3f0;background:#fff;border-radius:99px;padding:5px 12px;cursor:pointer;font:inherit;font-size:14px}"+
".svc-d iframe{flex:1;width:100%;border:0}"+
".svc-fab{transition:opacity .2s,transform .2s}.svc-fab.cp .svc-b{padding:13px}.svc-fab.cp .svc-b .lb{display:none}.svc-fab.hd{opacity:0;pointer-events:none;transform:translateY(8px)}.svc-i .e{display:grid;place-items:center;color:#6a3df0}"+
"@media (max-width:700px){.svc-fab.up{bottom:78px}.svc-fab.lo{display:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var box=document.createElement("div");box.className="svc-fab";
box.innerHTML='<div class="svc-p" hidden role="menu"><a class="svc-i" href="'+WA+'" target="_blank" rel="noopener"><span class="e"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/></svg></span><span><b data-k="wa"></b><small data-k="waD"></small></span></a><button type="button" class="svc-i" data-o="1"><span class="e"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span><span><b data-k="ms"></b><small data-k="msD"></small></span></button><div class="svc-h" data-k="hint"></div></div><button type="button" class="svc-b" aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/></svg><span class="lb" data-k="fab"></span></button>';
var m=document.createElement("div");m.className="svc-m";m.hidden=true;
m.innerHTML='<div class="svc-d" role="dialog" aria-modal="true"><div class="svc-t"><b data-k="ttl"></b><span><a href="'+FORM+'" target="_blank" rel="noopener" data-k="open"></a> <button type="button" class="svc-x" data-k="close"></button></span></div><div class="svc-f" style="flex:1;display:flex"></div></div>';
if(document.querySelector(".stk"))box.className+=" up";
if(document.querySelector("iframe.frame"))box.className+=" lo";
document.body.appendChild(box);document.body.appendChild(m);
function L(){return (document.documentElement.getAttribute("lang")||"en").slice(0,2)==="ar"?"ar":"en";}
function tx(){var t=T[L()];[].forEach.call(document.querySelectorAll(".svc-fab [data-k],.svc-m [data-k]"),function(e){e.textContent=t[e.getAttribute("data-k")];});}
function hl(){var l=L();[].forEach.call(document.querySelectorAll("iframe.frame"),function(f){var u=f.getAttribute("src")||"";if(u.indexOf("docs.google.com/forms")<0)return;var n=u.replace(/[?&]hl=[a-z-]+/,"");n+=(n.indexOf("?")<0?"?":"&")+"hl="+l;n=n.replace("?&","?");if(n!==u)f.setAttribute("src",n);});}
hl();new MutationObserver(function(){tx();hl();}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
tx();new MutationObserver(tx).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
var p=box.querySelector(".svc-p"),b=box.querySelector(".svc-b");
function tg(v){p.hidden=!v;b.setAttribute("aria-expanded",v?"true":"false");}
b.addEventListener("click",function(e){e.stopPropagation();tg(p.hidden);});
function lbl(){b.setAttribute("aria-label",T[L()].fab);}lbl();new MutationObserver(lbl).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
function cp(){if(!p.hidden)return;box.classList.toggle("cp",(window.pageYOffset||document.documentElement.scrollTop)>120);}
window.addEventListener("scroll",cp,{passive:true});cp();
var ft=document.querySelector("footer");if(ft&&"IntersectionObserver"in window){new IntersectionObserver(function(en){box.classList.toggle("hd",en[0].isIntersecting&&p.hidden);}).observe(ft);}
document.addEventListener("click",function(e){if(!box.contains(e.target))tg(false);});
function closeM(){m.hidden=true;}
box.querySelector("[data-o]").addEventListener("click",function(){tg(false);var f=m.querySelector(".svc-f");if(!f.firstChild){var i=document.createElement("iframe");i.src=FORM+"?embedded=true";i.title="Contact form";i.loading="lazy";f.appendChild(i);}m.hidden=false;});
m.querySelector(".svc-x").addEventListener("click",closeM);
m.addEventListener("click",function(e){if(e.target===m)closeM();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeM();tg(false);}});
})();
