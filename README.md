# Gregg Studio

[![Open Daplis](open-daplis.svg)](https://evitto.github.io/Daplis/)

Practice Gregg Shorthand (Anniversary, 1929) by hand. One static `index.html`, no build step, no backend. Progress stays in your browser.

## Run locally
`python3 -m http.server` then open http://localhost:8000

## Deploy
Settings → Pages → Source: **Deploy from a branch**, then `main` and `/ (root)`. Every push to `main` publishes.

## Scope
Unit 1 strokes (K G R L N M T D), the A and E circles, their one-stroke brief forms, and 30 words from the Unit 1 word list, and 24 short phrases. Outlines are independent approximations from the manual's text description, not yet checked against its plates. Source: https://greggshorthand.github.io/anunit01.html

Not yet built: joins between two consonants, phrases, sentences, later units, offline caching.

## Apps

`index.html` is the welcome page. Gregg Studio is in `gregg/`. Learn Arabic (the 28 standalone letters) is in `arabic/`.

Learn Japanese (hiragana and katakana) is in `japanese/`. Its stroke data is from [KanjiVG](https://kanjivg.tagaini.net) by Ulrich Apel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
