# Kismat's games

One page with every game from my 10 games in 10 days challenge. Made for https://games.kismatpoudel.com.np/

Plain HTML, CSS and JavaScript. No install and no build: open `index.html`, or run `npx serve`.

## Add a game

1. Save a cover to `covers/` as `my-game.webp` (1500×1000) and `my-game-small.webp` (600×400).
2. In `index.html`, replace the next `<li class="soon">` with a copy of a finished game. Change the link, the cover names, the number, the text and the two colours.

The count at the top, the big preview and the page colours all follow from that. The last game in the list is the one shown first.

## Deployment

GitHub Pages, **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`. The domain is in `CNAME` and needs a DNS record: `CNAME`, name `games`, value `kismatp.github.io`.

The font is Anek by Ek Type, under the SIL Open Font License (`fonts/OFL.txt`).
