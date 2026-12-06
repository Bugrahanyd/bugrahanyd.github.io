/*
 * Portfolyo ayarları: linkler tek yerde.
 *
 * - repolar: her projenin GitHub deposu. `acik: true` yapılan deponun
 *   "GitHub" düğmesi sayfada görünür; `false` iken hiç görünmez (bozuk link olmaz).
 *   Adres https://github.com/<sahip>/<ad> biçiminde kurulur; sahip boşsa `github` kullanılır.
 * - linkedin / bionluk: boşken iletişim bölümünde "eklenecek" yazar, tıklanmaz.
 * - foto: img/foto.jpg eklenince true yap; false iken baş harfler görünür.
 */
window.PORTFOLYO = {
  github: "Bugrahanyd",
  linkedin: "https://tr.linkedin.com/in/bu%C4%9Frahan-ya%C4%9F%C4%B1z-demirci",
  bionluk: "https://bionluk.com/bugrahanyd",
  foto: true,            // img/foto.jpg eklenince true
  eposta: ["bugrahanyd", "outlook.com"], // botlar toplamasın diye parçalı; sayfada JS birleştirir

  repolar: {
    "nightweft":        { ad: "nightweft",            acik: false },
    "citegrid":         { ad: "citegrid-ai-visibility", acik: true },
    "nightweft-mobil":  { ad: "nightweft-mobile",     acik: false },
    "hrndoc":           { ad: "hrn-doc-plus",         acik: true },
    "studyo":           { ad: "nightweft-studio",     acik: false },
    "tft-kayit":        { ad: "tft-match-recorder",   acik: true },
    "pixel":            { ad: "pixel-game",           acik: false },
    "spark":            { ad: "spark-news-agent",     acik: false },
    "shiroa":           { ad: "shiroa",               acik: false },
    "hizli-not":        { ad: "quick-note",           acik: true },
    "aktar":            { ad: "aktar",                acik: false },
    "mix":              { ad: "dj-mix-analyzer",      acik: true },
    "oyun-modu":        { ad: "oyun-modu",            acik: false },
    "dil":              { ad: "dil",                  acik: false },
    "hydrabon-studyo":  { ad: "hydrabon-studio",      acik: false },
    "playbook":         { ad: "playbook",             acik: false },
    "portfolyo":        { ad: "bugrahanyd.github.io", acik: true }
  }
};
