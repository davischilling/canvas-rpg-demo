import { randomInt } from "node:crypto";

export function randomLetters(length = 6) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return Array.from({ length }, () => alphabet[randomInt(alphabet.length)]).join("");
}
