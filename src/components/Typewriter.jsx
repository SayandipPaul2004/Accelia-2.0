"use client";
import { useEffect, useState } from "react";

export default function Typewriter({
  phrases = ["TRUSTED PARTNERSHIP", "THERAPEUTIC EXPERTISE"],
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1800,
}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setText(phrases[0]);
      return;
    }
    const full = phrases[index];
    let t;

    if (!deleting && text === full) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, 300);
    } else {
      t = setTimeout(
        () => setText(full.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, reduced, phrases, typeSpeed, deleteSpeed, pause]);

  // Inline, so it continues the sentence before it
  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
    </>
  );
}
