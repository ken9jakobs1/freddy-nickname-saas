"use client";

import { useEffect, useState } from "react";

const firstParts = [
  "Freddy",
  "Fredi",
  "Noorie",
  "Fredo",
  "Frodo",
  "Nori",
  "Frebby",
  "Noodle",
];

const secondParts = [
  "Moonbeam",
  "Snugglebug",
  "Starpuff",
  "Honeydrop",
  "Gigglefox",
  "Cloudberry",
  "Cuddlesprout",
  "Sparklebean",
];

const AUTO_GENERATE_INTERVAL_MS = 2 * 60 * 1000;

function buildNickname(): string {
  const first = firstParts[Math.floor(Math.random() * firstParts.length)];
  const second = secondParts[Math.floor(Math.random() * secondParts.length)];
  return `${first} ${second}`;
}

export default function Home() {
  const [nickname, setNickname] = useState<string>(() => buildNickname());

  const hasNickname = nickname.length > 0;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      // Only rotate when a nickname is currently shown.
      setNickname((currentNickname) =>
        currentNickname.length > 0 ? buildNickname() : currentNickname
      );
    }, AUTO_GENERATE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main className="page-shell">
      <section className="hero-card" aria-labelledby="hero-title">
        <p className="eyebrow">Frederik Noor Nickname Studio</p>
        <h1 id="hero-title">Generate a cute nickname in one click</h1>
        <p className="hero-copy">
          Tap the button to create a playful nickname for Frederik Noor.
        </p>

        <div className="button-row" role="group" aria-label="Nickname actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => setNickname(buildNickname())}
          >
            Generate nickname
          </button>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setNickname("")}
            disabled={!hasNickname}
          >
            Reset nickname
          </button>
        </div>

        <div className="result-panel" aria-live="polite">
          {hasNickname ? (
            <p>
              New nickname: <strong>{nickname}</strong>
            </p>
          ) : (
            <p>No nickname yet. Click the generate button to begin.</p>
          )}
        </div>
      </section>
    </main>
  );
}
