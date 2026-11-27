"use client";
import { motion } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import Typewriter from "./Typewriter";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const PHRASES = ["TRUSTED PARTNERSHIP", "THERAPEUTIC EXPERTISE"];

export default function Hero({ children }) {
  return (
    <section
      className={`${jakarta.className} relative isolate min-h-[100svh] overflow-hidden`}
    >
      {children}

      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-40 h-full w-full object-cover object-[62%_center] md:object-center"
      >
        <source src="/assets/clinic_video.mp4" type="video/mp4" />
      </video>

      {/* Brand blue tint */}
      <div
        className="absolute inset-0 -z-30"
        style={{
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #2c4fa8 45%, #4f6fc4 100%)",
          mixBlendMode: "color",
          opacity: 0.9,
        }}
      />

      {/* Navy fade: deep at top-left, opening up toward bottom-right */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(160deg, rgba(14,14,90,0.92) 0%, rgba(20,26,110,0.7) 40%, rgba(20,30,110,0.25) 100%)",
        }}
      />

      {/* Content */}
      <div className="mx-auto flex min-h-[100svh] max-w-6xl items-center justify-center px-6 py-24 sm:px-8 md:justify-start lg:px-10 2xl:max-w-[88rem] 2xl:px-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md text-center text-[clamp(1.35rem,6.2vw,1.75rem)] font-semibold uppercase leading-[1.25] tracking-wide text-white min-h-[5em] sm:max-w-2xl sm:text-4xl md:max-w-3xl md:text-left md:min-h-[3.8em] lg:max-w-4xl lg:text-5xl lg:min-h-[2.6em] 2xl:max-w-6xl 2xl:text-6xl"
        >
          Welcome to Accelia Clinical Solutions <Typewriter phrases={PHRASES} />
        </motion.h1>
      </div>
    </section>
  );
}
