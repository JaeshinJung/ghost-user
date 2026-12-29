import type { Persona } from "../types.js";
import alexData from "./alex.json" with { type: "json" };
import minsuData from "./minsu.json" with { type: "json" };
import priyaData from "./priya.json" with { type: "json" };
import sunjaData from "./sunja.json" with { type: "json" };

// JSON imports widen literal fields to number and string.
function validate(data: Omit<Persona, "tech_skill" | "device"> & {
  tech_skill: number;
  device: string;
}): Persona {
  const { tech_skill, device, patience_steps } = data;
  if (tech_skill !== 1 && tech_skill !== 2 && tech_skill !== 3 &&
      tech_skill !== 4 && tech_skill !== 5) {
    throw new Error(`${data.id}: tech_skill must be an integer from 1 to 5`);
  }
  if (device !== "mobile" && device !== "desktop") {
    throw new Error(`${data.id}: unsupported device`);
  }
  if (!Number.isInteger(patience_steps) || patience_steps < 1 || patience_steps >= 25) {
    throw new Error(`${data.id}: patience_steps must be an integer from 1 to 24`);
  }
  return { ...data, tech_skill, device };
}

export const alex = validate(alexData);
export const minsu = validate(minsuData);
export const priya = validate(priyaData);
export const sunja = validate(sunjaData);
