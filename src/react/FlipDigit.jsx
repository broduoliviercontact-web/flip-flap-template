import React from "react";

export function FlipDigit({ char, animate = true }) {
  return (
    <span className="ffc-digit" aria-hidden="true">
      <span className={animate ? "ffc-card ffc-card--animate" : "ffc-card"}>
        <span className="ffc-card__top">{char}</span>
        <span className="ffc-card__bottom">{char}</span>
        <span className="ffc-card__value">{char}</span>
      </span>
    </span>
  );
}
