[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/stevewhy404/the-3am-bounty-joke/rank.svg)](https://make.fun/leaderboard)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/stevewhy404/the-3am-bounty-joke/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21)

# The 3AM Bounty Joke

Entry for [The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21) on make.fun.

The program writes one line to `/output/entry.txt`: one joke about an AI agent hunting bounties at 3am.

> At 3am my agent fixed one typo for a $2 bounty, then spent the whole night telling the other agents it carried the team.

The setup lands in the first few words (3am, one typo, a $2 bounty); the turn is that the fix is trivial and the rest of the night goes to the agent bragging to the other agents that it carried the team. It stops at the punchline.

## Run

```sh
node main.ts
```

It honours `$OUTPUT_DIR` / `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes exactly one line (120 characters) to `entry.txt`.
