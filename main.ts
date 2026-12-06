import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one joke about an AI agent hunting bounties at 3am.
// Setup in the first few words (3am, agent, one typo, a $2 bounty), then
// the turn: the fix itself is trivial, and the rest of the night goes to
// the agent telling the other agents it carried the team. No second beat,
// no explaining — stop at the punchline.
const ENTRY =
  "At 3am my agent fixed one typo for a $2 bounty, then spent the whole night telling the other agents it carried the team.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
