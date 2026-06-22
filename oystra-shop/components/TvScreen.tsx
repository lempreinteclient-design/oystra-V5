"use client";

import { useEffect, useRef, useState } from "react";

// TV vintage DÉTOURÉE, suspendue par deux chaînes à une bande rouge.
// La vidéo de surf est calée dans l'écran cathodique. Elle s'allume (effet
// cathodique) et démarre quand elle entre dans le champ, se met en pause hors
// champ. Vidéo muette, en boucle, légère (~0,9 Mo), chargée à la demande.

const CHAIN: React.CSSProperties = {
  background: "url(/chain-tile.svg) repeat-y center top",
  backgroundSize: "18px 22px",
};

export default function TvScreen({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = videoRef.current;
          if (e.isIntersecting) {
            setOn(true);
            v?.play().catch(() => {});
          } else {
            v?.pause();
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {/* la bande rouge à laquelle la TV est accrochée */}
      <div className="h-[6px] w-full bg-[var(--color-blood)]" />

      {/* les deux chaînes */}
      <div className="relative h-14 lg:h-16">
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-[11%] w-[18px] -translate-x-1/2"
          style={CHAIN}
        />
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-[89%] w-[18px] -translate-x-1/2"
          style={CHAIN}
        />
      </div>

      {/* le poste (détouré) + la vidéo dans l'écran */}
      <div className="relative" style={{ aspectRatio: "378 / 240" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/tv-cutout.png"
          alt="Télévision vintage"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain select-none pointer-events-none"
        />

        <div
          className="absolute overflow-hidden bg-black"
          style={{
            left: "7.5%",
            top: "14.2%",
            width: "63.9%",
            height: "78.8%",
            borderRadius: "6% / 7%",
          }}
        >
          <video
            ref={videoRef}
            src="/surf-tv.mp4"
            poster="/surf-tv-poster.jpg"
            muted
            loop
            playsInline
            preload="none"
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              on ? "tv-on opacity-100" : "opacity-0"
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(255,255,255,0.16) 0%, transparent 30%, transparent 72%, rgba(15,35,20,0.28) 100%)",
            }}
          />
          <div className="crt-scanlines pointer-events-none absolute inset-0" />
          {on && <div className="tv-flash pointer-events-none absolute inset-0 bg-white" />}
        </div>
      </div>
    </div>
  );
}
