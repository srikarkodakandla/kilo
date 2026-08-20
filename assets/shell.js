/* ============================================================
   Kilo — shared shell: header, footer, theme, toast, downloads,
   dropzone factory, and small helpers. Load on every page.
   Usage:  <script src="../assets/shell.js"></script>
           Kilo.mountShell({active:'pdf', base:'../'});
   ============================================================ */
(function(){
  "use strict";
  var Kilo = window.Kilo = {};

  /* ---- tiny helpers ---- */
  function el(tag, attrs, html){var e=document.createElement(tag);if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e;}
  Kilo.$  = function(s,c){return (c||document).querySelector(s);};
  Kilo.$$ = function(s,c){return [].slice.call((c||document).querySelectorAll(s));};
  Kilo.esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});};
  Kilo.bytes = function(b){if(b<1024)return b+" B";if(b<1048576)return (b/1024).toFixed(1)+" KB";return (b/1048576).toFixed(2)+" MB";};

  /* ---- icons ---- */
  var I = Kilo.icons = {
    logo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14 L10 8 L14 12 L20 6"/><path d="M20 6v5"/><path d="M20 6h-5"/></svg>',
    moon:'<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sun:'<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M20 15v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4"/></svg>',
    download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>',
    rotate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    /* category icons */
    pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h1.5a1.5 1.5 0 0 1 0 3H9v-3Zm0 0v5"/></svg>',
    image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/></svg>',
    sheet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
    edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
  };

  /* ---- theme ---- */
  var root=document.documentElement;
  try{var saved=localStorage.getItem("kilo-theme");if(saved)root.setAttribute("data-theme",saved);}catch(e){}
  Kilo.toggleTheme=function(){
    var cur=root.getAttribute("data-theme");
    var isDark=cur?cur==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
    var next=isDark?"light":"dark";root.setAttribute("data-theme",next);
    try{localStorage.setItem("kilo-theme",next);}catch(e){}
  };

  /* ---- toast ---- */
  var toastEl,toastMsg,tt;
  Kilo.toast=function(m,isErr){
    if(!toastEl){toastEl=el("div",{class:"toast"});toastEl.innerHTML=I.check+'<span></span>';document.body.appendChild(toastEl);toastMsg=toastEl.querySelector("span");}
    toastMsg.textContent=m;toastEl.classList.toggle("err",!!isErr);toastEl.classList.add("on");
    clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove("on");},2400);
  };

  /* ---- download (works in Claude artifact runtime AND self-hosted) ---- */
  Kilo.download=async function(filename, data){
    var blob = data instanceof Blob ? data : new Blob([data]);
    if(window.claude && typeof window.claude.use==="function"){
      try{
        var dl=await window.claude.use("downloads");
        if(dl){
          try{await dl.save({filename:filename,data:blob});Kilo.toast("Saved "+filename);}
          catch(err){if(err&&err.code==="declined")Kilo.toast("Download cancelled");else Kilo.toast("Couldn't save "+filename,true);}
          return;
        }
      }catch(e){}
    }
    var url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download=filename;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},1500);
    Kilo.toast("Saved "+filename);
  };

  /* ---- dropzone factory ---- */
  Kilo.dropzone=function(node, onFiles, opts){
    opts=opts||{};
    var input=el("input",{type:"file",hidden:"hidden"});
    if(opts.accept)input.accept=opts.accept;
    if(opts.multiple!==false)input.setAttribute("multiple","multiple");
    node.appendChild(input);
    function pick(){input.click();}
    node.addEventListener("click",pick);
    node.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});
    input.addEventListener("change",function(e){if(e.target.files.length)onFiles(e.target.files);input.value="";});
    ["dragenter","dragover"].forEach(function(ev){node.addEventListener(ev,function(e){e.preventDefault();node.classList.add("drag");});});
    ["dragleave","drop"].forEach(function(ev){node.addEventListener(ev,function(e){e.preventDefault();if(ev==="drop"||e.target===node)node.classList.remove("drag");});});
    node.addEventListener("drop",function(e){e.preventDefault();node.classList.remove("drag");if(e.dataTransfer&&e.dataTransfer.files.length)onFiles(e.dataTransfer.files);});
    return {open:pick};
  };
  // stop the whole window hijacking file drops
  window.addEventListener("dragover",function(e){e.preventDefault();});
  window.addEventListener("drop",function(e){e.preventDefault();});

  /* ---- reveal on scroll ---- */
  Kilo.revealInit=function(){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
    Kilo.$$(".reveal").forEach(function(x){io.observe(x);});
  };

  /* ---- lazy-load an external script once (for pdf-lib, xlsx, etc.) ---- */
  var loaded={};
  Kilo.lib=function(src){
    if(loaded[src])return loaded[src];
    loaded[src]=new Promise(function(res,rej){
      var s=el("script");s.src=src;s.async=true;s.onload=res;s.onerror=function(){rej(new Error("Failed to load "+src));};
      document.head.appendChild(s);
    });
    return loaded[src];
  };

  /* ---- mount header + footer ---- */
  Kilo.mountShell=function(cfg){
    cfg=cfg||{};var base=cfg.base||"";var active=cfg.active||"";
    var links=[["pdf","PDF"],["image","Image"],["document","Documents"],["spreadsheet","Spreadsheets"]];
    var linksHtml=links.map(function(l){return '<a href="'+base+'index.html#'+l[0]+'"'+(active===l[0]?' class="active"':'')+'>'+l[1]+'</a>';}).join("");
    var nav=el("nav",{class:"nav",id:"kilo-nav"});
    nav.innerHTML='<div class="wrap nav-in">'+
      '<a class="brand" href="'+base+'index.html"><span class="mark">'+I.logo+'</span>Kilo</a>'+
      '<div class="nav-links">'+linksHtml+'<a href="'+base+'index.html#all">All tools</a></div>'+
      '<div class="nav-right"><span class="badge-live"><span class="dot"></span>100% local</span>'+
      '<button class="icon-btn" id="kilo-theme" aria-label="Toggle theme">'+I.moon+I.sun+'</button></div></div>';
    document.body.insertBefore(nav,document.body.firstChild);
    Kilo.$("#kilo-theme").addEventListener("click",Kilo.toggleTheme);
    addEventListener("scroll",function(){nav.classList.toggle("scrolled",scrollY>8);},{passive:true});

    var foot=el("footer");
    foot.innerHTML='<div class="wrap foot">'+
      '<a class="brand" href="'+base+'index.html"><span class="mark">'+I.logo+'</span>Kilo</a>'+
      '<div class="foot-links"><a href="'+base+'index.html#pdf">PDF</a><a href="'+base+'index.html#image">Image</a>'+
      '<a href="'+base+'index.html#document">Documents</a><a href="'+base+'index.html#spreadsheet">Spreadsheets</a></div>'+
      '<span class="mono">Runs entirely in your browser · © 2026 Kilo</span></div>';
    document.body.appendChild(foot);

    /* Analytics: Cloudflare Web Analytics — privacy-first, cookieless, no consent banner needed */
    var cfa=el("script");cfa.defer=true;cfa.src="https://static.cloudflareinsights.com/beacon.min.js";
    cfa.setAttribute("data-cf-beacon",'{"token": "719f639d30104c42977c5aa3007921da"}');
    document.body.appendChild(cfa);

    /* ---- SEO: canonical URL + JSON-LD structured data (auto-derived per page) ---- */
    (function(){
      var origin=location.origin, url=origin+location.pathname;
      var can=el("link");can.rel="canonical";can.href=url;document.head.appendChild(can);
      function ld(o){var s=el("script");s.type="application/ld+json";s.textContent=JSON.stringify(o);document.head.appendChild(s);}
      var metaD=document.querySelector('meta[name="description"]');var desc=metaD?metaD.content:"";
      var isHome=/(^\/$|\/index\.html$)/.test(location.pathname);
      var name=(document.title||"Kilo").replace(/\s*[—-]\s*Kilo.*$/,"").replace(/\s*\(KB\)\s*/," ").trim()||"Kilo";
      if(isHome){
        ld({"@context":"https://schema.org","@type":"WebSite","name":"Kilo","url":origin+"/","description":desc});
        ld({"@context":"https://schema.org","@type":"Organization","name":"Kilo","url":origin+"/"});
      }else{
        ld({"@context":"https://schema.org","@type":"SoftwareApplication","name":name,"applicationCategory":"UtilitiesApplication",
          "operatingSystem":"Any (web browser)","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},
          "isAccessibleForFree":true,"description":desc,"url":url,"publisher":{"@type":"Organization","name":"Kilo","url":origin+"/"}});
      }
      var qas=Kilo.$$(".qa");
      if(qas.length){
        var items=qas.map(function(q){var sm=q.querySelector("summary"),a=q.querySelector(".a");
          return{"@type":"Question","name":sm?sm.textContent.replace(/\s+/g," ").trim():"","acceptedAnswer":{"@type":"Answer","text":a?a.textContent.replace(/\s+/g," ").trim():""}};})
          .filter(function(x){return x.name&&x.acceptedAnswer.text;});
        if(items.length)ld({"@context":"https://schema.org","@type":"FAQPage","mainEntity":items});
      }
      var crumb=document.querySelector(".crumb");
      if(crumb){var pos=1,list=[];
        [].slice.call(crumb.children).forEach(function(n){if(n.tagName!=="A"&&n.tagName!=="SPAN")return;
          var nm=n.textContent.replace(/\s+/g," ").trim();if(!nm)return;
          var it={"@type":"ListItem","position":pos++,"name":nm};if(n.tagName==="A")it.item=new URL(n.getAttribute("href"),url).href;list.push(it);});
        if(list.length)ld({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":list});
      }
    })();

    Kilo.revealInit();
  };
})();
