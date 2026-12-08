# Third-party notices

## Anime.js v4.5.0

- File: `assets/vendor/anime-parca.min.js`
- Source: https://github.com/juliangarnier/anime (npm package `animejs@4.5.0`)
- What it is: a subset build that contains only the parts this site uses (`animate`, `stagger`, `set`, `spring`). Loaded only when the visitor has not turned on "reduce motion".
- How it was built (so it can be rebuilt):

  ```js
  // entry.js
  export { animate } from 'animejs/animation';
  export { stagger, set } from 'animejs/utils';
  export { spring } from 'animejs/easings';
  ```

  `npx esbuild entry.js --bundle --format=esm --minify --target=es2019 --outfile=assets/vendor/anime-parca.min.js`

The spring easing inside Anime.js is adapted by its author from WebKit's spring demo (https://webkit.org/demos/spring/spring.js, (c) 2016 Apple Inc.), as noted in the Anime.js source.

```
The MIT License

Copyright (c) 2025 Julian Garnier

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Design inspiration (no code copied)

The cursor-following card light and the word-by-word sentence reveal in `assets/hareket.js` were inspired by interaction ideas on Componentry (https://componentry.dev, https://github.com/harshjdhv/componentry, MIT License). They were written from scratch in plain JavaScript and CSS; no Componentry code is included.
