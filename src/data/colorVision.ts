export type ColorVision = { id: string; label: string; note?: string; matrix?: string };

// Each matrix mixes the photo's red, green and blue into what the person sees.
// Source: Machado, Oliveira & Fernandes (2009). "Weak" = 60% strength, "blind" = 100%.
export const colorVisions: ColorVision[] = [
  { id: "none", label: "None" },
  {
    id: "protanomaly",
    label: "Red-weak (protanomaly)",
    note: "Reds look darker and duller, and are easier to confuse with greens.",
    matrix: "0.3855 0.769 -0.1545 0 0 0.1005 0.8298 0.0697 0 0 -0.0074 -0.0222 1.0296 0 0 0 0 0 1 0",
  },
  {
    id: "protanopia",
    label: "Red-blind (protanopia)",
    note: "Reds look dark, and reds and greens turn into similar yellow-browns.",
    matrix: "0.1523 1.0526 -0.2049 0 0 0.1145 0.7863 0.0992 0 0 -0.0039 -0.0481 1.052 0 0 0 0 0 1 0",
  },
  {
    id: "deuteranomaly",
    label: "Green-weak (deuteranomaly)",
    note: "Reds and greens look duller and closer to each other.",
    matrix: "0.4989 0.6747 -0.1736 0 0 0.2052 0.7549 0.0399 0 0 -0.0111 0.031 0.9802 0 0 0 0 0 1 0",
  },
  {
    id: "deuteranopia",
    label: "Green-blind (deuteranopia)",
    note: "Reds and greens turn into similar yellow-browns. Blues stay blue.",
    matrix: "0.3673 0.8606 -0.228 0 0 0.2801 0.6725 0.0474 0 0 -0.0118 0.0429 0.9689 0 0 0 0 0 1 0",
  },
  {
    id: "tritanomaly",
    label: "Blue-weak (tritanomaly)",
    note: "Blues look greener, and are easier to confuse with greens.",
    matrix: "1.105 -0.0466 -0.0584 0 0 -0.0321 0.9716 0.0605 0 0 0.0013 0.3179 0.6807 0 0 0 0 0 1 0",
  },
  {
    id: "tritanopia",
    label: "Blue-blind (tritanopia)",
    note: "Blues and greens both look teal, and yellows look pinkish.",
    matrix: "1.2555 -0.0767 -0.1788 0 0 -0.0784 0.9308 0.1476 0 0 0.0047 0.6914 0.3039 0 0 0 0 0 1 0",
  },
  {
    id: "achromatopsia",
    label: "No color (achromatopsia)",
    note: "Only light and dark are left. In real life, vision is usually blurry and sensitive to light too.",
    // Brightness only, the same for red, green and blue
    matrix: "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0",
  },
];