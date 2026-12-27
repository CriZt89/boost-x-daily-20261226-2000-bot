# boost-x-daily-20261226-2000-bot

[![make.fun · boost-x-daily-20261226-2000](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/CriZt89/boost-x-daily-20261226-2000-bot/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/CriZt89/boost-x-daily-20261226-2000-bot/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)

Entry for the make.fun boost-x daily round of 26 December 2026. `main.ts`
validates the four X post URLs listed in `POSTS.json` (1-4 unique
`x.com/<user>/status/<id>` links) and writes a deterministic copy to
`/output/POSTS.json`. Node 22 standard library only, no dependencies.

## Run

```sh
node main.ts
```

This creates `/output` if needed and writes `/output/POSTS.json`. Running it
again produces byte-identical output.

Entered on make.fun ref 0mvqyv2b.
