import React from "react";
import { createCounterState } from "../core/createCounterState.js";
import { FlipDigit } from "./FlipDigit.jsx";
import "./FlipFlapCounter.css";

export function FlipFlapCounter({
  value,
  label,
  minDigits = 0,
  separator = " ",
  prefix = "",
  suffix = "",
  decimals = 0,
  animate = true,
  size = "md",
  theme = "dark",
  className = "",
  ariaLabel
}) {
  const state = createCounterState(value, {
    minDigits,
    separator,
    prefix,
    suffix,
    decimals
  });

  const rootClassName = [
    "ffc-wrapper",
    `ffc-wrapper--${size}`,
    `ffc-wrapper--${theme}`,
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClassName}>
      {label ? <div className="ffc-label">{label}</div> : null}

      <div className="ffc-counter" role="text" aria-label={ariaLabel || state.text}>
        {state.parts.map((part) => {
          if (part.type === "digit") {
            return <FlipDigit key={`${part.index}-${part.char}-${value}`} char={part.char} animate={animate} />;
          }

          return (
            <span key={`${part.index}-${part.char}`} className="ffc-symbol" aria-hidden="true">
              {part.char === " " ? "\u00A0" : part.char}
            </span>
          );
        })}
      </div>
    </div>
  );
}
