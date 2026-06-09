import React from "react";
import { FlipFlapCounter } from "./FlipFlapCounter.jsx";
import "./FlipFlapCounter.css";

export function StatisticCard({
  title,
  value,
  subtitle,
  source,
  minDigits = 0,
  suffix = "",
  prefix = "",
  separator = " ",
  theme = "dark"
}) {
  return (
    <article className={`ffc-stat-card ffc-stat-card--${theme}`}>
      <FlipFlapCounter
        label={title}
        value={value}
        minDigits={minDigits}
        suffix={suffix}
        prefix={prefix}
        separator={separator}
        theme={theme}
      />

      {subtitle ? <p className="ffc-stat-card__subtitle">{subtitle}</p> : null}
      {source ? <p className="ffc-stat-card__source">Source : {source}</p> : null}
    </article>
  );
}
