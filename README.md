# World News of 5 December 2026 — in One Image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![make.fun · news-image-20261205 · rank](https://make.fun/badge/news-image-20261205/Khamami13/news-5dec-image/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![make.fun · news-image-20261205 · reward](https://make.fun/badge/news-image-20261205/Khamami13/news-5dec-image/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

## The image

`entry.png` is a one-page newspaper front page, "THE WORLD TODAY", dated
Saturday, 5 December 2026, drawn programmatically so every headline and
figure stays crisp and legible. It leads with the U.S. military's first
execution in over six decades — Nidal Hasan by firing squad at Fort Hood —
and the Russian strikes that killed at least 12 across Ukraine, then covers
the end of the Reko Diq mine siege in Pakistan, the fatal blast at Russia's
Sarov nuclear weapons centre, China's Tianwen-2 sampling the asteroid
Kamo'oalewa, and generic lenacapavir reaching Zambia at about $40 per person
per year. A second row adds Trump's naming of Mike Waltz as press secretary
and Nvidia missing its SEC filing deadline amid a falling market, and an
"ALSO TODAY" strip carries eight more stories from Gambia's polls to
Ralph Siegel's death at 81. Every story on the page was first reported on
5 December 2026.

## How it works

`main.ts` (Node 22, standard library only) reads `entry.png` from the
repository and copies its bytes to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output/entry.png`), creating the output directory if needed.
The image itself was drawn with Python and Pillow by a script kept outside
this repository, so the program is a deterministic byte-for-byte copy:
running it twice produces identical output.

## License

MIT — see `LICENSE`.
