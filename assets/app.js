/* Nüsha: ayarlar (repo linkleri, e-posta), tema, damgalar, örnek fiş ve karbon kopyalı staj formu. */
(function () {
  "use strict";
  var C = window.PORTFOLYO || {};
  var kok = document.documentElement;
  var EN = kok.lang === "en";
  var $ = function (id) { return document.getElementById(id); };
  var hepsi = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  kok.classList.add("js");

  /* ---------- GitHub linkleri: yalnız açık depolar görünür */
  hepsi("[data-repo]").forEach(function (a) {
    var r = (C.repolar || {})[a.getAttribute("data-repo")];
    if (!r || !r.acik) { a.remove(); return; }
    a.href = "https://github.com/" + (r.sahip || C.github || "Bugrahanyd") + "/" + r.ad;
    a.target = "_blank";
    a.rel = "noopener";
    a.hidden = false;
  });

  /* ---------- e-posta (spam botları için HTML'de düz yazılmaz) */
  var ep = (C.eposta || []).join("@");
  if (ep) hepsi("[data-ep]").forEach(function (a) {
    a.href = "mailto:" + ep;
    if (a.hasAttribute("data-ep-yaz")) a.textContent = ep;
  });

  function kopyalat(dugme, metinAl) {
    if (!dugme || !navigator.clipboard) { if (dugme) dugme.hidden = true; return; }
    dugme.hidden = false;
    var ilk = dugme.textContent, t;
    dugme.addEventListener("click", function () {
      navigator.clipboard.writeText(metinAl()).then(function () {
        dugme.textContent = EN ? "Copied" : "Kopyalandı";
        duyur(dugme.textContent);
        clearTimeout(t);
        t = setTimeout(function () { dugme.textContent = ilk; }, 1800);
      }, function () { /* izin yoksa sessiz geç */ });
    });
  }
  function duyur(m) { var d = $("duyuru"); if (d) d.textContent = m; }

  /* ---------- dil düğmesi: aynı bölüme git */
  var dil = $("dil");
  if (dil) {
    var temel = dil.getAttribute("href").split("#")[0];
    var dilGuncelle = function () { dil.setAttribute("href", temel + location.hash); };
    window.addEventListener("hashchange", dilGuncelle);
    dilGuncelle();
  }

  /* ---------- tema: kâğıt (açık) / karbon (koyu) */
  var tema = $("tema"), koyuMu = window.matchMedia("(prefers-color-scheme: dark)");
  function karbonda() { var s = kok.getAttribute("data-tema"); return s ? s === "karbon" : koyuMu.matches; }
  function temaYaz() {
    var k = karbonda();
    tema.textContent = k ? (EN ? "Paper" : "Kâğıt") : (EN ? "Carbon" : "Karbon");
    tema.setAttribute("aria-label", k ? (EN ? "Paper side: light theme" : "Kâğıt yüzü: açık tema") : (EN ? "Carbon side: dark theme" : "Karbon yüzü: koyu tema"));
    hepsi("meta[name=theme-color]").forEach(function (m) { m.content = k ? "#131312" : "#ffffff"; });
  }
  if (tema) {
    tema.hidden = false;
    temaYaz();
    tema.addEventListener("click", function () {
      var y = karbonda() ? "kagit" : "karbon";
      kok.setAttribute("data-tema", y);
      try { localStorage.setItem("tema", y); } catch (e) { /* kapalıysa yalnız bu sayfada geçerli */ }
      temaYaz();
    });
    if (koyuMu.addEventListener) koyuMu.addEventListener("change", temaYaz);
  }

  /* ---------- kırmızı damgalar görününce vurur; üstteki uç bulunduğun nüshayı gösterir */
  var vurlar = hepsi(".vur");
  if ("IntersectionObserver" in window) {
    var g = new IntersectionObserver(function (l) {
      l.forEach(function (e) {
        if (!e.isIntersecting) return;
        g.unobserve(e.target);
        setTimeout(function () { e.target.classList.add("vuruldu"); }, 260);
      });
    }, { threshold: 0.6 });
    vurlar.forEach(function (v) { g.observe(v); });

    var uclar = {}, serit = document.querySelector(".uclar");
    hepsi(".uclar a").forEach(function (a) { uclar[a.getAttribute("href").slice(1)] = a; });
    var b = new IntersectionObserver(function (l) {
      l.forEach(function (e) {
        var a = uclar[e.target.id];
        if (!a || !e.isIntersecting) return;
        for (var k in uclar) uclar[k].removeAttribute("aria-current");
        a.setAttribute("aria-current", "true");
        if (serit.scrollWidth > serit.clientWidth) serit.scrollLeft = a.offsetLeft - serit.offsetLeft - (serit.clientWidth - a.offsetWidth) / 2;
      });
    }, { rootMargin: "-45% 0px -54% 0px" });
    Object.keys(uclar).forEach(function (k) { if ($(k)) b.observe($(k)); });
  } else vurlar.forEach(function (v) { v.classList.add("vuruldu"); });

  /* ---------- örnek fiş: borç = alacak değilse iade */
  var fis = hepsi(".fis-tablo input"), oncekiFark = null;
  function sayiAl(i) { return parseInt(i.value.replace(/\D/g, ""), 10) || 0; }
  function bicim(n) { return n.toLocaleString(EN ? "en-US" : "tr-TR"); }
  function denetle() {
    var bo = 0, al = 0;
    fis.forEach(function (i) { if (i.dataset.yon === "b") bo += sayiAl(i); else al += sayiAl(i); });
    $("tb").textContent = bicim(bo);
    $("ta").textContent = bicim(al);
    var f = Math.abs(bo - al), tamam = f === 0 && bo > 0, d = $("fis-damga");
    d.firstElementChild.textContent = tamam ? (EN ? "Passed" : "Kabul") : (EN ? "Returned" : "İade");
    d.classList.toggle("gecti", tamam);
    d.classList.toggle("ret", !tamam);
    $("fis-yazi").textContent = tamam ? (EN ? "Debits equal credits. The entry is saved." : "Borç alacağa eşit. Fiş kaydedilir.")
      : bo + al === 0 ? (EN ? "The entry is empty. Nothing to save." : "Fiş boş. Kaydedilecek bir şey yok.")
      : (EN ? "Off by " + bicim(f) + " TL. This entry is not saved." : "Fark " + bicim(f) + " TL. Bu fiş kaydedilmez.");
    if (oncekiFark !== null && oncekiFark !== tamam) {
      d.classList.remove("vuruldu"); void d.offsetWidth; d.classList.add("vuruldu");
    }
    oncekiFark = tamam;
  }
  if (fis.length) { fis.forEach(function (i) { i.addEventListener("input", denetle); }); denetle(); }

  /* ---------- "Konuşalım" damgaları ve staj formu aynı listeyi paylaşır */
  var dugmeler = hepsi(".mulakat"), isler = $("isler"), form = $("staj");
  if (!form || !isler) return;
  $("cift").hidden = false;
  var kutular = dugmeler.map(function (d) {
    var l = document.createElement("label"), k = document.createElement("input"), s = document.createElement("span");
    k.type = "checkbox";
    s.textContent = d.dataset.is;
    l.appendChild(k); l.appendChild(s); isler.appendChild(l);
    d.hidden = false;
    d.setAttribute("aria-label", d.firstElementChild.textContent + ": " + d.dataset.is);
    d.addEventListener("click", function () {
      k.checked = !k.checked;
      yaz();
      duyur(d.dataset.is + (k.checked ? (EN ? " added to the internship form" : " staj formuna eklendi") : (EN ? " removed from the internship form" : " staj formundan çıkarıldı")));
    });
    return k;
  });

  /* dil değişince kaybolmasın: yalnız bu sekmede, sessionStorage'da */
  try {
    var kayit = JSON.parse(sessionStorage.getItem("staj") || "null");
    if (kayit) {
      kutular.forEach(function (k, i) { k.checked = !!kayit.i[i]; });
      $("i-ad").value = kayit.a; $("i-kurum").value = kayit.k; $("i-not").value = kayit.n;
      if (form.bicim[kayit.b]) form.bicim[kayit.b].checked = true;
    }
  } catch (e) { /* boş başla */ }

  function secilenler() { return dugmeler.filter(function (d, i) { return kutular[i].checked; }).map(function (d) { return d.dataset.is; }); }
  function metin() {
    var ad = $("i-ad").value.trim(), kurum = $("i-kurum").value.trim(), ek = $("i-not").value.trim();
    var bic = form.bicim.value, is = secilenler(), s = [EN ? "Hi Buğrahan," : "Merhaba Buğrahan,", ""];
    s.push(EN ? "I looked at your portfolio and would like to talk about an internship." : "Portfolyonuzu inceledim, staj için konuşmak isterim.");
    if (is.length) s.push((EN ? "Work I want to talk about: " : "Konuşmak istediğim işler: ") + is.join(", ") + ".");
    if (bic) s.push((EN ? "Work setup: " : "Çalışma biçimi: ") + bic + ".");
    if (ek) s.push("", ek);
    if (ad || kurum) s.push("", [ad, kurum].filter(Boolean).join("\n"));
    return s.join("\n");
  }
  function yaz() {
    var m = metin(), n = 0;
    dugmeler.forEach(function (d, i) { d.setAttribute("aria-pressed", String(kutular[i].checked)); if (kutular[i].checked) n++; });
    $("metin").textContent = m;
    var kurum = $("i-kurum").value.trim();
    if (ep) $("gonder").href = "mailto:" + ep + "?subject=" + encodeURIComponent((EN ? "Internship" : "Staj") + (kurum ? ", " + kurum : "")) + "&body=" + encodeURIComponent(m.replace(/\n/g, "\r\n"));
    var u = $("uc-sayi");
    u.hidden = !n;
    u.textContent = n;
    var b = -1;
    Array.prototype.forEach.call(form.bicim, function (r, i) { if (r.checked) b = i; });
    try {
      sessionStorage.setItem("staj", JSON.stringify({ i: kutular.map(function (k) { return k.checked; }), a: $("i-ad").value, k: $("i-kurum").value, n: $("i-not").value, b: b }));
    } catch (e) { /* kapalıysa yalnız bu sayfada kalır */ }
  }
  form.addEventListener("input", yaz);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  yaz();
  kopyalat($("kopyala"), function () { return ep; });
  kopyalat($("metin-kopyala"), metin);
})();
