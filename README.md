# How Many Logos

Enter a logo price, then see how many logos you need to design for a MacBook Pro, iPhone Duo, Leica, Eames chair or Cybertruck. Everything stays here.

A PWA built on [LEDS](https://github.com/jledkov/ledkov-design/tree/main/leds): plain HTML and CSS, no build step.

## Run

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Data

Language, theme, logo price and goals stay in this browser (`localStorage`, keys start with `how-many-logos.`). Page views are counted with Vercel Web Analytics.

## Release

Bump the version in `CHANGELOG.md` and Settings, bump `CACHE` in `sw.js`, run the LEDS PWA check, push to GitHub `main`. Vercel pulls that commit and deploys `https://how-many-logos.ledkov.design/`.

## License

MIT
