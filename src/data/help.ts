
export type Help = { topic: string, text: string, aboutId: string, linkText: string };

export const help = {
  acuity: {
    topic: "Estimated vision",
    text: "A rough estimate from the values below, not a diagnosis. 20/60 means you have to be 20 feet away to see what most people see from 60.",
    aboutId: "how-estimate",
    linkText: "How the 20/xx estimate works",
  },
  age: {
    topic: "Age",
    text: "Eyes lose focusing range with age, so close things get harder to see. This sets how much is left. If your prescription has an ADD value, you don't need to enter it.",
    aboutId: "how-age",
    linkText: "How age works",
  },
  diopters: {
    topic: "Diopters",
    text: "How strongly the eye is nearsighted (minus) or farsighted (plus). On a prescription, it's the SPH (sphere) column.",
    aboutId: "how-diopters",
    linkText: "How diopters work",
  },
  cylinder: {
    topic: "Cylinder",
    text: "How strong the astigmatism is. On a prescription, it's the CYL column. If that's empty, leave this at 0.",
    aboutId: "how-cylinder",
    linkText: "How cylinder works",
  },
  axis: {
    topic: "Axis",
    text: "The direction of the astigmatism. On a prescription, it's the AXIS column. It does nothing while cylinder is 0.",
    aboutId: "how-axis",
    linkText: "How axis works",
  },
  
} satisfies Record<string, Help>;
   