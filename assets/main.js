/* ===== رشيد الثانوية — سكربت الموقع ===== */
(function () {
  "use strict";

  /* --- قائمة الموبايل --- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("site-nav");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- تلوين أكواد بايثون --- */
  var KEYWORDS = ["and","as","assert","break","class","continue","def","del","elif","else","except","False","finally","for","from","global","if","import","in","is","lambda","None","nonlocal","not","or","pass","raise","return","True","try","while","with","yield"];
  var BUILTINS = ["print","input","int","float","str","bool","len","sum","max","min","range","type","list","round","abs","sorted","enumerate","append","items"];

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(code) {
    var re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;
    var out = "";
    var last = 0;
    var m;
    while ((m = re.exec(code)) !== null) {
      out += esc(code.slice(last, m.index));
      if (m[1]) {
        out += '<span class="c-com">' + esc(m[1]) + "</span>";
      } else if (m[2]) {
        out += '<span class="c-str">' + esc(m[2]) + "</span>";
      } else if (m[3]) {
        out += '<span class="c-num">' + esc(m[3]) + "</span>";
      } else if (m[4]) {
        var w = m[4];
        if (KEYWORDS.indexOf(w) !== -1) {
          out += '<span class="c-kw">' + w + "</span>";
        } else if (BUILTINS.indexOf(w) !== -1) {
          out += '<span class="c-bi">' + w + "</span>";
        } else {
          out += esc(w);
        }
      }
      last = re.lastIndex;
    }
    out += esc(code.slice(last));
    return out;
  }

  document.querySelectorAll('pre > code[data-lang="python"]').forEach(function (codeEl) {
    var raw = codeEl.textContent.replace(/^\n+|\s+$/g, "");
    codeEl.dataset.raw = raw;
    codeEl.innerHTML = highlight(raw);
  });

  /* --- زر نسخ الكود --- */
  document.querySelectorAll(".code-block").forEach(function (block) {
    var btn = block.querySelector(".copy-btn");
    var codeEl = block.querySelector("code");
    if (!btn || !codeEl) return;
    btn.addEventListener("click", function () {
      var text = codeEl.dataset.raw || codeEl.textContent;
      var done = function () {
        btn.textContent = "تم النسخ";
        btn.classList.add("done");
        setTimeout(function () {
          btn.textContent = "نسخ";
          btn.classList.remove("done");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* --- سنة الحقوق --- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
