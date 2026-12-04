"use client";

import Image from "next/image";
import { useState } from "react";

export function CenterVideo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-[color:var(--color-surface)]">
      {isPlaying ? (
        <iframe
          ref={(player) => player?.focus()}
          className="absolute inset-0 h-full w-full"
          src="https://www.youtube-nocookie.com/embed/HMrdFVQ-7ps?start=12&autoplay=1"
          title="Descubre Aprende desde dentro"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="relative grid h-full place-items-center p-4">
          <Image
            src="/images/center/recorrido-aprende.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
            className="object-cover"
          />
          <button
            type="button"
            className="relative inline-flex min-h-12 items-center gap-2 rounded-full bg-[color:var(--color-brand-purple-strong)] px-6 py-3 font-semibold text-white shadow-lg hover:bg-[color:var(--color-brand-pink-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            onClick={() => setIsPlaying(true)}
            aria-describedby="center-video-provider"
          >
            <span aria-hidden="true">▶</span>
            Reproducir vídeo
          </button>
          <p id="center-video-provider" className="sr-only">
            El reproductor de YouTube se carga al pulsar.
          </p>
        </div>
      )}
    </div>
  );
}
