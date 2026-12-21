(function(){
  var LANGS=[["nl","🇳🇱","Nederlands"],["en","🇬🇧","English"],["de","🇩🇪","Deutsch"],["da","🇩🇰","Dansk"],["fr","🇫🇷","Français"],["sv","🇸🇪","Svenska"],["no","🇳🇴","Norsk"]];
  function getLang(){var m=document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);if(!m)return "nl";var p=decodeURIComponent(m[1]).split("/");return p[2]||"nl";}
  function domains(){var h=location.hostname,d=[""];if(h&&h.indexOf(".")>0){d.push(h,"."+h);var parts=h.split(".");if(parts.length>2)d.push("."+parts.slice(-2).join("."));}return d;}
  function setCookie(v,expire){domains().forEach(function(dm){document.cookie="googtrans="+v+";path=/"+(dm?";domain="+dm:"")+(expire?";expires=Thu, 01 Jan 1970 00:00:00 GMT":"");});}
  function choose(code){
    if(code==="nl"){setCookie("",true);location.reload();return;}
    setCookie("/nl/"+code,false);
    var c=document.querySelector(".goog-te-combo");
    if(c){c.value=code;c.dispatchEvent(new Event("change"));updateBtn(code);close();}
    else location.reload();
  }
  var sw,btn,menu;
  function updateBtn(code){if(btn)btn.querySelector(".lang-code").textContent=code.toUpperCase();if(menu)menu.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-current",b.dataset.lang===code?"true":"false");});}
  function close(){if(sw){sw.classList.remove("open");btn.setAttribute("aria-expanded","false");}}
  function build(){
    sw=document.querySelector(".lang-switcher");
    if(!sw){var nav=document.querySelector(".nav-container");if(!nav)return;sw=document.createElement("div");sw.className="lang-switcher notranslate";sw.setAttribute("translate","no");nav.appendChild(sw);}
    sw.innerHTML='<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Taal / Language">🌐 <span class="lang-code">NL</span> <span class="lang-caret">▾</span></button><ul class="lang-menu" role="menu"></ul>';
    btn=sw.querySelector(".lang-btn");menu=sw.querySelector(".lang-menu");
    LANGS.forEach(function(l){var li=document.createElement("li");li.innerHTML='<button type="button" role="menuitem" data-lang="'+l[0]+'"><span>'+l[1]+'</span> '+l[2]+'</button>';menu.appendChild(li);});
    btn.addEventListener("click",function(e){e.stopPropagation();var o=sw.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false");});
    menu.addEventListener("click",function(e){var b=e.target.closest("button[data-lang]");if(b)choose(b.dataset.lang);});
    document.addEventListener("click",function(e){if(!sw.contains(e.target))close();});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
    updateBtn(getLang());
  }
  window.solbackenTranslateInit=function(){new google.translate.TranslateElement({pageLanguage:"nl",includedLanguages:"en,de,da,fr,sv,no",autoDisplay:false},"google_translate_element");};
  function load(){
    if(!document.getElementById("google_translate_element")){var d=document.createElement("div");d.id="google_translate_element";document.body.appendChild(d);}
    var lg=document.logo;var logo=document.querySelector(".logo");if(logo){logo.classList.add("notranslate");logo.setAttribute("translate","no");}
    var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=solbackenTranslateInit";s.async=true;document.body.appendChild(s);
  }
  function init(){build();load();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
