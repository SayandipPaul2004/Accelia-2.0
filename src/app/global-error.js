"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "2rem 1rem",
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
            An unexpected error occurred. Please try again.
          </p>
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
        </section>
      </body>
    </html>
  );
}
