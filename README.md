# Daplis

[![Open Daplis](open-daplis.svg)](https://evitto.github.io/Daplis/)

Practise writing by hand, in three apps that share one welcome page. Static files, no build step, no backend. Progress stays in your browser.

## Apps

### Gregg Studio (`gregg/`)
Gregg Shorthand, Anniversary edition (1929): the Unit 1 strokes (K G R L N M T D), the A and E circles, 30 words and 24 short phrases.

The outlines are approximations and are not fully verified against the manual's plates. Some phrases were built by the same joining pattern without a plate to check. Source: https://greggshorthand.github.io/anunit01.html

### Learn Arabic (`arabic/`)
The 28 letters in their standalone form. The shapes are simplified hand-drawn outlines, so check them with someone who writes Arabic. Joined forms, vowel marks and words are not built yet.

### Learn Japanese (`japanese/`)
46 hiragana and 46 katakana, with stroke order. Kanji and the dotted sounds (such as が and ぱ) are not built yet.

Stroke data: [KanjiVG](https://kanjivg.tagaini.net) by Ulrich Apel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Install
Daplis is a PWA and works offline after the first visit. Open it online, then:

- Android (Chrome): menu → Install app or Add to Home screen
- iPhone or iPad (Safari): Share → Add to Home Screen
- Computer (Chrome or Edge): the install icon in the address bar

Spoken audio depends on the voices on your device.

## Run locally
`python3 -m http.server` then open http://localhost:8000

## Deploy
Settings → Pages → Source: **Deploy from a branch**, then `main` and `/ (root)`. Every push to `main` publishes.
