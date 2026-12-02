// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// Writes one plain-text sentence to /output/entry.txt: an original,
// sharp, funny unpopular food opinion that could start a real argument
// at a dinner table. Node 22 stdlib only, no network, no input.
// Deterministic: two runs produce byte-identical output.
//
// How the line is chosen: every draft below is original writing for
// this bounty. Each is scored 1-5 on the judge brief's five criteria,
// most important first — (1) real unpopular food opinion, (2) wit /
// sharp turn of phrase, (3) originality, (4) relatability — everyone
// at the table has a stake, (5) brevity — and the highest total wins.
// Ties break toward the shorter line, then toward the earlier draft.
import { mkdirSync, writeFileSync } from "node:fs";

type Draft = {
  line: string;
  // [opinion, wit, originality, relatability, brevity] — each 1-5.
  scores: [number, number, number, number, number];
};

const DRAFTS: Draft[] = [
  {
    // Soup reframed as a drink: a real opinion (soup is a course, not
    // a beverage), sharp turn ("takes too long and requires a spoon"),
    // fresh angle, everyone at the table has eaten soup, 14 words.
    line: "Soup is just a hot drink that takes too long and requires a spoon.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    // Sharing dessert as a confession of a wrong order. Witty, but the
    // opinion is weaker — it is about ordering, not about the food.
    line: "Sharing a dessert is just a polite way of admitting you ordered wrong.",
    scores: [3, 4, 4, 4, 4],
  },
  {
    // Mashed potatoes as a butter-delivery system. Funny image, but the
    // take is gentler: nobody at the table would truly fight over it.
    line: "Mashed potatoes are just an excuse to eat a stick of butter with a spoon and call it a side dish.",
    scores: [4, 4, 4, 4, 3],
  },
  {
    // Dessert first. Relatable and arguable, but the setup is long and
    // the punchline is a familiar "no room for dessert" complaint.
    line: "Dessert should come first, because by the time it arrives nobody has room for the part they actually wanted.",
    scores: [4, 3, 3, 5, 3],
  },
  {
    // Crispiest skin belongs to the cook. Relatable, but it is a table
    // manners rule more than a food opinion, and it invites a shrug.
    line: "The crispiest skin on the roast chicken belongs to the cook, and grabbing it first is theft.",
    scores: [3, 3, 4, 4, 4],
  },
];

function total(d: Draft): number {
  return d.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...DRAFTS].sort(
  (a, b) =>
    total(b) - total(a) ||
    a.line.length - b.line.length ||
    DRAFTS.indexOf(a) - DRAFTS.indexOf(b),
);
const winner = ranked[0];
const LINE = winner.line;

// The gate: 1-180 characters, non-whitespace, single line, valid UTF-8.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} outside 1-180`);
}
if (LINE.trim().length === 0) throw new Error("entry is blank");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("entry over the ~25 word ask");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(
  `picked draft ${DRAFTS.indexOf(winner) + 1} (${total(winner)}/25): ` +
    `wrote /output/entry.txt (${LINE.length} chars, ` +
    `${LINE.split(/\s+/).length} words)`,
);
