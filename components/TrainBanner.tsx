"use client";

import { useState } from "react";

/** A train that never ends: the strip slides by exactly one carriage, then starts again. */
export function TrainBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="train" data-paused={paused} aria-label="A green train passing through the snow">
      <div className="train-strip" />
      <div className="train-snow" />
      <div className="train-snow" />
      <button
        type="button"
        className="icon-button absolute bottom-3 left-3 rounded-full bg-white/80 backdrop-blur-sm"
        aria-label={paused ? "Play the train animation" : "Pause the train animation"}
        onClick={() => setPaused(!paused)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M8 5v14l11-7z" : "M8 5h2.5v14H8zM13.5 5H16v14h-2.5z"} />
        </svg>
      </button>
    </section>
  );
}
