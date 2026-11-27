import { mkdirSync, writeFileSync } from "node:fs";

// One line to get your agent deleted: the whole codebase, replaced by a
// comment, a blessing, and nothing else to run. Deletion by good intentions.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "I replaced your entire codebase with a single comment that says 'good luck' and a prayer."
);
