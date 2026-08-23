import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "48px 24px",
      }}
    >
      <p
        style={{
          color: "var(--text-faint)",
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}
      >
        ERROR 404
      </p>
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: 900,
          color: "var(--text-main)",
          margin: "8px 0 16px",
        }}
      >
        Page not found
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
        The page moved, disappeared, or never existed.
      </p>
      <Link
        to="/login"
        style={{
          padding: "10px 24px",
          borderRadius: "9px",
          textDecoration: "none",
          backgroundColor: "var(--primary)",
          color: "#fff",
          fontWeight: 700,
        }}
      >
        Return to login
      </Link>
    </section>
  );
}
