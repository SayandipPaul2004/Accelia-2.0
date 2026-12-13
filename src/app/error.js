"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "4rem 1rem",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          fontWeight: 700,
          color: "#2b3ed1",
          margin: 0,
        }}
      >
        Oops!
      </h1>
      <h2 style={{ fontSize: "1.75rem", margin: "0.5rem 0" }}>
        Something went wrong
      </h2>
      <p style={{ color: "#555", maxWidth: "28rem", marginBottom: "2rem" }}>
        An unexpected error occurred. Please try again, or head back to the home
        page.
      </p>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => reset()}
          style={{
            background: "#2b3ed1",
            color: "#fff",
            padding: "0.75rem 2rem",
            borderRadius: "9999px",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "1rem",
          }}
        >
          Try again
        </button>
        <Link
          href="/"
          style={{
            border: "2px solid #2b3ed1",
            color: "#2b3ed1",
            padding: "0.7rem 2rem",
            borderRadius: "9999px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Go home
        </Link>
      </div>
    </section>
  );
}
