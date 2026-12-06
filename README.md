# bugrahanyd.github.io

**My personal portfolio website, in Turkish and English: who I am, the projects I have built, and how to contact me.**

Live: **https://bugrahanyd.github.io** (Turkish) · **https://bugrahanyd.github.io/en/** (English)

![Portfolio home page on desktop (English)](docs/site-desktop-en.webp)

<img src="docs/site-mobile-en.webp" alt="Portfolio home page on a phone" width="300">

## English

### What it is
- A one-page portfolio for software internship applications: a short intro, the projects with what I did on each, skills, how I work with AI coding agents, and contact links.
- Two languages: Turkish at the root, English under `/en/`, with a language switch in the header.
- Works on phones and desktops (responsive layout).
- Each project links to its GitHub repository only when that repository is public, so there are no broken links.

**Tech:** plain HTML, CSS and JavaScript. No framework, no build step; hosted on GitHub Pages.

### How it is updated
- Text and layout: `index.html` (Turkish) and `en/index.html` (English), styles in `assets/app.css`.
- Links in one place: `assets/config.js` (GitHub user, LinkedIn, which project repositories are public).
- After changing a CSS/JS file, bump the `?v=` version in both HTML files so browsers load the new file.
- Commit and push to `main`; GitHub Pages publishes it within a minute or two.

## Türkçe

**Kişisel portfolyo sitem (Türkçe ve İngilizce): kim olduğum, yaptığım projeler ve iletişim.**

Canlı: **https://bugrahanyd.github.io** (Türkçe) · **https://bugrahanyd.github.io/en/** (İngilizce)

![Portfolyo ana sayfası, masaüstü (Türkçe)](docs/site-desktop-tr.webp)

### Ne bu
- Yazılım stajı başvuruları için tek sayfalık portfolyo: kısa tanıtım, projeler ve her birinde ne yaptığım, yetenekler, YZ kod ajanlarıyla nasıl çalıştığım ve iletişim.
- İki dil: kökte Türkçe, `/en/` altında İngilizce; üstte dil düğmesi.
- Telefonda ve bilgisayarda düzgün görünür.
- Projelerin GitHub düğmesi yalnız depo herkese açıksa görünür; bozuk link olmaz.

**Teknoloji:** düz HTML, CSS ve JavaScript. Çatı (framework) ve derleme adımı yok; GitHub Pages'te yayında.

### Nasıl güncellenir
- Metin ve düzen: `index.html` (Türkçe) ve `en/index.html` (İngilizce), stiller `assets/app.css`.
- Linkler tek yerde: `assets/config.js` (GitHub kullanıcısı, LinkedIn, hangi proje depolarının açık olduğu).
- CSS/JS dosyası değişince iki HTML dosyasındaki `?v=` sürüm numarasını artır; tarayıcı yeni dosyayı yükler.
- `main` dalına commit + push; GitHub Pages bir iki dakikada yayına alır.
