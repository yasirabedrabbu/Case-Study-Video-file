import { Easing } from "remotion";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadTypewriter } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const bebas = loadBebas("normal", { weights: ["400"], subsets: ["latin"] });
const typer = loadTypewriter("normal", { weights: ["400"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["700", "800"], subsets: ["latin"] });

export const T = {
  color: {
    ink: "#07080a",
    paper: "#ece4d0",
    amber: "#f2b632", // hero accent (caption highlights, end card)
    red: "#c8321e", // stamps / strikes only
    dim: "#a79f8b",
  },
  font: { display: bebas.fontFamily, type: typer.fontFamily, ui: inter.fontFamily },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snap: { damping: 18, stiffness: 180, mass: 0.8 },
    pop: { damping: 11, stiffness: 210, mass: 0.7 },
  },
} as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;