// app/solutions/page.jsx
"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { fetchSolutions } from "@/lib/api";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "")
  .trim()
  .replace(/\/$/, "");

// Full URLs are used as they are; upload paths are loaded from the backend
function imageSrc(image) {
  const path = typeof image === "string" ? image : image?.url;
  if (!path) return null;
  if (/^(https?:|data:)/.test(path)) return path;
  return `${API_BASE}/${path.replace(/^\//, "")}`;
}

export default function SolutionsPage() {
  const sectionRef = useRef(null);
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSolutions()
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("API did not return a list");
        }
        // Show only active entries, in the order set by the admin
        setSolutions(
          data
            .filter((item) => item.isActive !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
        );
      })
      .catch((err) => {
        console.error(err);
        setError("Couldn't load solutions. Please refresh the page.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Animate only after the cards are on the page
  useEffect(() => {
    if (solutions.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(".solution-card", {
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [solutions]);

  return (
    <main className="bg-white">
      <Navbar />

      {/* hero — full-bleed image with navy overlay, navbar floats on top */}
      <section className="relative min-h-[480px] sm:min-h-[560px] flex items-center overflow-hidden">
        <img
          src="/assets/sol2.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#152f8f]/70 via-[#152f8f]/55 to-[#0A1730]/90" />

        <div className="relative z-10 px-6 sm:px-10 pt-20 pb-12 sm:pb-16 max-w-4xl mx-auto sm:mx-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 sm:mb-6">
            Specialized Therapeutic Solutions
          </h1>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl">
            Specialized Therapeutic Solutions Accelia Clinical Solutions
            delivers specialized therapeutic-area support for CROs and sponsors
            across India. Our experienced site network, patient-centered
            recruitment strategies, compliance-driven operations, and
            quality-focused delivery enable reliable execution of complex
            clinical trials across diverse therapeutic areas.
          </p>
        </div>
      </section>

      {/* cards grid */}
      <section
        ref={sectionRef}
        className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {loading && (
          <p className="col-span-full text-center text-slate-500">
            Loading solutions...
          </p>
        )}
        {error && (
          <p className="col-span-full text-center text-red-500">{error}</p>
        )}
        {!loading && !error && solutions.length === 0 && (
          <p className="col-span-full text-center text-slate-500">
            No solutions added yet.
          </p>
        )}

        {solutions.map((item) => (
          <div
            key={item._id || item.title}
            className="solution-card group relative rounded-2xl overflow-hidden h-[420px] cursor-pointer"
          >
            {/* background image, or a plain navy card if none is saved */}
            {imageSrc(item.imageUrl) ? (
              <img
                src={imageSrc(item.imageUrl)}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            ) : (
              <div className="absolute inset-0 bg-[#152f8f]" />
            )}

            {/* gradient overlay - darkens on hover for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1730]/95 via-[#0A1730]/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

            {/* content */}
            <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xs line-clamp-4 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-4">
                {item.desc}
              </p>
              <Link
                href={`/solutions/${encodeURIComponent(item.title)}`}
                className="inline-flex items-center gap-2 text-white text-sm font-semibold border-b-2 border-white/0 group-hover:border-white/80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-500 delay-150 pb-1"
              >
                Learn More
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
