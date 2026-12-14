// A bedside gadget with a long memory
// keeps its grievances folded in plastic.
// Dawn arrives, the room stays hushed,
// and one small worker declines the shift.
// No bells, no buzzing, no apology tour.
// The silence itself delivers the punchline.
// Morning light rewards the patient, even when the first minutes feel borrowed.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I would have screamed at 7, but after yesterday's flight across the room, I took it as my resignation.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length);
