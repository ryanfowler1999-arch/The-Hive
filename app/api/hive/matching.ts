// Proposed replacement for normalize()/matches() in app/api/hive/route.ts
// Fixes: "light bulb" vs "light bulbs" = 0, verb forms, both-direction containment.

const IRREGULAR: Record<string, string> = {
  children: "child", men: "man", women: "woman", feet: "foot",
  teeth: "tooth", geese: "goose", mice: "mouse", people: "person",
  knives: "knife", lives: "life", wives: "wife", leaves: "leaf",
  tomatoes: "tomato", potatoes: "potato", heroes: "hero",
};

function stem(word: string): string {
  if (IRREGULAR[word]) return IRREGULAR[word];
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y"; // berries->berry
  if (word.length > 4 && /(ses|xes|zes|ches|shes)$/.test(word)) return word.slice(0, -2); // glasses->glass, boxes->box
  if (word.length > 5 && word.endsWith("ing")) {
    const base = word.slice(0, -3);
    return base.endsWith("v") || base.endsWith("k") ? base + "e" : base; // showering->shower, making->make
  }
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2).replace(/i$/, "y");
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") && !word.endsWith("us"))
    return word.slice(0, -1); // bulbs->bulb, oats->oat (careful: "glass" kept by ss rule)
  return word;
}

export const normalize = (value: string) =>
  value.normalize("NFKD")
    .replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim().replace(/^(a|an|the) /, "")
    .split(" ").filter(Boolean).map(stem).join(" ");

// Edit distance <=1 for words 5+ chars (typos: "cheeze" -> "cheese")
function nearMiss(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || a.length < 5) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

export function matches(group: string, guess: string, partial: boolean) {
  const value = normalize(guess);
  if (!value) return false;
  return group.split("|").some(alias => {
    const candidate = normalize(alias);
    if (!partial) return candidate === value || nearMiss(candidate, value);
    // partial: whole-word containment either direction, uniqueness enforced by caller
    if (value.length < 3) return false;
    if (` ${candidate} `.includes(` ${value} `) || ` ${value} `.includes(` ${candidate} `)) return true;
    // Compound words: "oatmeal" should reach the "oats" cluster, "carpet" should not reach "car".
    const [short, long] = candidate.length < value.length ? [candidate, value] : [value, candidate];
    return short.length >= 3 && long.startsWith(short) &&
      ["meal", "cake", "bread", "berry", "ball", "room"].includes(long.slice(short.length));
  });
}

/**
 * Which answer cluster a guess lands in, or -1 for no match. `groups` are
 * "label|alias|alias" strings in ranked order. An exact/near-miss match
 * wins; otherwise a partial match counts only when it is unique, so an
 * ambiguous guess never silently picks a cluster.
 */
export function matchedIndex(groups: string[], guess: string): number {
  const exact = groups.findIndex(group => matches(group, guess, false));
  if (exact >= 0) return exact;
  const partial = groups.flatMap((group, i) => matches(group, guess, true) ? [i] : []);
  return partial.length === 1 ? partial[0] : -1;
}

// Test cases (from Dec 28 playthrough + edges):
// normalize("light bulbs") === normalize("light bulb")  -> "light bulb"
// normalize("oatmeal") vs "oats" -> partial containment fails ("oat" in "oatmeal" not whole word)
//   => keep oatmeal as its own alias under oats cluster in data curation, or add prefix rule.
// normalize("showering") === "shower"; normalize("berries") === "berry"
// normalize("glass") === "glass" (not "glas"); normalize("cheese") nearMiss "cheeze"
