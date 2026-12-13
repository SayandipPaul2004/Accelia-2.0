import Link from "next/link";

export default function NotFound() {
  return (
    <>
      {/* Stops the page behind the 404 from scrolling */}
      <style>{`body { overflow: hidden !important; }`}</style>

      <section
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2147483647,
          background: "#fff",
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
            fontSize: "6rem",
            fontWeight: 700,
            color: "#2b3ed1",
            margin: 0,
          }}
        >
          404
        </h1>
        <h2 style={{ fontSize: "1.75rem", margin: "0.5rem 0" }}>
          Page not found
        </h2>
        <p style={{ color: "#555", maxWidth: "28rem", marginBottom: "2rem" }}>
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          href="/"
          style={{
            background: "#2b3ed1",
            color: "#fff",
            padding: "0.75rem 2rem",
            borderRadius: "9999px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Go home
        </Link>
      </section>
    </>
  );
}
