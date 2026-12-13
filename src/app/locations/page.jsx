"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import LocationsHero from "@/components/Locationshero";
//import LocationMap from "@/components/LocationMap";
import LocationCard from "@/components/LocationCard";
import { fetchLocations } from "@/lib/api";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    fetchLocations()
      .then((data) => {
        console.log("locations response:", data);

        // Accept a plain array, or an array wrapped inside an object
        const items = Array.isArray(data)
          ? data
          : Object.values(data).find(Array.isArray);

        if (!items) {
          throw new Error("No list found in the API response");
        }

        const list = items
          .filter((item) => item.isActive !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((item) => ({ ...item, id: item._id }));

        setLocations(list);
        setActiveId(list[0]?.id ?? null);
      })
      .catch((err) => {
        console.error(err);
        setError("Couldn't load locations. Please refresh the page.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Animate only after the cards are on the page
  useEffect(() => {
    if (locations.length === 0) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll("[data-card]") || [];
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, gridRef);
    return () => ctx.revert();
  }, [locations]);

  return (
    <main className="min-h-screen bg-paper">
      <Navbar />
      <LocationsHero count={locations.length} />

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* Centered heading block */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-teal-500 text-white text-xs font-semibold uppercase tracking-wider px-4 py-1.5">
            Find us
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-navy-900 mt-4">
            A team close to the ground
          </h2>
          <p className="text-ink-soft mt-3 leading-relaxed">
            Select a pin to see office details, or scroll through every location
            below.
          </p>
        </div>

        {/* Centered, evenly-gapped card grid */}
        <div ref={gridRef} className="mt-12 grid sm:grid-cols-2 gap-6 md:gap-7">
          {loading && (
            <p className="col-span-full text-center text-ink-soft">
              Loading locations...
            </p>
          )}
          {error && (
            <p className="col-span-full text-center text-red-500">{error}</p>
          )}
          {!loading && !error && locations.length === 0 && (
            <p className="col-span-full text-center text-ink-soft">
              No locations added yet.
            </p>
          )}

          {locations.map((loc) => (
            <div key={loc.id} data-card className="rounded-[1.75rem]">
              <LocationCard
                location={loc}
                active={activeId === loc.id}
                onHover={setActiveId}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl">
              Don&rsquo;t see a location near you?
            </h2>
            <p className="text-white/70 mt-2 max-w-lg">
              We work with sites nationwide, remote and in-person. Reach out and
              we&rsquo;ll route you to the right regional team.
            </p>
          </div>
          <a
            href="/contact"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 transition-colors px-7 py-3 font-semibold text-navy-950 shrink-0"
          >
            Contact us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
