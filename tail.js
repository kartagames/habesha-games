/* hg-v16 · a one-time welcome after moving to habeshacardgames.com, and (in the games) bringing the round result into view. Nothing here is sent anywhere. */
(function(){var d=document.documentElement;
function am(){return (d.lang||"").indexOf("am")===0||(function(){try{return localStorage.getItem("games.lang")==="am"}catch(e){return false}})()}
var T={en:{h:"Welcome to our new home!",p:"Habesha Card Games now lives at habeshacardgames.com. Your scores, names and games came with you.",
  s:"Put the new Habesha Card Games on your home screen, so it opens here every time:",and:"Android phone",
  andS:["Tap the menu ⋮ (three dots) at the top right.","Tap “Add to Home screen” or “Install app”.","Press and hold the old Habesha Card Games icon, then remove it."],
  ios:"iPhone or iPad",iosS:["Tap the Share button (a square with an arrow up).","Tap “Add to Home Screen”.","Press and hold the old Habesha Card Games icon, then remove it."],ok:"Got it!"},
 am:{h:"ወደ አዲሱ ቤታችን እንኳን ደህና መጡ!",p:"የሐበሻ ካርታ ጨዋታዎች አሁን በhabeshacardgames.com ይገኛሉ። ነጥቦችዎ፣ ስሞችዎና ጨዋታዎችዎ አብረውዎ መጥተዋል።",
  s:"ሁልጊዜ እዚህ እንዲከፈት አዲሱን የሐበሻ ካርታ ጨዋታዎች በስልክዎ መነሻ ገጽ ላይ ያስቀምጡ፦",and:"የAndroid ስልክ",
  andS:["ከላይ በቀኝ በኩል ያሉትን ሦስት ነጥቦች ⋮ ይንኩ።","“Add to Home screen” ወይም “Install app”ን ይንኩ።","የድሮውን የሐበሻ ካርታ ጨዋታዎች ምልክት ተጭነው ይያዙና ያስወግዱት።"],
  ios:"iPhone ወይም iPad",iosS:["የShare ቁልፉን ይንኩ (ወደ ላይ ቀስት ያለበት ካሬ)።","“Add to Home Screen”ን ይንኩ።","የድሮውን የሐበሻ ካርታ ጨዋታዎች ምልክት ተጭነው ይያዙና ያስወግዱት።"],ok:"ገባኝ!"}};
var moved=false;try{moved=localStorage.getItem("hg.moved")==="1"}catch(e){}
if(moved){try{localStorage.removeItem("hg.moved")}catch(e){}
 var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 var st=document.createElement("style");st.textContent=
 '#hcWelcome{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,20,16,.6)}'+
 '#hcWelcome .bx{background:#fff;color:#1d2b25;border:3px solid #C2902A;border-radius:22px;max-width:460px;width:100%;max-height:92vh;overflow:auto;padding:20px;display:flex;flex-direction:column;gap:10px;font-size:1rem;line-height:1.45}'+
 '#hcWelcome h2{margin:0;text-align:center;font-size:1.35rem;color:#1E5E48}#hcWelcome .ic{text-align:center;font-size:2.4rem;line-height:1}#hcWelcome p{margin:0}#hcWelcome .s{font-weight:700}'+
 '#hcWelcome .st{border:1.5px solid #d9dfd8;border-radius:14px;padding:10px 12px}#hcWelcome .st.on{border-color:#1E5E48}#hcWelcome ol{margin:6px 0 0;padding-left:1.4em}#hcWelcome li{margin:3px 0}'+
 '#hcWelcome button{align-self:center;min-height:50px;padding:8px 28px;border:0;border-radius:999px;background:#1E5E48;color:#fff;font:inherit;font-weight:700;cursor:pointer}#hcWelcome button:focus-visible{outline:3px solid #C2902A;outline-offset:3px}';
 document.head.appendChild(st);
 var w=document.createElement("div");w.id="hcWelcome";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-labelledby","hcwH");
 w.innerHTML='<div class="bx"><div class="ic" aria-hidden="true">🏡</div><h2 id="hcwH"></h2><p class="p"></p><p class="s"></p><div class="st on"><b></b><ol><li></li><li></li><li></li></ol></div><div class="st"><b></b><ol><li></li><li></li><li></li></ol></div><button type="button"></button></div>';
 function fill(){var L=T[am()?"am":"en"],q=function(s){return w.querySelector(s)};q("h2").textContent=L.h;q(".p").textContent=L.p;q(".s").textContent=L.s;
  var order=ios?[["ios","iosS"],["and","andS"]]:[["and","andS"],["ios","iosS"]];
  w.querySelectorAll(".st").forEach(function(x,i){x.querySelector("b").textContent=L[order[i][0]];x.querySelectorAll("li").forEach(function(li,j){li.textContent=L[order[i][1]][j]})});
  q("button").textContent=L.ok}
 fill();w.querySelector("button").onclick=function(){w.remove()};document.body.appendChild(w);
 new MutationObserver(function(){if(document.body.contains(w))fill()}).observe(d,{attributes:true,attributeFilter:["lang"]});
 setTimeout(function(){var b=w.querySelector("button");if(b)b.focus({preventScroll:true});w.querySelector(".bx").scrollTop=0},50)}
/* Round result: when it appears below the screen, scroll gently down to it once, after any cheer has closed and not while the player is scrolling. */
var panels=document.querySelectorAll(".panel.result");if(!panels.length)return;
var lastUser=0;["touchstart","touchmove","wheel","keydown"].forEach(function(t){window.addEventListener(t,function(){lastUser=Date.now()},{passive:true})});
var done=new WeakMap(),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function blocking(){var c=document.getElementById("cheer"),tz=document.getElementById("teaser"),wl=document.getElementById("hcWelcome");return (c&&!c.hidden)||(tz&&!tz.hidden&&tz.offsetParent!==null)||!!wl}
function check(p,tries){if(p.hidden||!p.offsetParent){done.delete(p);return}
 if(done.get(p))return;
 if(blocking()||Date.now()-lastUser<900){if(tries<40)setTimeout(function(){check(p,tries+1)},300);return}
 done.set(p,true);var r=p.getBoundingClientRect(),vh=innerHeight||d.clientHeight;
 if(r.top>=0&&r.bottom<=vh)return;
 p.scrollIntoView({behavior:calm?"auto":"smooth",block:r.height>vh?"start":"end"})}
panels.forEach(function(p){new MutationObserver(function(){if(p.hidden)done.delete(p);else setTimeout(function(){check(p,0)},250)}).observe(p,{attributes:true,attributeFilter:["hidden"]})});
})();
