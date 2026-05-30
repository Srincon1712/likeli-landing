"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import CursorReactiveLayer from "./CursorReactiveLayer";
import ReviewCard, { type Review } from "./ReviewCard";

const reviews: Review[] = [
  {
    quote: "Llegamos por un reel y terminamos reservando.",
    channel: "Instagram",
    state: "converted",
    metric: "+42%",
    time: "T-04m",
    tone: "red",
  },
  {
    quote: "La experiencia se veía demasiado bien para dejarla pasar.",
    channel: "TikTok",
    state: "high intent",
    metric: "91",
    time: "T-11m",
    tone: "beige",
  },
  {
    quote: "Vi el video, escribí por WhatsApp y reservé ese mismo día.",
    channel: "WhatsApp",
    state: "booked",
    metric: "1d",
    time: "T-18m",
    tone: "yellow",
  },
  {
    quote: "No estaba buscando viajar, pero el contenido me convenció.",
    channel: "Instagram",
    state: "converted",
    metric: "3.8x",
    time: "T-27m",
    tone: "cool",
  },
  {
    quote: "Sentí que ya conocía el lugar antes de llegar.",
    channel: "TikTok",
    state: "high intent",
    metric: "84",
    time: "T-39m",
    tone: "red",
  },
];

export default function InteractivePanel() {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  return (
    <div
      className="review-stage relative z-10 min-h-[520px] overflow-hidden border hairline p-4 sm:min-h-[620px] sm:p-5 lg:min-h-[660px]"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setCursor({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100,
        });
      }}
      onMouseLeave={() => setCursor({ x: 50, y: 50 })}
      style={
        {
          "--cursor-x": `${cursor.x}%`,
          "--cursor-y": `${cursor.y}%`,
        } as CSSProperties
      }
    >
      <CursorReactiveLayer />

      <div className="relative z-10 flex items-center justify-between border-b hairline pb-4">
        <div>
          <span className="mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">Review flow</span>
          <p className="mt-2 text-sm text-lk-gray-light">Señales sociales con intención real.</p>
        </div>
        <span className="status-pill mono text-[0.62rem] uppercase tracking-[0.14em] text-lk-beige">Live</span>
      </div>

      <div className="review-orbit relative z-10 mt-8 min-h-[420px] sm:min-h-[500px] lg:min-h-[520px]">
        {reviews.map((review, index) => (
          <ReviewCard key={review.quote} review={review} index={index} />
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-3 border-t hairline pt-4 mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
        <span>source / social</span>
        <span className="text-center text-lk-gray-light">intent scored</span>
        <span className="text-right">booking path</span>
      </div>
    </div>
  );
}
