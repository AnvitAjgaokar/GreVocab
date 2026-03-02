// Greg Mat GRE Vocabulary — central registry
// Data lives in individual day files; this file assembles and re-exports them.

import day1 from "./day1.js";
import day2 from "./day2.js";
import day3 from "./day3.js";
import day4 from "./day4.js";
import day5 from "./day5.js";
import day6 from "./day6.js";
import day7 from "./day7.js";
import day8 from "./day8.js";
import day9 from "./day9.js";
import day10 from "./day10.js";
import day11 from "./day11.js";
import day12 from "./day12.js";
import day13 from "./day13.js";
import day14 from "./day14.js";
import day15 from "./day15.js";
import day16 from "./day16.js";
import day17 from "./day17.js";
import day18 from "./day18.js";
import day19 from "./day19.js";
import day20 from "./day20.js";
import day21 from "./day21.js";
import day22 from "./day22.js";
import day23 from "./day23.js";
import day24 from "./day24.js";
import day25 from "./day25.js";
import day26 from "./day26.js";
import day27 from "./day27.js";
import day28 from "./day28.js";
import day29 from "./day29.js";
import day30 from "./day30.js";
import day31 from "./day31.js";
import day32 from "./day32.js";
import day33 from "./day33.js";
import day34 from "./day34.js";
import day35 from "./day35.js";
import day36 from "./day36.js";
import day37 from "./day37.js";

export const GREG_MAT_GROUPS = [day1, day2, day3, day4, day5, day6, day7, day8, day9, day10, day11, day12, day13, day14, day15, day16, day17, day18, day19, day20, day21, day22, day23, day24, day25, day26, day27, day28, day29, day30, day31, day32, day33, day34, day35, day36, day37];

export const TOTAL_DAYS = GREG_MAT_GROUPS.length;
export const TOTAL_WORDS = GREG_MAT_GROUPS.reduce(
  (sum, g) => sum + g.parts.reduce((s, p) => s + p.words.length, 0),
  0
);

// Compatibility shim so ReviewMode still works with the new word structure
export const DAILY_SETS = GREG_MAT_GROUPS.map((group) => ({
  day: group.day,
  words: group.parts.flatMap((p) =>
    p.words.map((w) => ({
      ...w,
      type: "word",
      example: `Synonyms: ${w.synonyms.join(", ")}`,
      mnemonic: `Synonyms: ${w.synonyms.join(", ")}`,
    }))
  ),
}));
