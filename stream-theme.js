/* Dark mode toggle (2026-11-25). One tiny file shared by every page of a site.
   Pref is stored per site in localStorage "theme-pref": "auto" (follow device / claude.ai), "dark" or "light".
   It only sets <html data-theme>, plus the colour variables for that value, so every page that uses the shared palette follows it. */
(function(){
if(window.__themeToggle)return;window.__themeToggle=1;
var KEY="theme-pref",root=document.documentElement,mine=false,hostVal=root.getAttribute("data-theme");
function get(){try{var v=localStorage.getItem(KEY);return v==="dark"||v==="light"?v:"auto";}catch(e){return "auto";}}
function put(v){try{localStorage.setItem(KEY,v);}catch(e){}}
var CSS=':root[data-theme="dark"]{--bg:#131917;--panel:#1b2320;--ink:#e3ebe7;--muted:#9aa8a1;--line:#2d3833;--accent:#5cc49c;--accent-soft:#1f3a30;--ochre:#e0a052;--good:#5fcf8a;--good-soft:#1c3527;--bad:#ef7b70;--bad-soft:#3d2220;--cool:#5aa9f0;color-scheme:dark}'
+':root[data-theme="light"]{--bg:#eef1ef;--panel:#fff;--ink:#1d2622;--muted:#5d6a64;--line:#d3dbd7;--accent:#1f6b52;--accent-soft:#dcebe4;--ochre:#a8661c;--good:#2e7d4f;--good-soft:#e1f1e7;--bad:#b23a30;--bad-soft:#f7e3e0;--cool:#1c7ed6;color-scheme:light}'
+':root[data-theme="dark"] #cSync button,:root[data-theme="dark"] #cSync .pn{background:rgba(30,38,35,.95);color:#e3ebe7;border-color:rgba(255,255,255,.18)}'
+':root[data-theme="dark"] #cSync .pn .mut{color:#9aa8a1}:root[data-theme="dark"] #cSync .bar{background:#e3ebe7;color:#131917}:root[data-theme="dark"] #cSync .bar button{background:#131917;color:#e3ebe7}'
+':root[data-theme="light"] #cSync button,:root[data-theme="light"] #cSync .pn{background:rgba(255,255,255,.9);color:#1d2622;border-color:rgba(0,0,0,.15)}'
+':root[data-theme="light"] #cSync .pn .mut{color:#5d6a64}:root[data-theme="light"] #cSync .bar{background:#1d2622;color:#fff}:root[data-theme="light"] #cSync .bar button{background:#fff;color:#1d2622}'
+'#themeTog{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(122px + env(safe-area-inset-bottom,0px));z-index:399;width:36px;height:36px;border-radius:50%;border:1px solid var(--line,rgba(0,0,0,.2));background:var(--panel,#fff);color:var(--ink,#000);font:16px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.18);opacity:.92}'
+'#themeTog:hover{opacity:1}#themeTog:focus-visible{outline:2px solid var(--ochre,#a8661c);outline-offset:2px}@media print{#themeTog{display:none}}';
var nest=false;try{nest=window.parent!==window&&!!window.parent.document.getElementById("themeCSS");}catch(e){}
if(!nest)CSS+='@media(min-width:1600px){html{zoom:1.3}}@media(min-width:2200px){html{zoom:1.55}}';
var st=document.createElement("style");st.id="themeCSS";st.textContent=CSS;(document.head||root).appendChild(st);
function apply(){
  var p=get();mine=true;
  if(p==="auto"){if(hostVal)root.setAttribute("data-theme",hostVal);else root.removeAttribute("data-theme");}
  else root.setAttribute("data-theme",p);
  mine=false;sync();label();
}
function sync(){var v=root.getAttribute("data-theme");var fr=document.querySelectorAll("iframe");
  for(var i=0;i<fr.length;i++){try{var r=fr[i].contentDocument&&fr[i].contentDocument.documentElement;if(!r)continue;if(v)r.setAttribute("data-theme",v);else r.removeAttribute("data-theme");}catch(e){}}}
new MutationObserver(function(){
  if(mine)return;var v=root.getAttribute("data-theme"),p=get();
  if(p==="auto"){hostVal=v;sync();}else if(v!==p){apply();}else sync();
}).observe(root,{attributes:true,attributeFilter:["data-theme"]});
var btn;
function label(){if(!btn)return;var p=get();btn.textContent=p==="dark"?"\u{1F319}":p==="light"?"\u2600\uFE0F":"\u{1F313}";
  btn.title="Theme: "+p+" (tap to change)";btn.setAttribute("aria-label","Theme: "+p+". Tap to change.");}
function mount(){
  if(document.getElementById("themeTog")||!document.body)return;
  btn=document.createElement("button");btn.id="themeTog";btn.type="button";
  btn.onclick=function(){var p=get();put(p==="auto"?"dark":p==="dark"?"light":"auto");apply();};
  document.body.appendChild(btn);label();
}
document.addEventListener("load",function(e){if(e.target&&e.target.tagName==="IFRAME")sync();},true);
document.addEventListener("storage",function(e){if(e.key===KEY)apply();});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){mount();sync();});else{mount();sync();}
apply();
setTimeout(sync,800);setTimeout(sync,2500);
})();
