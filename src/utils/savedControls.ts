import type { Eye, EyeChoice, Prescription } from "../App";

export type Controls = { prescription: Prescription, eye: EyeChoice, 
  distanceM: number, colorVision: string};

const controlsKey = "vision-controls";

const isEye = (e?: Eye) =>
  [e?.diopters, e?.cylinder, e?.axis].every((n) => typeof n === "number");

export function saveControls(controls: Controls) {
  try {
    sessionStorage.setItem(controlsKey, JSON.stringify(controls));
  } catch {
    // Storage is full or blocked: the app still works, it just won't remember
  }
}

export function loadControls(): Controls | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(controlsKey) ?? "null");
    const p = saved?.prescription;
    if (!isEye(p?.right) || !isEye(p?.left) || typeof p.age !== "number") return null;
    return {
      prescription: p,
      eye: saved.eye ?? "both",
      distanceM: saved.distanceM ?? Infinity, // JSON turns Infinity into null
      colorVision: saved.colorVision ?? "none",
    };
  } catch {
    return null;
  }
}