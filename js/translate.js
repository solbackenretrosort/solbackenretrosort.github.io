(function () {
  var LANGS = [
    ["nl", "🇳🇱", "Nederlands"],
    ["en", "🇬🇧", "English"],
    ["de", "🇩🇪", "Deutsch"],
    ["da", "🇩🇰", "Dansk"],
    ["fr", "🇫🇷", "Français"],
    ["sv", "🇸🇪", "Svenska"],
    ["no", "🇳🇴", "Norsk"]
  ];
  var SUB_LANGS = { en: 1, de: 1, da: 1, fr: 1, sv: 1, no: 1 };

  function detectContext() {
    var path = location.pathname || "/";
    var parts = path.split("/").filter(Boolean);
    var curLang = "nl";
    var page = "index.html";

    // Find if a language subfolder appears in the path (works on root domain and subpaths)
    var langIdx = -1;
    for (var i = parts.length - 1; i >= 0; i--) {
      if (SUB_LANGS[parts[i]]) {
        langIdx = i;
        break;
      }
    }

    if (langIdx !== -1) {
      curLang = parts[langIdx];
      var rest = parts[langIdx + 1];
      if (rest && rest.indexOf(".html") !== -1) {
        page = rest;
      } else {
        page = "index.html";
      }
    } else {
      var last = parts[parts.length - 1] || "";
      if (last.indexOf(".html") !== -1) {
        page = last;
      } else {
        page = "index.html";
      }
      var docLang = (document.documentElement.getAttribute("lang") || "nl").toLowerCase().slice(0, 2);
      if (SUB_LANGS[docLang]) {
        curLang = docLang;
      }
    }

    return { lang: curLang, page: page };
  }

  function targetUrl(targetLang) {
    var ctx = detectContext();
    var hash = location.hash || "";
    var file = ctx.page === "index.html" ? "index.html" : ctx.page;
    if (ctx.lang === "nl") {
      if (targetLang === "nl") return null;
      return targetLang + "/" + file + hash;
    } else {
      if (targetLang === ctx.lang) return null;
      if (targetLang === "nl") return "../" + file + hash;
      return "../" + targetLang + "/" + file + hash;
    }
  }

  var sw, btn, menu;
  function updateBtn(code) {
    if (btn) btn.querySelector(".lang-code").textContent = code.toUpperCase();
    if (menu) {
      menu.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-current", b.dataset.lang === code ? "true" : "false");
      });
    }
  }

  function close() {
    if (sw) {
      sw.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  }

  function choose(code) {
    var url = targetUrl(code);
    close();
    if (url) {
      location.href = url;
    }
  }

  function build() {
    sw = document.querySelector(".lang-switcher");
    if (!sw) {
      var nav = document.querySelector(".nav-container");
      if (!nav) return;
      sw = document.createElement("div");
      sw.className = "lang-switcher notranslate";
      sw.setAttribute("translate", "no");
      nav.appendChild(sw);
    }
    sw.innerHTML =
      '<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Taal / Language">' +
        '🌐 <span class="lang-code">NL</span> <span class="lang-caret">▾</span>' +
      '</button>' +
      '<ul class="lang-menu" role="menu"></ul>';
    btn = sw.querySelector(".lang-btn");
    menu = sw.querySelector(".lang-menu");
    LANGS.forEach(function (l) {
      var li = document.createElement("li");
      li.innerHTML = '<button type="button" role="menuitem" data-lang="' + l[0] + '"><span>' + l[1] + '</span> ' + l[2] + '</button>';
      menu.appendChild(li);
    });
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var o = sw.classList.toggle("open");
      btn.setAttribute("aria-expanded", o ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (b) choose(b.dataset.lang);
    });
    document.addEventListener("click", function (e) {
      if (!sw.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    updateBtn(detectContext().lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
