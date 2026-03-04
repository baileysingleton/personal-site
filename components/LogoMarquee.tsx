"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

const HOME_TEXT = "BAILEY SINGLETON";
const GALLERY_TEXT = "PHOTOS PICTURES MEMORIES MOMENTS";
const RUNNING_TEXT = "RUN STRONG FINISH STRONG NO LIMITS ONE MILE MORE";

export function LogoMarquee() {
  const pathname = usePathname();
  const isGallery = pathname === "/gallery";
  const isRunning = pathname === "/running";

  const baseText = isRunning
    ? RUNNING_TEXT
    : isGallery
      ? GALLERY_TEXT
      : HOME_TEXT;

  const duration = isRunning ? "28s" : isGallery ? "30s" : "24s";
  const groupGap = isRunning ? "1.25rem" : isGallery ? "1rem" : "2.25rem";
  const trackStyle = {
    "--duration": duration,
    "--group-gap": groupGap
  } as CSSProperties;

  const variant = isRunning ? "running" : isGallery ? "gallery" : "home";
  const repetitions = Array.from({ length: 4 });

  return (
    <Link
      href="/"
      aria-label="Bailey Singleton"
      className="logo-draggable"
      data-variant={variant}
    >
      <div className="logo-marquee-track" style={trackStyle}>
        {repetitions.map((_, groupIndex) => (
          <div key={`first-${groupIndex}`} className="marquee-3d">
            {baseText.split("").map((char, index) => (
              <span key={`f-${groupIndex}-${index}`}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        ))}
        {repetitions.map((_, groupIndex) => (
          <div key={`second-${groupIndex}`} className="marquee-3d">
            {baseText.split("").map((char, index) => (
              <span key={`s-${groupIndex}-${index}`}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Link>
  );
}
