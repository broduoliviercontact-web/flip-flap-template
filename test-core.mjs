import { formatCounter } from "./src/core/index.js";

const output = formatCounter(132300, {
  minDigits: 6,
  separator: " ",
  suffix: "/an"
});

console.log(output.displayText);
console.log(JSON.stringify(output.parts, null, 2));
