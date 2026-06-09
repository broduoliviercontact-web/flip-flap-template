import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { StatisticCard, FlipFlapCounter } from "../../../src/react/index.js";
import "../../../src/react/FlipFlapCounter.css";
import "./demo.css";

function App() {
  const [value, setValue] = useState(132300);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((current) => current + Math.floor(Math.random() * 9));
    }, 1400);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="demo-page">
      <section className="demo-hero">
        <p className="demo-kicker">METABLETON UI MODULE</p>
        <h1>Flip-Flap Counter</h1>
        <FlipFlapCounter value={value} minDigits={6} suffix="/an" size="xl" theme="terminal" />
      </section>

      <section className="demo-grid">
        <StatisticCard
          title="Viols en France"
          value={132300}
          suffix="/an"
          minDigits={6}
          subtitle="Carte statistique exemple"
          source="À renseigner"
        />

        <StatisticCard
          title="Faim dans le monde"
          value={9000000}
          suffix="/an"
          minDigits={7}
          subtitle="Carte statistique exemple"
          source="À renseigner"
          theme="terminal"
        />
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
