(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var cur=document.createElement("div");
  cur.style.cssText="position:fixed;width:9px;height:9px;border-radius:50%;background:#CBE86B;pointer-events:none;z-index:9999;mix-blend-mode:difference;transform:translate(-50%,-50%);transition:width .2s,height .2s";
  if(!reduce&&matchMedia("(hover:hover)").matches){document.body.appendChild(cur);
    addEventListener("mousemove",function(e){cur.style.left=e.clientX+"px";cur.style.top=e.clientY+"px"});
    $$("a,button,.card,.gal figure").forEach(function(el){
      el.addEventListener("mouseenter",function(){cur.style.width="26px";cur.style.height="26px"});
      el.addEventListener("mouseleave",function(){cur.style.width="9px";cur.style.height="9px"});
    });
  }
  var io=null;
  if("IntersectionObserver" in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.06});
    $$(".r").forEach(function(el){io.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});
  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var px=$$("[data-par]");
  function onScroll(){
    var h=document.documentElement;
    bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(!reduce){px.forEach(function(el){
      var r=el.getBoundingClientRect(),mid=r.top+r.height/2-innerHeight/2;
      el.style.transform="translate3d(0,"+(mid*parseFloat(el.dataset.par||"0.06")).toFixed(2)+"px,0)";
    })}
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  $$("a[href^='#']").forEach(function(a){a.addEventListener("click",function(e){
    var t=$(a.getAttribute("href")); if(t){e.preventDefault();t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}
  })});
  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv)bg.addEventListener("click",function(){nv.classList.toggle("open")});
  $$(".cnt").forEach(function(el){
    var to=parseInt(el.dataset.to||el.textContent,10),st=null,dur=1100;
    function step(t){if(!st)st=t;var p=Math.min((t-st)/dur,1);
      el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toString();
      if(p<1)requestAnimationFrame(step)}
    if(!reduce)requestAnimationFrame(step);
  });
  var f=$("#lead-form form");
  if(f)f.addEventListener("submit",function(e){
    e.preventDefault();
    var d=new FormData(f),n=(d.get("name")||"").toString().trim(),ph=(d.get("phone")||"").toString().trim(),
        g=(d.get("cargo")||"").toString().trim(),r=(d.get("route")||"").toString().trim(),c=(d.get("comment")||"").toString().trim();
    var txt="Заявка с сайта%0AИмя: "+encodeURIComponent(n)+"%0AТелефон: "+encodeURIComponent(ph)+
      (g?"%0AГруз: "+encodeURIComponent(g):"")+(r?"%0AМаршрут: "+encodeURIComponent(r):"")+(c?"%0AКомментарий: "+encodeURIComponent(c):"");
    location.href="https://wa.me/375295518953?text="+txt;
  });
  var links=$$("a[href$='.html']");
  if(!reduce&&links.length){
    links.forEach(function(a){a.addEventListener("click",function(e){
      var href=a.getAttribute("href"); if(!href||a.target==="_blank")return;
      e.preventDefault();
      var c=document.createElement("div");
      c.style.cssText="position:fixed;inset:0;background:#0F2A22;z-index:9998;transform:translateY(100%);transition:transform .45s cubic-bezier(.7,0,.3,1)";
      document.body.appendChild(c);requestAnimationFrame(function(){c.style.transform="translateY(0)"});
      setTimeout(function(){location.href=href},430);
    })});
    addEventListener("pageshow",function(){$$("div[style*='9998']").forEach(function(n){n.remove()})});
  }
})();
