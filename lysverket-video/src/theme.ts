import { loadFont as loadSerif } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadSans } from "@remotion/google-fonts/Inter";

export const serif = loadSerif("normal", {
  weights: ["300", "600"],
  subsets: ["latin"],
}).fontFamily;

export const sans = loadSans("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
}).fontFamily;

export const COLORS = {
  night: "#07090f",
  light: "#ffd79a",
  warm: "#ffb35c",
  paper: "#f6efe4",
  muted: "#a9a39a",
};
