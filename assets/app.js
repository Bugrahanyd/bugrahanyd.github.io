/* Portfolyo: ayarları uygula (repo, LinkedIn, Bionluk, foto), dil düğmesi, e-posta kopyalama, ASCII alanı. */
(function () {
  "use strict";
  var C = window.PORTFOLYO || {};
  var EN = document.documentElement.lang === "en";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------- GitHub repo düğmeleri */
  var repolar = C.repolar || {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-repo]"), function (a) {
    var r = repolar[a.getAttribute("data-repo")];
    if (!r || !r.acik) { a.remove(); return; }
    a.href = "https://github.com/" + (r.sahip || C.github || "Bugrahanyd") + "/" + r.ad;
    a.target = "_blank";
    a.rel = "noopener";
    a.hidden = false;
  });

  /* ---------------------------------------------------------- LinkedIn / Bionluk */
  Array.prototype.forEach.call(document.querySelectorAll("[data-cfg]"), function (el) {
    var url = C[el.getAttribute("data-cfg")];
    if (url) {
      var a = document.createElement("a");
      a.className = el.className.replace(/\bbos\b/, "").trim();
      a.innerHTML = el.innerHTML;
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.removeAttribute("aria-disabled");
      var bekle = a.querySelector("[data-bekle]");
      if (bekle) bekle.textContent = bekle.getAttribute("data-bekle");
      el.replaceWith(a);
    }
  });

  /* ---------------------------------------------------------- fotoğraf */
  var foto = document.getElementById("foto");
  if (foto && C.foto) {
    var img = new Image();
    img.alt = EN ? "Buğrahan Yağız Demirci" : "Buğrahan Yağız Demirci";
    img.width = 224; img.height = 224;
    img.decoding = "async";
    img.onload = function () { foto.textContent = ""; foto.appendChild(img); };
    img.src = foto.getAttribute("data-src");
  }

  /* ---------------------------------------------------------- dil düğmesi: aynı bölüme git */
  var dil = document.getElementById("dil");
  if (dil) {
    var temel = dil.getAttribute("href").split("#")[0];
    var guncelle = function () { dil.setAttribute("href", temel + (location.hash || "")); };
    window.addEventListener("hashchange", guncelle);
    guncelle();
  }

  /* ---------------------------------------------------------- e-posta (spam botları için HTML'de düz yazılmaz) */
  var ep = (C.eposta || []).join("@");
  if (ep) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-ep]"), function (a) {
      a.href = "mailto:" + ep;
      if (a.hasAttribute("data-ep-yaz")) a.textContent = ep;
    });
  }

  /* ---------------------------------------------------------- e-posta kopyala */
  var kop = document.getElementById("kopyala");
  if (kop && ep && navigator.clipboard) {
    kop.hidden = false;
    var ilk = kop.textContent;
    kop.addEventListener("click", function () {
      navigator.clipboard.writeText(ep).then(function () {
        kop.textContent = EN ? "Copied ✓" : "Kopyalandı ✓";
        setTimeout(function () { kop.textContent = ilk; }, 1800);
      }, function () { /* izin yoksa sessiz geç */ });
    });
  }

  /* ---------------------------------------------------------- ASCII alanı */
  var pre = document.getElementById("ascii");
  if (!pre) return;
  var CH = " .·:-=+*#%";
  var cols = 0, rows = 0, t = Math.random() * 100, timer = null, gorunur = true;

  function olc() {
    var w = pre.clientWidth, h = pre.clientHeight;
    var cw = 7.8, ch = 13.65; // 13px IBM Plex Mono, line-height 1.05
    cols = Math.min(140, Math.ceil(w / cw));
    rows = Math.min(70, Math.ceil(h / ch));
  }
  function ciz() {
    var out = "";
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var v = Math.sin(x * 0.11 + t) * Math.cos(y * 0.19 - t * 0.7)
              + Math.sin((x + y) * 0.05 + t * 0.4)
              + Math.cos(Math.sqrt(x * x * 0.6 + y * y * 2.2) * 0.16 - t * 1.1);
        var i = Math.floor(((v + 3) / 6) * CH.length);
        out += CH.charAt(Math.max(0, Math.min(CH.length - 1, i)));
      }
      out += "\n";
    }
    pre.textContent = out;
  }
  function dongu() {
    t += 0.045;
    ciz();
  }
  function baslat() {
    if (reduce || timer || !gorunur || document.hidden) return;
    timer = setInterval(dongu, 110);
  }
  function durdur() { if (timer) { clearInterval(timer); timer = null; } }

  olc(); ciz();
  baslat();
  window.addEventListener("resize", function () { olc(); ciz(); });
  document.addEventListener("visibilitychange", function () { document.hidden ? durdur() : baslat(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      gorunur = e[0].isIntersecting;
      gorunur ? baslat() : durdur();
    }).observe(pre);
  }
})();
