import { formatCounter } from "./formatCounter.js";

export function createCounterState(value, options = {}) {
  const formatted = formatCounter(value, options);

  return {
    value: formatted.value,
    text: formatted.displayText,
    numberText: formatted.numberText,
    chars: formatted.chars,
    parts: formatted.parts,
    meta: formatted
  };
}
