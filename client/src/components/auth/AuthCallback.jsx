
import { useAuth } from "@clerk/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppAuth } from "./AppAuthProvider";

function destinationFor(user) {
  if (!user.profileComplete) return "/profile";
  return user.role === "admin" ? "/admin" : "/home";
}

function AuthCallback() {
  const { isLoaded, isSignedIn } = useAuth();
  const { refreshUser } = useAppAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      navigate("/login", { replace: true });
      return;
    }

    refreshUser()
      .then((user) => navigate(destinationFor(user), { replace: true }))
      .catch((err) => {
        setError(err.response?.data?.message || "Could not finish signing you in.");
      });
  }, [isLoaded, isSignedIn, navigate, refreshUser]);

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, backgroundColor: "var(--bg-main)", color: "var(--text-main)" }}>
      {error ? (
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#ef4444" }}>{error}</p>
          <button type="button" onClick={() => window.location.reload()} style={{ padding: "10px 20px", border: 0, borderRadius: 8, backgroundColor: "var(--primary)", color: "#fff", cursor: "pointer", fontWeight: 700 }}>
            Try again
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", justifyItems: "center", gap: 16 }}>
          <span style={{ width: 40, height: 40, border: "4px solid var(--border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin .8s linear infinite" }} />
          <p style={{ color: "var(--text-muted)", margin: 0 }}>Preparing your account...</p>
        </div>
      )}
    </main>
  );
}

export default AuthCallback;
