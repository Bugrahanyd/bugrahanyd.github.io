# bugrahanyd.github.io

**My personal portfolio website, in Turkish and English: who I am, the projects I have built, and how to contact me.**

Live: **https://bugrahanyd.github.io** (Turkish) · **https://bugrahanyd.github.io/en/** (English)

![Portfolio home page on desktop (English)](docs/site-desktop-en.webp)

<img src="docs/site-mobile-en.webp" alt="Portfolio home page on a phone" width="300">

## English

### What it is
- A one-page portfolio for software internship applications, laid out as a carbon-copy acceptance form. AI agents write my code; my job is to say what to build, test it, and send it back or pass it. So each project is a coloured copy with a request, a delivery, an acceptance test and a stamp.
- Things to try: fix the journal entry that is off by 1 lira (Defterdar), stamp the projects you want to talk about, and watch the internship form write its own carbon copy as an email. Nothing is sent by the page.
- Light theme is the paper side, dark theme is the carbon side.
- Two languages: Turkish at the root, English under `/en/`, with a language switch in the header.
- Works from 320 px phones to wide desktops, with a keyboard, and with "reduce motion" on.
- Each project links to its GitHub repository only when that repository is public, so there are no broken links.

**Tech:** plain HTML, CSS and JavaScript. No framework, no build step, no external requests; the font is served from the repository. Hosted on GitHub Pages.

### How it is updated
- Text and layout: `index.html` (Turkish) and `en/index.html` (English), styles in `assets/app.css`, behaviour in `assets/app.js`.
- Repository links: `assets/config.js` (GitHub user, email, which project repositories are public).
- After changing a CSS/JS file, bump the `?v=` version in both HTML files so browsers load the new file.
- Commit and push to `main`; GitHub Pages publishes it within a minute or two.

## Türkçe

**Kişisel portfolyo sitem (Türkçe ve İngilizce): kim olduğum, yaptığım projeler ve iletişim.**

Canlı: **https://bugrahanyd.github.io** (Türkçe) · **https://bugrahanyd.github.io/en/** (İngilizce)

![Portfolyo ana sayfası, masaüstü (Türkçe)](docs/site-desktop-tr.webp)

### Ne bu
- Yazılım stajı başvuruları için tek sayfalık portfolyo; karbonlu bir teslim tutanağı biçiminde. Kodu YZ ajanları yazıyor; benim işim ne yapılacağını söylemek, denemek, geri göndermek ya da geçirmek. Bu yüzden her proje istek, teslim, kabul şartı ve damgası olan renkli bir nüsha.
- Deneyin: 1 lira farkı olan fişi düzeltin (Defterdar), konuşmak istediğiniz işlere damga basın, staj formunun karbon kopyasının e-postaya dönüşmesini izleyin. Sayfa hiçbir şey göndermez.
- Açık tema kâğıdın, koyu tema karbonun yüzü.
- İki dil: kökte Türkçe, `/en/` altında İngilizce; üstte dil düğmesi.
- 320 px telefondan geniş ekrana kadar, klavyeyle ve "hareketi azalt" açıkken çalışır.
- Projelerin GitHub düğmesi yalnız depo herkese açıksa görünür; bozuk link olmaz.

**Teknoloji:** düz HTML, CSS ve JavaScript. Çatı (framework), derleme adımı ve dış istek yok; yazı tipi deponun içinden gelir. GitHub Pages'te yayında.

### Nasıl güncellenir
- Metin ve düzen: `index.html` (Türkçe) ve `en/index.html` (İngilizce), stiller `assets/app.css`, davranış `assets/app.js`.
- Depo linkleri: `assets/config.js` (GitHub kullanıcısı, e-posta, hangi proje depolarının açık olduğu).
- CSS/JS dosyası değişince iki HTML dosyasındaki `?v=` sürüm numarasını artır; tarayıcı yeni dosyayı yükler.
- `main` dalına commit + push; GitHub Pages bir iki dakikada yayına alır.
