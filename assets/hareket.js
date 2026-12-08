/* Portfolyo: hareketler (Anime.js v4 alt kümesi, assets/vendor/anime-parca.min.js).
 *
 * - Açılış: başlık, foto, özet, düğmeler ve sayılar sırayla (stagger) belirir; sayılar sayarak artar.
 * - Kaydırma: bölümler ve kartlar görünüme girince yumuşakça belirir (IntersectionObserver).
 * - Fare ile üstüne gelince kartlar yay (spring) hissiyle hafifçe kalkar, ışık imleci izler.
 *
 * Hareket azaltma açıksa hiçbir şey yapılmaz ve Anime.js dosyası hiç indirilmez.
 * İçerik değişmez: animasyonlar bitince satır içi stiller temizlenir, metinler aynen kalır.
 */
var kok = document.documentElement;
var azalt = !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Baştaki küçük betik "anim" sınıfını koyar; yoksa (hareket azaltma ya da geç kalındı) dokunma.
if (!azalt && kok.classList.contains("anim")) {
  import("./vendor/anime-parca.min.js?v=4.5.0").then(baslat, function () {
    kok.classList.remove("anim"); // dosya inmezse içerik gizli kalmasın
  });
}

function hepsi(sec, kap) { return Array.prototype.slice.call((kap || document).querySelectorAll(sec)); }

function baslat(A) {
  var animate = A.animate, stagger = A.stagger, set = A.set, spring = A.spring;
  // Bitince satır içi opacity/transform silinir: CSS'teki hover efektleri aynen çalışır.
  var bitince = function (a) {
    a.targets.forEach(function (el) {
      if (!el.style) return;
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
      if (el.getAttribute("style") === "") el.removeAttribute("style");
    });
  };

  /* ------------------------------------------------------------ açılış */
  var istem = hepsi(".giris .istem > *");
  var adlar = hepsi(".giris .ad > span");
  var foto = hepsi(".giris .foto");
  var ozet = hepsi(".giris .ozet");
  var dugmeler = hepsi(".giris .dugmeler > *");
  var sayilar = hepsi(".giris .sayi");

  // Başlangıç değerleri satır içine yazılır, sonra CSS'teki gizleme kalkar (kırpışma olmaz).
  set(istem, { opacity: 0, x: -14 });
  set(adlar, { opacity: 0, y: 46 });
  set(foto, { opacity: 0, scale: 0.86 });
  set(ozet, { opacity: 0, y: 18 });
  set(dugmeler, { opacity: 0, y: 14 });
  set(sayilar, { opacity: 0, y: 20 });
  kok.classList.add("anim-hazir");

  animate(istem, { opacity: 1, x: 0, duration: 600, delay: stagger(90), ease: "out(3)", onComplete: bitince });
  animate(adlar, { opacity: 1, y: 0, duration: 1000, delay: stagger(110, { start: 120 }), ease: "outExpo", onComplete: bitince });
  animate(foto, { opacity: 1, scale: 1, duration: 900, delay: 360, ease: spring({ bounce: 0.35, duration: 700 }), onComplete: bitince });
  animate(ozet, { opacity: 1, y: 0, duration: 800, delay: 430, ease: "outExpo", onComplete: bitince });
  animate(dugmeler, { opacity: 1, y: 0, duration: 700, delay: stagger(70, { start: 520 }), ease: "outExpo", onComplete: bitince });
  animate(sayilar, { opacity: 1, y: 0, duration: 800, delay: stagger(80, { start: 620 }), ease: "outExpo", onComplete: bitince });
  hepsi(".giris .sayi dd").forEach(function (dd, i) { say(dd, 700 + i * 80); });

  /* ------------------------------------------------------------ sayarak artma */
  function say(el, gecikme) {
    var dugum = el.firstChild;
    if (!dugum || dugum.nodeType !== 3) return;
    var m = /^(\D*)(\d+)(?:([.,])(\d+))?(\D*)$/.exec(dugum.nodeValue);
    if (!m) return;
    var ondalik = m[4] ? m[4].length : 0;
    var hedef = parseFloat(m[2] + (ondalik ? "." + m[4] : ""));
    if (!ondalik && hedef < 3) return; // 1, 2 gibi küçük tam sayılar sayılmaz
    var asil = dugum.nodeValue;
    var yaz = function (v) {
      var s = ondalik ? v.toFixed(ondalik) : String(Math.round(v));
      dugum.nodeValue = m[1] + (ondalik ? s.replace(".", m[3]) : s) + m[5];
    };
    var o = { v: 0 };
    yaz(0);
    el.classList.add("sayiyor");
    animate(o, {
      v: hedef,
      duration: 1400,
      delay: gecikme,
      ease: "outExpo",
      onUpdate: function () { yaz(o.v); },
      onComplete: function () { dugum.nodeValue = asil; el.classList.remove("sayiyor"); },
    });
  }

  /* ------------------------------------------------------------ kaydırınca belirme */
  // [kap, çocuklar (yoksa kabın kendisi), aralık ms, ek ayar]
  var gruplar = [
    [".bolum-bas", "> *", 80],
    [".proje", null, 0],
    [".alt-bas", null, 0],
    [".liste", "> li", 45],
    [".medya", "> *", 80],
    [".yetenek", "> .y-grup", 80],
    [".bolum .not", null, 0],
    [".uc", "> div", 90],
    [".akis", "> li", 70, { x: -16, y: 0 }],
    [".kanitlar", "> .kanit", 90],
    [".roller", "> .rol", 70],
    [".zaman", "> li", 45, { x: -12, y: 0 }],
    [".eposta-satir", null, 0],
    [".baglantilar", "> .bag", 60],
  ];

  var ekranda = function (el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  };
  var bekleyen = new Map();

  gruplar.forEach(function (g) {
    hepsi(g[0]).forEach(function (kap) {
      if (ekranda(kap)) return; // zaten görünüyorsa (ör. #iletisim linkiyle açıldıysa) dokunma
      var hedefler = g[1] ? hepsi(":scope " + g[1], kap) : [kap];
      if (!hedefler.length) return;
      var ek = g[3] || { x: 0, y: 26 };
      set(hedefler, { opacity: 0, x: ek.x, y: ek.y });
      bekleyen.set(kap, function () {
        animate(hedefler, {
          opacity: 1, x: 0, y: 0,
          duration: 750,
          delay: stagger(g[2]),
          ease: "outExpo",
          onComplete: bitince,
        });
        if (kap.classList.contains("kanitlar")) hepsi(".k-sayi", kap).forEach(function (el, i) { say(el, 150 + i * 90); });
      });
    });
  });

  // Manifesto cümlesi: kelime kelime. Ekran okuyucu düz metni okur, canlanan kopya gizli;
  // animasyon bitince cümle eski hâline (tek kopya, düz HTML) döner.
  var man = document.querySelector(".yz-man");
  if (man && !ekranda(man)) {
    var asilDugumler = Array.prototype.map.call(man.childNodes, function (d) { return d.cloneNode(true); });
    var duz = document.createElement("span");
    duz.className = "gizli-metin";
    duz.textContent = man.textContent;
    var kopya = document.createElement("span");
    kopya.setAttribute("aria-hidden", "true");
    while (man.firstChild) kopya.appendChild(man.firstChild);
    kelimele(kopya);
    man.appendChild(duz);
    man.appendChild(kopya);
    var kelimeler = hepsi(".kelime", kopya);
    set(kelimeler, { opacity: 0, y: "0.45em" });
    bekleyen.set(man, function () {
      animate(kelimeler, {
        opacity: 1, y: 0, duration: 700, delay: stagger(45), ease: "out(4)",
        onComplete: function () {
          man.textContent = "";
          asilDugumler.forEach(function (d) { man.appendChild(d); });
        },
      });
    });
  }

  function kelimele(el) {
    Array.prototype.slice.call(el.childNodes).forEach(function (d) {
      if (d.nodeType === 1) { kelimele(d); return; }
      if (d.nodeType !== 3) return;
      var parca = document.createDocumentFragment();
      d.nodeValue.split(/(\s+)/).forEach(function (s) {
        if (!s) return;
        if (/^\s+$/.test(s)) { parca.appendChild(document.createTextNode(s)); return; }
        var k = document.createElement("span");
        k.className = "kelime";
        k.textContent = s;
        parca.appendChild(k);
      });
      el.replaceChild(parca, d);
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (!g.isIntersecting) return;
        io.unobserve(g.target);
        var f = bekleyen.get(g.target);
        bekleyen.delete(g.target);
        if (f) f();
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    bekleyen.forEach(function (_, kap) { io.observe(kap); });
  } else {
    bekleyen.forEach(function (f) { f(); });
  }

  /* ------------------------------------------------------------ kart üstüne gelme: yay + ışık */
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var yay = spring({ bounce: 0.45, duration: 420 });
  var sakin = spring({ bounce: 0.2, duration: 500 });
  hepsi(".proje, .kanit").forEach(function (kart) {
    kart.classList.add("isikli");
    kart.addEventListener("pointerenter", function () {
      animate(kart, { x: -3, y: -3, ease: yay });
    });
    kart.addEventListener("pointerleave", function () {
      animate(kart, { x: 0, y: 0, ease: sakin, onComplete: bitince });
    });
    kart.addEventListener("pointermove", function (e) {
      var r = kart.getBoundingClientRect();
      kart.style.setProperty("--mx", (e.clientX - r.left) + "px");
      kart.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
}
