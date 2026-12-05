const T={
ar:{name:"مكتبة العلم والإيمان",tagline:"المعرفة نور، والعلم طريق الحضارة",search_ph:"ابحث عن كتاب أو مؤلف أو موضوع…",search:"بحث",nav_books:"الكتب",nav_videos:"الفيديوهات",nav_about:"المطور",assistant:"المساعد الذكي",send:"إرسال",ask_ph:"اسأل عن كتاب أو اطلب شرحاً…",read:"اقرأ",open:"فتح المصدر",listen:"استماع",explain:"اشرح بالذكاء الاصطناعي",loading:"جاري البحث…",empty:"لا نتائج. جرّب كلمات أخرى.",admin:"إدارة الفيديوهات",v_title:"عنوان الفيديو",v_url:"رابط يوتيوب أو mp4",v_token:"رمز الإدارة",add:"إضافة",novid:"لا توجد فيديوهات بعد.",noai:"المساعد غير مفعّل: أضف ANTHROPIC_API_KEY في ملف .env",dev:"مطوّر الموقع",degree:"بكالوريوس الذكاء الاصطناعي وعلم البيانات",cats:["الكتب الإسلامية","التاريخ","الفلسفة","الطب","الرياضيات","الذكاء الاصطناعي","الأدب العربي","中国历史"]},
en:{name:"Al-Ilm wa Al-Iman Library",tagline:"Knowledge is light, and science is the road of civilisation",search_ph:"Search a book, author or topic…",search:"Search",nav_books:"Books",nav_videos:"Videos",nav_about:"Developer",assistant:"AI Assistant",send:"Send",ask_ph:"Ask about a book or request an explanation…",read:"Read",open:"Open source",listen:"Listen",explain:"Explain with AI",loading:"Searching…",empty:"No results. Try other words.",admin:"Manage videos",v_title:"Video title",v_url:"YouTube or mp4 link",v_token:"Admin token",add:"Add",novid:"No videos yet.",noai:"Assistant is off: set ANTHROPIC_API_KEY in .env",dev:"Site developer",degree:"B.Sc. Artificial Intelligence & Data Science",cats:["Islamic studies","History","Philosophy","Medicine","Mathematics","Artificial intelligence","Arabic literature","Chinese history"]},
zh:{name:"知识与信仰图书馆",tagline:"知识是光明，科学是文明之路",search_ph:"搜索书名、作者或主题…",search:"搜索",nav_books:"图书",nav_videos:"视频",nav_about:"开发者",assistant:"AI 助手",send:"发送",ask_ph:"询问某本书或请求讲解…",read:"阅读",open:"打开来源",listen:"朗读",explain:"AI 讲解",loading:"搜索中…",empty:"没有结果。",admin:"管理视频",v_title:"视频标题",v_url:"YouTube 或 mp4 链接",v_token:"管理令牌",add:"添加",novid:"暂无视频。",noai:"助手未启用：请在 .env 设置 ANTHROPIC_API_KEY",dev:"网站开发者",degree:"人工智能与数据科学学士",cats:["伊斯兰研究","历史","哲学","医学","数学","人工智能","阿拉伯文学","中国历史"]},
fr:{name:"Bibliothèque Al-Ilm wa Al-Iman",tagline:"Le savoir est lumière, la science est la voie de la civilisation",search_ph:"Rechercher un livre, un auteur, un sujet…",search:"Chercher",nav_books:"Livres",nav_videos:"Vidéos",nav_about:"Développeur",assistant:"Assistant IA",send:"Envoyer",ask_ph:"Posez une question sur un livre…",read:"Lire",open:"Ouvrir la source",listen:"Écouter",explain:"Expliquer avec l'IA",loading:"Recherche…",empty:"Aucun résultat.",admin:"Gérer les vidéos",v_title:"Titre",v_url:"Lien YouTube ou mp4",v_token:"Jeton admin",add:"Ajouter",novid:"Aucune vidéo.",noai:"Assistant désactivé : définir ANTHROPIC_API_KEY dans .env",dev:"Développeur du site",degree:"Licence en IA et science des données",cats:["Études islamiques","Histoire","Philosophie","Médecine","Mathématiques","Intelligence artificielle","Littérature arabe","Histoire de la Chine"]},
es:{name:"Biblioteca Al-Ilm wa Al-Iman",tagline:"El conocimiento es luz y la ciencia, el camino de la civilización",search_ph:"Busca un libro, autor o tema…",search:"Buscar",nav_books:"Libros",nav_videos:"Vídeos",nav_about:"Desarrollador",assistant:"Asistente IA",send:"Enviar",ask_ph:"Pregunta sobre un libro…",read:"Leer",open:"Abrir fuente",listen:"Escuchar",explain:"Explicar con IA",loading:"Buscando…",empty:"Sin resultados.",admin:"Gestionar vídeos",v_title:"Título",v_url:"Enlace YouTube o mp4",v_token:"Token admin",add:"Añadir",novid:"Aún no hay vídeos.",noai:"Asistente apagado: define ANTHROPIC_API_KEY en .env",dev:"Desarrollador del sitio",degree:"Grado en IA y ciencia de datos",cats:["Estudios islámicos","Historia","Filosofía","Medicina","Matemáticas","Inteligencia artificial","Literatura árabe","Historia de China"]},
tr:{name:"İlim ve İman Kütüphanesi",tagline:"Bilgi nurdur, ilim medeniyetin yoludur",search_ph:"Kitap, yazar veya konu ara…",search:"Ara",nav_books:"Kitaplar",nav_videos:"Videolar",nav_about:"Geliştirici",assistant:"Yapay Zekâ Asistanı",send:"Gönder",ask_ph:"Bir kitap hakkında sor…",read:"Oku",open:"Kaynağı aç",listen:"Dinle",explain:"YZ ile açıkla",loading:"Aranıyor…",empty:"Sonuç yok.",admin:"Videoları yönet",v_title:"Başlık",v_url:"YouTube veya mp4 bağlantısı",v_token:"Yönetici anahtarı",add:"Ekle",novid:"Henüz video yok.",noai:"Asistan kapalı: .env içinde ANTHROPIC_API_KEY ayarlayın",dev:"Site geliştiricisi",degree:"Yapay Zekâ ve Veri Bilimi Lisansı",cats:["İslami ilimler","Tarih","Felsefe","Tıp","Matematik","Yapay zekâ","Arap edebiyatı","Çin tarihi"]}};
const LN={ar:"العربية",en:"English",zh:"中文",fr:"Français",es:"Español",tr:"Türkçe"},SPEECH={ar:"ar-SA",en:"en-US",zh:"zh-CN",fr:"fr-FR",es:"es-ES",tr:"tr-TR"};
const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);k.flat().forEach(x=>e.append(x));return e};
let lang=localStorage.lang||(T[(navigator.language||"ar").slice(0,2)]?navigator.language.slice(0,2):"ar"),cfg={},cur=null,chat=[],imgData=null,speakOn=true;
const tr=k=>(T[lang]&&T[lang][k])||T.en[k]||k;

function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";localStorage.lang=lang;
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=tr(e.dataset.i));
  document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=tr(e.dataset.ph));
  $("#chips").replaceChildren(...tr("cats").map(c=>el("button",{textContent:c,onclick:()=>{$("#q").value=c;doSearch()}})));
  renderDev();
}
$("#lang").replaceChildren(...Object.entries(LN).map(([k,v])=>el("option",{value:k,textContent:v,selected:k===lang})));
$("#lang").onchange=e=>{lang=e.target.value;applyLang()};
$("#yr").textContent=new Date().getFullYear();

async function api(u,o){const r=await fetch(u,o);if(!r.ok)throw new Error((await r.text()).slice(0,200));return r.json()}

/* ---- search ---- */
$("#searchForm").onsubmit=e=>{e.preventDefault();doSearch()};
async function doSearch(){
  const q=$("#q").value.trim();if(!q)return;
  $("#status").textContent=tr("loading");$("#grid").replaceChildren();location.hash="books";
  try{const d=await api("/api/search?q="+encodeURIComponent(q));renderBooks(d.results,$("#grid"));
    $("#status").textContent=d.results.length?d.results.length+" ✓":tr("empty")}
  catch(e){$("#status").textContent=e.message}
}
function renderBooks(list,box){
  box.replaceChildren(...list.map(b=>{
    const cov=el("div",{className:"cov"},b.title||"");
    if(b.cover){const i=el("img",{src:b.cover,alt:"",loading:"lazy"});i.onerror=()=>i.remove();cov.append(i)}
    const canRead=b.embed||b.text_url;
    return el("article",{className:"book"},cov,el("div",{className:"bi"},
      el("b",{textContent:b.title||"—"}),el("small",{textContent:[(b.authors||[]).join("، "),b.year].filter(Boolean).join(" • ")}),
      el("span",{className:"src",textContent:b.source}),
      el("div",{className:"acts"},
        canRead?el("button",{className:"g",textContent:tr("read"),onclick:()=>openReader(b)}):"",
        el("button",{textContent:canRead?"AI":tr("open"),onclick:()=>canRead?askAbout(b):window.open(b.link,"_blank","noopener")}))))}));
}

/* ---- reader ---- */
let rb=null,rpos=0,rfs=20;const CH=6000;
async function openReader(b){
  rb=b;cur={title:b.title,text:""};$("#reader").hidden=false;$("#rtitle").textContent=b.title;
  if(b.text_url){rpos=+localStorage["pos:"+b.id]||0;loadChunk()}
  else{$("#rbody").replaceChildren(el("iframe",{src:b.embed,allowFullscreen:true}));$("#rprev").hidden=$("#rnext").hidden=true;$("#rpos").textContent=""}
}
async function loadChunk(){
  $("#rprev").hidden=$("#rnext").hidden=false;$("#rbody").textContent="…";
  try{const d=await api("/api/text?url="+encodeURIComponent(rb.text_url)+"&start="+rpos+"&size="+CH);
    $("#rbody").textContent=d.text;cur.text=d.text;$("#rpos").textContent=Math.round((rpos/d.total)*100)+"%";rb.total=d.total;
    localStorage["pos:"+rb.id]=rpos;$("#rbody").scrollTop=0}
  catch(e){$("#rbody").textContent=e.message}
}
$("#rnext").onclick=()=>{if(rpos+CH<(rb.total||1e9)){rpos+=CH;loadChunk()}};
$("#rprev").onclick=()=>{rpos=Math.max(0,rpos-CH);loadChunk()};
$("#rplus").onclick=()=>{rfs+=2;$("#rbody").style.fontSize=rfs+"px"};
$("#rminus").onclick=()=>{rfs=Math.max(12,rfs-2);$("#rbody").style.fontSize=rfs+"px"};
$("#rnight").onclick=()=>document.body.classList.toggle("night");
$("#rclose").onclick=()=>{$("#reader").hidden=true;speechSynthesis.cancel()};
$("#rlisten").onclick=()=>speak($("#rbody").textContent.slice(0,3000));
$("#rai").onclick=()=>{$("#reader").hidden=true;openAI();send(tr("explain")+" — "+(cur.title||""))};

/* ---- voice ---- */
function speak(t){if(!("speechSynthesis" in window))return;speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t.replace(/[*#_`]/g,""));
  const guess=/[\u0600-\u06FF]/.test(t)?"ar":/[\u4e00-\u9fff]/.test(t)?"zh":lang;u.lang=SPEECH[guess]||"en-US";speechSynthesis.speak(u)}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
$("#mic").onclick=()=>{if(!SR)return alert("Speech recognition is not supported in this browser (use Chrome/Edge/Safari).");
  const r=new SR();r.lang=SPEECH[lang];r.onresult=e=>{$("#amsg").value=e.results[0][0].transcript;send()};$("#mic").classList.add("on");r.onend=()=>$("#mic").classList.remove("on");r.start()};
$("#spk").onclick=()=>{speakOn=!speakOn;$("#spk").classList.toggle("on",speakOn);if(!speakOn)speechSynthesis.cancel()};$("#spk").classList.add("on");

/* ---- AI assistant ---- */
function openAI(){$("#ai").hidden=false;sugs();if(!cfg.ai_enabled&&!$("#log").children.length)addMsg("a",tr("noai"))}
$("#aiBtn").onclick=openAI;$("#aclose").onclick=()=>$("#ai").hidden=true;
const esc=t=>t.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/^\s*[-*] /gm,"• ").replace(/^#+ (.+)$/gm,"<b>$1</b>");
function setA(m,t){m.innerHTML=md(t);m.append(el("button",{className:"cp",textContent:"⧉",title:"copy",onclick:()=>navigator.clipboard.writeText(t)}))}
function addMsg(r,t){const m=el("div",{className:"m "+r});if(r==="a"&&t!=="…")setA(m,t);else m.textContent=t;$("#log").append(m);$("#log").scrollTop=1e9;return m}
function saveChat(){try{localStorage.chat=JSON.stringify(chat.slice(-40))}catch(e){}}
function restoreChat(){try{chat=JSON.parse(localStorage.chat||"[]")}catch(e){chat=[]}chat.forEach(m=>addMsg(m.role==="user"?"u":"a",m.content))}
function sugs(){$("#sug").replaceChildren(...[tr("cats")[1],tr("cats")[5],tr("cats")[0]].map(c=>el("button",{textContent:"📚 "+c,onclick:()=>send(({ar:"اقترح لي كتباً في ",en:"Recommend books about ",zh:"推荐关于以下主题的书：",fr:"Recommande des livres sur ",es:"Recomiéndame libros sobre ",tr:"Şu konuda kitaplar öner: "}[lang]||"Recommend books about ")+c)})))}
$("#anew").onclick=()=>{chat=[];saveChat();$("#log").replaceChildren();$("#abooks").replaceChildren();speechSynthesis.cancel()};
function askAbout(b){cur={title:b.title,text:""};openAI();send(tr("explain")+": "+b.title)}
$("#asend").onclick=()=>send();$("#amsg").onkeydown=e=>{if(e.key==="Enter")send()};
$("#img").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
  r.onload=()=>{imgData={b64:r.result.split(",")[1],type:f.type};addMsg("u","🖼 "+f.name)};r.readAsDataURL(f)};
async function send(text){
  const t=(text||$("#amsg").value).trim();if(!t)return;$("#amsg").value="";addMsg("u",t);chat.push({role:"user",content:t});saveChat();
  const w=addMsg("a","…");$("#ctx").textContent=cur?cur.title:"";
  try{const d=await api("/api/assistant",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({
      messages:chat.slice(-12),book_title:cur&&cur.title,book_text:cur&&cur.text,image_b64:imgData&&imgData.b64,image_type:imgData&&imgData.type})});
    imgData=null;setA(w,d.reply);chat.push({role:"assistant",content:d.reply});saveChat();
    if(d.books&&d.books.length)$("#abooks").replaceChildren(...d.books.map(b=>el("a",{href:b.link,target:"_blank",rel:"noopener",textContent:"📖 "+b.title+" — "+(b.source||"")})));
    if(speakOn)speak(d.reply)}
  catch(e){w.textContent="⚠ "+e.message;chat.pop()}
}

/* ---- videos ---- */
function embed(u){
  const y=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if(y)return el("iframe",{src:"https://www.youtube-nocookie.com/embed/"+y[1],allowFullscreen:true,loading:"lazy"});
  if(/\.(mp4|webm)(\?|$)/i.test(u))return el("video",{src:u,controls:true,preload:"metadata"});
  return el("a",{href:u,target:"_blank",rel:"noopener",textContent:u});
}
async function loadVideos(){
  const v=await api("/api/videos");
  $("#vgrid").replaceChildren(...(v.length?v.map(x=>el("figure",{style:"margin:0"},embed(x.url),el("figcaption",{textContent:x.title}))):[el("p",{textContent:tr("novid")})]));
}
$("#vadd").onclick=async()=>{try{await api("/api/videos",{method:"POST",headers:{"content-type":"application/json","x-admin-token":$("#vk").value},
  body:JSON.stringify({title:$("#vt").value,url:$("#vu").value})});$("#vt").value=$("#vu").value="";loadVideos()}catch(e){alert(e.message)}};

/* ---- developer + socials ---- */
function renderDev(){
  if(!cfg.developer)return;const d=cfg.developer,s=cfg.social;
  $("#devbox").replaceChildren(el("h3",{textContent:d.name}),el("p",{textContent:tr("degree")}),
    el("p",{textContent:d.phones.join(" • ")}));
  $("#devname").textContent=d.name;
  const L=[["Instagram",s.instagram],["Facebook",s.facebook],["WhatsApp",s.whatsapp],["YouTube",s.youtube]];
  $("#soc").replaceChildren(...L.map(([n,u])=>el("a",{href:u,target:"_blank",rel:"noopener",textContent:n})));
}
window.Library={api,el,$,tr,get cfg(){return cfg},addNav(label,fn){$("nav").insertBefore(el("a",{href:"#",textContent:label,onclick:e=>{e.preventDefault();fn()}}),$("#lang"))},send,speak};
(async()=>{applyLang();restoreChat();try{cfg=await api("/api/config");applyLang();loadVideos();
  const pl=await api("/api/plugins");pl.frontend.forEach(f=>document.body.append(el("script",{src:"/static/plugins/"+f})))}catch(e){}})();
