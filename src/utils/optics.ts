import type { Eye, EyeChoice, Prescription } from "../App";

export function canRefocus( age: number ) {
    return Math.max(0, 18.5 - 0.3 * age);
}

export function defocus( diopters: number, distanceM: number, age: number) {
    const needed = diopters + 1 / distanceM; // Infinity is 0 for far scenes
    if ( needed < 0 ) return -needed; // nearsighted: focus falls short and can't relax further
    const max = canRefocus(age);
    if ( needed > max ) return needed - max; // farsighted or older: asks for more than the eye has
    return 0; // the eye can focus it: sharp
}

// Blur (diopters) along the axis and across it, for sphere + cylinder
export function meridianBlur(sphere: number, cylinder: number, distanceM: number, age: number) {
    const vergence = 1 / distanceM; // 0 for far scenes
    const alongAxis = sphere + vergence;
    const acrossAxis = sphere + cylinder + vergence;

    // The eye refocuses by one amount for both directions: halfway between them, within what it can do
    const focus = Math.min(canRefocus(age), Math.max(0, (alongAxis + acrossAxis) / 2));

    return {
        alongAxis: Math.abs(alongAxis - focus),
        acrossAxis: Math.abs(acrossAxis - focus)
    };
}

export type SeenBlur = { alongAxis: number; acrossAxis: number; axis: number };

// The blur the person sees, for one eye or for both eyes open
export function seenBlur(prescription: Prescription, eye: EyeChoice, distanceM: number): SeenBlur {
  const blurOf = (e: Eye) => ({
    ...meridianBlur(e.diopters, e.cylinder, distanceM, prescription.age),
    axis: e.axis,
  });
  const right = blurOf(prescription.right);
  const left = blurOf(prescription.left);

  if (eye === "right") return right;
  if (eye === "left") return left;

  // Both eyes open: the brain mostly uses the sharper eye
  const total = (b: SeenBlur) => b.alongAxis + b.acrossAxis;
  return total(right) <= total(left) ? right : left;
}