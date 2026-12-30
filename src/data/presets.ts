import type { Eye } from "../App";

export type Preset = {
  id: string;
  label: string;
  summary: string
  eye?: Partial<Eye>; // only the values this preset changes
  minAge?: number;
  distanceM?: number;
  matches: (eye: Eye, age: number, distanceM: number) => boolean; // does this eye already have the condition, at any strength?
  hint?: string;
  hintMinAge?: number; // show hint only from this age
};

export const presets: Preset[] = [
  {
    id: "none",
    label: "No prescription",
    summary: "Far and near things look sharp",
    eye: { diopters: 0, cylinder: 0, axis: 90 },
    matches: (eye) => eye.diopters === 0 && eye.cylinder === 0,
    hintMinAge: 40,
    hint: "From around age 40 to 45, close things often start to blur (presbyopia), even with perfect distance vision."
  },
  {
    id: "nearsighted",
    label: "Nearsighted",
    summary: "Far things look blurry",
    eye: { diopters: -2.5 },
    matches: (eye) => eye.diopters < 0,
  },
  {
    id: "farsighted",
    label: "Farsighted",
    summary: "Close things are hardest to see",
    eye: { diopters: 3 },
    matches: (eye) => eye.diopters > 0,
    hint: "Young eyes can often focus through farsightedness. Raise the age or look at something closer to see the blur.",
  },
  {
    id: "astigmatism",
    label: "Astigmatism",
    summary: "Blurry in one direction",
    eye: { cylinder: -2.5, axis: 180 },
    matches: (eye) => eye.cylinder !== 0,
  },
  {
    id: "presbyopia",
    label: "Age-related (presbyopia)",
    summary: "Close things look blurry with age (50 +)",
    minAge: 50,
    distanceM: 0.4,
    matches: (_eye, age, distanceM) => age >= 50 && distanceM <= 0.4,
  },
];