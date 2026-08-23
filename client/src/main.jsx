import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/theme.css";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { ClerkProvider } from "@clerk/react";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const savedTheme = localStorage.getItem("youtube-theme") || "system";

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const initialTheme =
  savedTheme === "system" ? (prefersDark ? "dark" : "light") : savedTheme;

document.documentElement.classList.add(initialTheme);
if (!PUBLISHABLE_KEY) {
  throw new Error(
    "Add VITE_CLERK_PUBLISHABLE_KEY to client/.env and restart Vite.",
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/login">
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </ClerkProvider>
  </StrictMode>,
);
