/* Sayvoi shared navigation (menus). One definition for every page. */
(function(){
var D={
 groups:[
  {id:"audio",ic:"🎧",en:"Audio",ar:"الصوت",items:[
   ["/","🔄","Converter","المحوّل","Convert between MP3, WAV, OGG, FLAC and M4A","حوّل بين MP3 وWAV وOGG وFLAC وM4A"],
   ["/audio-cutter/","✂️","Audio cutter","قص الصوت","Trim and cut recordings","قصّ التسجيلات واقتطع أجزاء منها"],
   ["/audio-cleaner/","✨","Audio cleaner","منظّف الصوت","Reduce noise, trim silence, set volume","خفّف الضوضاء وأزل الصمت واضبط الصوت"],
   ["/audio-joiner/","🔗","Audio joiner","دمج الصوت","Join many audio files into one","ادمج ملفات صوتية كثيرة في ملف واحد"],
   ["/audio-speed/","⏩","Speed changer","تغيير السرعة","Slow down or speed up audio","أبطئ الصوت أو سرّعه"],
   ["/voice-recorder/","🎙️","Voice recorder","مسجّل الصوت","Record WAV or MP3 in your browser","سجّل صوتك بصيغة WAV أو MP3"],
   ["/pronunciation-trainer/","🎓","Pronunciation trainer","مدرّب النطق","Hear English sentences, record yourself and get a score","استمع لجمل إنجليزية وسجّل صوتك واحصل على تقييم"],
   ["/vowel-visualizer/","👄","Vowel visualizer","مرئي الحروف المتحركة","See your vowels on a chart and practice them","شاهد حركاتك على خريطة وتدرّب عليها"],
   ["/call-recorder/","📞","Call recorder","مسجّل المكالمات","Record two people in different places","سجّل شخصين في مكانين مختلفين"]]},
  {id:"video",ic:"🎬",en:"Video",ar:"الفيديو",items:[
   ["/video-to-audio/","🎞️","Video to audio","فيديو إلى صوت","Extract the audio from video files","استخرج الصوت من ملفات الفيديو"],
   ["/script-video/","📽️","Script to video","من السكربت إلى فيديو","Turn a script into a slide video","حوّل السكربت إلى فيديو شرائح"]]},
  {id:"qc",ic:"✅",en:"Check & organize",ar:"الفحص والتنظيم",items:[
   ["/check/","✅","Quality checker","فاحص الجودة","Find clipping, noise and silence","اكتشف القصّ والضوضاء والصمت"],
   ["/delivery-checker/","📦","Delivery checker","فاحص التسليم","Find missing and duplicate files in a ZIP","اعثر على الملفات الناقصة والمكررة في ZIP"],
   ["/audio-duration/","⏱️","Audio duration","مدة الملفات","Total length of many files","مجموع مدة ملفات كثيرة"],
   ["/mic-check/","🎙️","Mic & room check","فحص الميكروفون والغرفة","Test your mic, noise and echo in 30 seconds","اختبر الميكروفون والضوضاء والصدى في 30 ثانية"],
   ["/authenticity-check/","🕵️","Authenticity checker","فاحص أصالة التسجيلات","Detect fake WAV and duplicate recordings","اكشف ملفات WAV المزيفة والتسجيلات المكررة"],
   ["/mouth-sounds/","👄","Mouth sound checker","فاحص أصوات الفم","Find lip smacks and saliva clicks","اكشف مصمصة الشفاه وطقطقة الريق"],
   ["/spot-heal/","🩹","Audio spot healing","المعالجة الموضعية للصوت","Remove clicks, lip smacks and whistles","أزل النقرات ومصمصة الشفاه والصفير"],
   ["/audio-renamer/","🏷️","Batch renamer","إعادة التسمية","Rename recordings from a ZIP","أعد تسمية تسجيلات كثيرة من ZIP"]]},
  {id:"text",ic:"📝",en:"Text & Data",ar:"النصوص والبيانات",items:[
   ["/speech-to-text/","🗣️","Speech to text","الصوت إلى نص","Transcribe audio in your browser","حوّل الصوت إلى نص داخل متصفحك"],
   ["/sentence-splitter/","🧩","Sentence splitter","مقسّم الجمل","Split text into recording sentences","قسّم النص إلى جمل للتسجيل"],
   ["/numbers-to-words/","🔢","Numbers to words","الأرقام بالحروف","Digits to spoken Arabic words","حوّل الأرقام إلى كلمات عربية منطوقة"],
   ["/text-diff/","🔍","Text diff","مقارنة النصوص","Compare two texts and see the changes","قارن نصّين وشاهد التغييرات"],
   ["/csv-to-json/","🧾","CSV to JSON","CSV إلى JSON","Turn a CSV table into JSON","حوّل جدول CSV إلى JSON"],
   ["/arabic-text-cleaner/","🧹","Arabic text cleaner","منظّف النص العربي","Remove diacritics and normalize Arabic text","احذف التشكيل ووحّد النص العربي"],
   ["/transcript-checker/","📝","Transcript checker","مدقق التفريغ","Check transcripts and fix common mistakes","افحص التفريغات وأصلح الأخطاء الشائعة"],
   ["/subtitle-converter/","💬","Subtitle converter","محوّل الترجمة","Text, SRT and VTT subtitles in both directions","نص وترجمة SRT وVTT في الاتجاهين"],
   ["/colloquial-to-fusha/","📖","Colloquial to Fusha","العامية إلى الفصحى","Convert Egyptian Arabic to Standard Arabic","حوّل العامية المصرية إلى الفصحى"],
   ["/qr-code/","🔳","QR Code Generator","إنشاء باركود QR","Make QR codes for links, WhatsApp and Wi-Fi","أنشئ باركود QR للروابط والواتساب والواي فاي"],
   ["/dialogue-script/","🎭","Dialogue script studio","استوديو سكربت الحوار","Build, time and record conversation scripts","ابنِ سكربتات المحادثة ووقّتها وسجّلها"]]},
  {id:"docs",ic:"📄",en:"Documents",ar:"المستندات",items:[
   ["/sign-pdf/","✍️","Sign PDF","توقيع PDF","Sign a PDF with your own signature","وقّع ملف PDF بتوقيعك"],
  ["/word-to-pdf/","🔄","Word ⇄ PDF","Word ⇄ PDF","Convert Word to PDF and PDF to Word","حوّل Word إلى PDF وPDF إلى Word"],
  ["/organize-pdf/","🗂️","Merge & split PDF","دمج وتقسيم PDF","Merge, split, rotate and reorder PDF pages","ادمج وقسّم ودوّر ورتّب صفحات PDF"],
  ["/compress-pdf/","🗜️","Compress PDF","ضغط PDF","Make a PDF file smaller","صغّر حجم ملف PDF"],
  ["/edit-pdf/","✏️","Edit PDF","تعديل PDF","Change, delete and add text in a PDF","غيّر النص واحذفه وأضف نصًا في PDF"]]},
  {id:"img",ic:"🖼️",en:"Images",ar:"الصور",items:[
   ["/compress-image/","🗜️","Compress images","ضغط الصور","Make JPG, PNG and WEBP photos smaller","صغّر حجم صور JPG وPNG وWEBP"],
   ["/convert-image/","🔁","Image converter","محوّل الصور","Convert between JPG, PNG and WEBP","حوّل بين JPG وPNG وWEBP"],
   ["/resize-image/","📐","Resize images","تغيير مقاس الصور","Set the exact width and height","حدّد العرض والارتفاع بالضبط"],
   ["/images-to-pdf/","📑","Images to PDF","صور إلى PDF","Combine photos into one PDF","ادمج صورك في ملف PDF واحد"],
   ["/heic-to-jpg/","📱","HEIC to JPG","HEIC إلى JPG","Convert iPhone photos to JPG","حوّل صور الأيفون إلى JPG"]]}
 ],
 links:[["/articles/","Articles","المقالات"],["https://sayvoi.com/services/","Services","الخدمات"],["https://sayvoi.com/about/","About","عن الموقع"]]
};
function lang(){return (document.documentElement.getAttribute("lang")||"ar").slice(0,2)==="en"?"en":"ar";}
var CONV="https://convert.sayvoi.com",MAIN=location.hostname.replace(/^www\./,"")==="sayvoi.com";
function href(h){if(!MAIN)return h;if(h==="https://sayvoi.com/services/")return "/services/";return h.charAt(0)==="/"&&h!=="/"?CONV+h:(h==="/"?CONV+"/":h);}
function abs(h){try{var u=new URL(h,location.href);return u.origin+norm(u.pathname);}catch(e){return h;}}
function norm(p){p=p.replace(/index\.html$/,"");if(p.length>1&&p.slice(-1)!=="/")p=p.replace(/\/$/,"");return p;}
function here(){return norm(location.pathname);}
function same(h){return abs(href(h))===location.origin+here();}
function inArticles(){return !MAIN&&/^\/articles\//.test(location.pathname);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function build(L){
 var o='<a class="brand" href="/">Sayvoi</a><button type="button" class="sv-tg" aria-expanded="false"><span aria-hidden="true">☰</span> '+(L==="en"?"Menu":"القائمة")+'</button><div class="sv-row">';
 D.groups.forEach(function(g){
  var on=g.items.some(function(i){return same(i[0]);});
  o+='<div class="sv-dd"><button type="button" class="sv-btn'+(on?' on':'')+'" aria-haspopup="true" aria-expanded="false" data-g="'+g.id+'"><span class="sv-gi" aria-hidden="true">'+g.ic+'</span>'+esc(g[L])+'<svg class="sv-car" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
  o+='<div class="sv-pn" role="menu" hidden>';
  g.items.forEach(function(i){
   var cur=same(i[0]);
   o+='<a role="menuitem" class="sv-it'+(cur?' cur':'')+'" href="'+href(i[0])+'"'+(cur?' aria-current="page"':'')+'><span class="sv-ic" aria-hidden="true">'+i[1]+'</span><span class="sv-tx"><b>'+esc(L==="en"?i[2]:i[3])+'</b><small>'+esc(L==="en"?i[4]:i[5])+'</small></span></a>';
  });
  o+='</div></div>';
 });
 D.links.forEach(function(k){
  var cur=(k[0]==="/articles/"&&inArticles())||same(k[0]);
  o+='<a class="sv-ln'+(cur?' on':'')+'" href="'+href(k[0])+'">'+esc(L==="en"?k[1]:k[2])+'</a>';
 });
 return o+'</div>';
}
var nav=null,keep=[],busy=false,openBtn=null,timer=null;
function closeAll(){
 var b=nav&&nav.querySelectorAll(".sv-btn");if(!b)return;
 for(var i=0;i<b.length;i++){b[i].setAttribute("aria-expanded","false");var p=b[i].nextElementSibling;if(p)p.hidden=true;}
 openBtn=null;
}
function place(btn){
 var p=btn.nextElementSibling,r=btn.getBoundingClientRect(),vw=document.documentElement.clientWidth;
 var w=Math.min(380,vw-16);p.style.width=w+"px";
 var left=document.documentElement.dir==="rtl"?r.right-w:r.left;
 left=Math.max(8,Math.min(left,vw-w-8));
 p.style.left=left+"px";p.style.top=(r.bottom+8)+"px";
}
function open(btn){
 closeAll();btn.setAttribute("aria-expanded","true");var p=btn.nextElementSibling;p.hidden=false;place(btn);openBtn=btn;
}
function wire(){
 var tg=nav.querySelector(".sv-tg");
 if(tg){tg.setAttribute("aria-expanded",nav.classList.contains("sv-open")?"true":"false");tg.addEventListener("click",function(e){e.stopPropagation();closeAll();var o=nav.classList.toggle("sv-open");tg.setAttribute("aria-expanded",o?"true":"false");});}
 var btns=nav.querySelectorAll(".sv-btn");
 Array.prototype.forEach.call(btns,function(b){
  b.addEventListener("click",function(e){e.stopPropagation();if(openBtn===b&&!b._h)closeAll();else{open(b);b._h=false;}});
  var dd=b.parentNode;
  dd.addEventListener("mouseenter",function(){if(!window.matchMedia("(hover:hover)").matches)return;clearTimeout(timer);if(openBtn!==b){open(b);b._h=true;}});
  dd.addEventListener("mouseleave",function(){if(!window.matchMedia("(hover:hover)").matches)return;timer=setTimeout(closeAll,180);});
  b.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();open(b);var a=b.nextElementSibling.querySelector("a");if(a)a.focus();}});
  b.nextElementSibling.addEventListener("keydown",function(e){
   var as=Array.prototype.slice.call(this.querySelectorAll("a")),i=as.indexOf(document.activeElement);
   if(e.key==="ArrowDown"){e.preventDefault();as[(i+1)%as.length].focus();}
   else if(e.key==="ArrowUp"){e.preventDefault();as[(i-1+as.length)%as.length].focus();}
   else if(e.key==="Escape"){closeAll();b.focus();}
  });
 });
}
function render(){
 if(!nav||busy)return;
 busy=true;
 try{
  keep=[];
  Array.prototype.forEach.call(nav.querySelectorAll("button,[data-sv-keep]"),function(x){if(!x.closest(".sv-row")&&!x.classList.contains("sv-tg"))keep.push(x);});
  var L=lang();
  nav.innerHTML=build(L);
  keep.forEach(function(x){nav.appendChild(x);});
  nav.setAttribute("data-sv",L+"|"+here());
  wire();
 }finally{setTimeout(function(){busy=false;},0);}
}
function ensure(){
 if(!nav)return;
 if(nav.getAttribute("data-sv")!==lang()+"|"+here()||!nav.querySelector(".sv-row"))render();
}
function init(){
 nav=document.querySelector("nav.top");if(!nav)return;
 nav.classList.add("sv");
 render();
 new MutationObserver(function(){if(!busy)ensure();}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
 new MutationObserver(function(){if(!busy)ensure();}).observe(nav,{childList:true});
 document.addEventListener("click",function(e){if(openBtn&&!e.target.closest(".sv-dd"))closeAll();});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll();});
 window.addEventListener("resize",closeAll);
 window.addEventListener("scroll",function(){if(openBtn)closeAll();},{passive:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
