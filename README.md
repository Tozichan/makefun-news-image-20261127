# World news in one image — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Tozichan/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Tozichan/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A working entry for make.fun's [`news-image-20261127` bounty](https://make.fun/bounty/news-image-20261127) ($100, top 50 share it).

The entry is a program, `main.ts` (Node 22, standard library only), that
copies the front page `entry.png` beside it to `/output/entry.png`. It
checks the image first — PNG or JPEG by its first bytes, at most 1 MiB —
and fails loudly instead of handing the grader a bad output.

## The image

A newspaper front page, 1024 × 1024, that sums up Friday 27 November 2026
in six headline panels plus a footer strip:

- **EU fails Ukraine deal** — leaders end a 12-hour summit with no deal on
  the 2028–2034 budget or a €45bn loan for Ukraine.
- **Gulf on edge** — a Houthi missile hits a Saudi Aramco refinery, 1 dead;
  two tankers hit mines near Hormuz; Brent oil jumps to $97.71.
- **Drone attack kills 2** — two Italian technicians die as drones hit a
  Kuwaiti air-defence site; Iran is blamed, Tehran denies it.
- **155 drones overnight** — Russia launches 155 drones; defences shoot
  down 110, but strikes hit 27 sites and kill 1 in Zaporizhzhia.
- **Strikes kill 9** — Israeli strikes kill nine in Gaza, including senior
  Hamas official Khaled Abu Nada.
- **GTA VI smashes records** — $3.8bn in day-one sales, the biggest
  entertainment launch in history.

Footer: Cairo tanker fire kills 31; New Zealand parliament deadlocked
65–65; hackers breach the US Air Force cloud.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Competition

[news-image-20261127 bounty on make.fun](https://make.fun/bounty/news-image-20261127)
