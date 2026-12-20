"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE = [0.19, 1, 0.22, 1] as const;

const CORNERS = ["-left-[4.5px] -top-[4.5px]", "-right-[4.5px] -top-[4.5px]", "-bottom-[4.5px] -left-[4.5px]", "-bottom-[4.5px] -right-[4.5px]"];

type WatchProductPhotoProps = {
  imageSrc: string;
  imageAlt?: string;
  ticks?: boolean;
  delay?: number;
  className?: string;
};

export default function WatchProductPhoto({ imageSrc, imageAlt = "", ticks = true, delay = 0, className }: WatchProductPhotoProps) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn("group relative cursor-pointer pointer-events-auto", className)}
    >
      {/* Background gold glow on hover */}
      <motion.div
        animate={{
          scale: hovered ? 1.25 : 1,
          opacity: hovered ? 0.6 : 0,
        }}
        transition={{ duration: 0.6, ease: EASE }}
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-amber-400/40 blur-2xl"
      />

      {/* Exploded gold layer 1 (Top-Left expansion) */}
      <motion.div
        animate={{
          x: hovered ? -28 : 0,
          y: hovered ? -28 : 0,
          rotate: hovered ? -6 : 0,
          scale: hovered ? 1.08 : 1,
          opacity: hovered ? 0.8 : 0,
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-300/40 via-yellow-500/20 to-transparent backdrop-blur-xs shadow-xl shadow-amber-500/20"
      />

      {/* Exploded gold layer 2 (Bottom-Right expansion) */}
      <motion.div
        animate={{
          x: hovered ? 28 : 0,
          y: hovered ? 28 : 0,
          rotate: hovered ? 6 : 0,
          scale: hovered ? 1.08 : 1,
          opacity: hovered ? 0.8 : 0,
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border-2 border-amber-300/70 bg-gradient-to-tl from-amber-400/40 via-yellow-400/20 to-transparent backdrop-blur-xs shadow-xl shadow-amber-500/20"
      />

      {/* Exploded gold accent frames (Top-Right & Bottom-Left) */}
      <motion.div
        animate={{
          x: hovered ? 22 : 0,
          y: hovered ? -22 : 0,
          scale: hovered ? 1.05 : 1,
          opacity: hovered ? 0.65 : 0,
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-yellow-300/60 bg-amber-200/20"
      />

      <motion.div
        animate={{
          x: hovered ? -22 : 0,
          y: hovered ? 22 : 0,
          scale: hovered ? 1.05 : 1,
          opacity: hovered ? 0.65 : 0,
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-yellow-300/60 bg-amber-200/20"
      />

      <motion.div
        variants={{
          hidden: { clipPath: "inset(50% 0% 50% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.6, ease: EASE, delay } },
        }}
        animate={{
          scale: hovered ? 1.06 : 1,
          y: hovered ? -4 : 0,
        }}
        transition={{ duration: 0.6, ease: EASE }}
        className="absolute inset-0 overflow-hidden rounded-xl shadow-lg shadow-amber-900/10"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.18 },
            shown: { scale: 1, transition: { duration: 2.2, ease: EASE, delay } },
          }}
          className="size-full"
        >
          <ImageScrollParallax
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            strength={0.08}
            className="aspect-auto size-full rounded-none [&_img]:object-cover [&_img]:saturate-100 [&_img]:contrast-105"
          />
        </motion.div>
      </motion.div>
      {ticks &&
        CORNERS.map((corner) => (
          <motion.svg
            key={corner}
            aria-hidden="true"
            width="9"
            height="9"
            viewBox="0 0 8 8"
            fill="none"
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 1, ease: EASE, delay: delay + 0.6 } } }}
            className={cn("pointer-events-none absolute text-amber-700/60 transition-transform duration-500 group-hover:scale-125 [display:var(--photo-ticks,inline)]", corner)}
          >
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </motion.svg>
        ))}
    </motion.div>
  );
}
