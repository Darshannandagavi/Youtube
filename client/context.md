# Project Context

You are helping with an existing software project.

## Instructions

1. First understand the project architecture before answering.
2. Do not modify unrelated files.
3. Reuse the existing project structure and coding style.
4. Make only the minimum required changes.
5. Mention every file that needs to be modified.
6. If additional files are required, ask only for those files.

---

## Project Structure

```text
├── .oxlintrc.json
├── README.md
├── components.json
├── index.html
├── jsconfig.json
├── package.json
├── postcss.config.js
├── src
│   ├── App.jsx
│   ├── axiosConfig.jsx
│   ├── components
│   │   ├── ErrorBoundary.jsx
│   │   ├── HeroSection.jsx
│   │   ├── auth
│   │   │   ├── AppAuthProvider.jsx
│   │   │   ├── AuthCallback.jsx
│   │   │   └── YouTubeLogo.jsx
│   │   ├── guestlayout
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Register.jsx
│   │   ├── ui
│   │   │   ├── avatar.jsx
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── dropdown-menu.jsx
│   │   │   ├── input.jsx
│   │   │   ├── label.jsx
│   │   │   ├── scroll-area.jsx
│   │   │   ├── separator.jsx
│   │   │   └── tooltip.jsx
│   │   └── userlayout
│   │       ├── Home.jsx
│   │       ├── Profile.jsx
│   │       └── Watch.jsx
│   ├── index.css
│   ├── lib
│   │   └── utils.js
│   ├── main.jsx
│   └── styles
│       └── theme.css
├── tailwind.config.js
└── vite.config.js
```

===============================================================================
FILE: .oxlintrc.json
===============================================================================

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

===============================================================================
FILE: components.json
===============================================================================

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": false,
  "tsx": false,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default",
  "menuAccent": "subtle",
  "registries": {}
}
```

===============================================================================
FILE: index.html
===============================================================================

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="testproject — a premium digital experience generated with MernCraft."
    />
    <meta name="theme-color" content="#ea580c" />
    <title>testproject</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

===============================================================================
FILE: jsconfig.json
===============================================================================

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

===============================================================================
FILE: package.json
===============================================================================

```json
{
  "name": "client",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "@base-ui/react": "^1.7.0",
    "@clerk/react": "^6.14.4",
    "@fontsource-variable/geist": "^5.3.0",
    "axios": "^1.19.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^1.32.0",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-router-dom": "^7.18.2",
    "shadcn": "^4.18.0",
    "tailwind-merge": "^3.6.0",
    "tw-animate-css": "^1.4.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.3",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.4",
    "autoprefixer": "^10.5.4",
    "oxlint": "^1.75.0",
    "postcss": "^8.5.26",
    "tailwindcss": "^4.3.3",
    "vite": "^8.2.0"
  }
}
```

===============================================================================
FILE: postcss.config.js
===============================================================================

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

===============================================================================
FILE: README.md
===============================================================================

```md
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
```

===============================================================================
FILE: src/App.jsx
===============================================================================

```jsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppAuthProvider from "./components/auth/AppAuthProvider";
import Home from "./components/userlayout/Home";

const Login = lazy(() => import("./components/guestlayout/Login"));
const Register = lazy(() => import("./components/guestlayout/Register"));
const NotFound = lazy(() => import("./components/guestlayout/NotFound"));
const AuthCallback = lazy(() => import("./components/auth/AuthCallback"));
const Profile = lazy(() => import("./components/userlayout/Profile"));
const Watch = lazy(() => import("./components/userlayout/Watch"));

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        background: "var(--bg-main)",
      }}
    >
      <span
        style={{
          width: 28,
          height: 28,
          border: "2px solid var(--border)",
          borderTopColor: "var(--primary)",
          borderRadius: "50%",
          animation: "spin .7s linear infinite",
        }}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppAuthProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login/*" element={<Login />} />
            <Route path="/register/*" element={<Register />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/home" element={<Home />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AppAuthProvider>
    </BrowserRouter>
  );
}

export default App;
```

===============================================================================
FILE: src/axiosConfig.jsx
===============================================================================

```jsx

import axios from "axios";

let getClerkToken = null;

export const setClerkTokenGetter = (getter) => {
  getClerkToken = typeof getter === "function" ? getter : null;
};

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

API.interceptors.request.use(async (request) => {
  if (getClerkToken) {
    const token = await getClerkToken();
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
  }
  return request;
});

export default API;
```

===============================================================================
FILE: src/components/auth/AppAuthProvider.jsx
===============================================================================

```jsx

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth, useClerk } from "@clerk/react";
import API, { setClerkTokenGetter } from "../../axiosConfig";

const AppAuthContext = createContext(null);

function AppAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isLoaded: clerkLoaded, isSignedIn, getToken } = useAuth();
  const { signOut } = useClerk();
  const [clerkBridgeReady, setClerkBridgeReady] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await API.get("/auth/me");
      setUser(data);
      return data;
    } catch (error) {
      if (error.response?.status === 401) setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!clerkLoaded) return;
    setClerkTokenGetter(getToken);
    setClerkBridgeReady(true);

    refreshUser().catch(() => {});

    return () => setClerkTokenGetter(null);
  }, [clerkLoaded, getToken, isSignedIn, refreshUser]);

  const loginTraditional = useCallback(async (credentials) => {
    const { data } = await API.post("/auth/login", credentials);
    setUser(data.user);
    return data.user;
  }, []);

  const registerTraditional = useCallback(async (payload) => {
    const { data } = await API.post("/auth/register", payload);
    return data;
  }, []);

  const verifyRegistrationOtp = useCallback(async (payload) => {
    const { data } = await API.post("/auth/register/verify-otp", payload);
    setUser(data.user);
    return data.user;
  }, []);

  const resendRegistrationOtp = useCallback(async (email) => {
    const { data } = await API.post("/auth/register/resend-otp", { email });
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await API.post("/auth/logout");
    } catch {
      // Continue with local/provider logout even if the server is unavailable.
    }

    if (isSignedIn) {
      await signOut({ redirectUrl: "/" });
    }

    setUser(null);
  }, [isSignedIn, signOut]);

  const value = useMemo(
    () => ({
      user,
      loading: loading || !clerkLoaded || !clerkBridgeReady,
      isAuthenticated: Boolean(user),
      authProvider: "clerk",
      refreshUser,
      loginTraditional,
      registerTraditional,
      verifyRegistrationOtp,
      resendRegistrationOtp,
      logout,
    }),
    [user, loading, clerkLoaded, clerkBridgeReady, refreshUser, loginTraditional, registerTraditional, verifyRegistrationOtp, resendRegistrationOtp, logout],
  );

  if (!clerkLoaded || !clerkBridgeReady) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", backgroundColor: "var(--bg-main)" }}>
        <span style={{ width: 40, height: 40, border: "4px solid var(--border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin .8s linear infinite" }} />
      </div>
    );
  }

  return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}

export function useAppAuth() {
  const context = useContext(AppAuthContext);
  if (!context) {
    throw new Error("useAppAuth must be used inside AppAuthProvider.");
  }
  return context;
}

export default AppAuthProvider;
```

===============================================================================
FILE: src/components/auth/AuthCallback.jsx
===============================================================================

```jsx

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
```

===============================================================================
FILE: src/components/auth/YouTubeLogo.jsx
===============================================================================

```jsx
import { Link } from "react-router-dom";

function YouTubeLogo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5"
      aria-label="YouTube"
    >
      <span className="flex h-7 w-10 items-center justify-center rounded-lg bg-red-600">
        <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
      </span>

      <span className="text-2xl font-bold tracking-tight">YouTube</span>
    </Link>
  );
}

export default YouTubeLogo;
```

===============================================================================
FILE: src/components/ErrorBoundary.jsx
===============================================================================

```jsx

import { Component } from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error("ErrorBoundary:", error, info); }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "48px 24px", backgroundColor: "var(--bg-main)" }}>
          <div style={{ maxWidth: "480px" }}>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>⚠️</div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: "900", color: "var(--text-main)", marginBottom: "12px" }}>Something went wrong</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.8, marginBottom: "12px" }}>An unexpected error occurred and has been logged.</p>
            {this.state.error && (
              <p style={{ fontFamily: "monospace", fontSize: "12px", color: "#ef4444", backgroundColor: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", padding: "12px 16px", borderRadius: "10px", marginBottom: "24px", textAlign: "left", wordBreak: "break-all" }}>
                {this.state.error.message}
              </p>
            )}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => this.setState({ hasError: false, error: null })}
                style={{ padding: "10px 24px", borderRadius: "9px", border: "none", cursor: "pointer", backgroundColor: "var(--primary)", color: "#fff", fontWeight: "600", fontSize: "14px" }}>
                Try Again
              </button>
              <Link to="/" style={{ padding: "10px 24px", borderRadius: "9px", textDecoration: "none", border: "1px solid var(--border)", color: "var(--text-muted)", fontWeight: "600", fontSize: "14px" }}>
                Go Home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
```

===============================================================================
FILE: src/components/guestlayout/Login.jsx
===============================================================================

```jsx
import { useState } from "react";
import { SignIn } from "@clerk/react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "../ui/card";
import YouTubeLogo from "../auth/YouTubeLogo";

function Login() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">
        <Card className="w-full border-border shadow-sm">
          <CardContent className="p-8 sm:p-10">
            <div className="mb-8 flex justify-center">
              <YouTubeLogo />
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-2xl font-normal tracking-tight">Sign in</h1>

              <p className="mt-2 text-sm text-muted-foreground">
                to continue to YouTube
              </p>
            </div>

            <SignIn
              routing="path"
              path="/login"
              signUpUrl="/register"
              forceRedirectUrl="/auth/callback"
              appearance={{
                variables: {
                  colorPrimary: "#ff0000",
                  colorBackground: "transparent",
                  colorText: "hsl(var(--foreground))",
                  colorTextSecondary: "hsl(var(--muted-foreground))",
                  colorInputBackground: "transparent",
                  colorInputText: "hsl(var(--foreground))",
                  colorBorder: "hsl(var(--border))",
                  borderRadius: "0.375rem",
                },

                elements: {
                  rootBox: "w-full",
                  cardBox: "w-full",
                  card: "w-full border-0 bg-transparent p-0 shadow-none",

                  headerTitle: "hidden",
                  headerSubtitle: "hidden",

                  socialButtonsBlockButton:
                    "h-11 border border-border bg-background text-foreground shadow-none hover:bg-muted",

                  socialButtonsBlockButtonText: "font-medium text-sm",

                  dividerLine: "bg-border",

                  dividerText: "text-muted-foreground text-xs",

                  formFieldLabel: "text-sm font-medium text-foreground",

                  formFieldInput:
                    "h-11 rounded-md border-border bg-background text-foreground shadow-none focus:border-red-500 focus:ring-red-500",

                  formButtonPrimary:
                    "h-11 rounded-md bg-red-600 text-sm font-semibold text-white shadow-none hover:bg-red-700",

                  footer: "hidden",

                  identityPreview: "border-border",

                  formFieldSuccessText: "text-green-600",

                  formFieldErrorText: "text-red-600",

                  alert: "border-red-200 bg-red-50 text-red-700",
                },
              }}
            />

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowHelp((value) => !value)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Need help?
              </button>

              {showHelp && (
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Use the email address associated with your YouTube account. If
                  you continue with Google, make sure you select the correct
                  Google account.
                </p>
              )}
            </div>

            <div className="mt-7 text-center text-sm text-muted-foreground">
              Don't have a YouTube account?{" "}
              <Link
                to="/register"
                className="font-semibold text-red-600 hover:text-red-700"
              >
                Create account
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default Login;
```

===============================================================================
FILE: src/components/guestlayout/NotFound.jsx
===============================================================================

```jsx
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
```

===============================================================================
FILE: src/components/guestlayout/Register.jsx
===============================================================================

```jsx
import { SignUp } from "@clerk/react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "../ui/card";
import YouTubeLogo from "../auth/YouTubeLogo";

function Register() {
  return (
    <main className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">
        <Card className="w-full border-border shadow-sm">
          <CardContent className="p-8 sm:p-10">
            <div className="mb-8 flex justify-center">
              <YouTubeLogo />
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-2xl font-normal tracking-tight">
                Create account
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                Continue to YouTube
              </p>
            </div>

            <SignUp
              routing="path"
              path="/register"
              signInUrl="/login"
              forceRedirectUrl="/auth/callback"
              appearance={{
                variables: {
                  colorPrimary: "#ff0000",
                  colorBackground: "transparent",
                  colorText: "hsl(var(--foreground))",
                  colorTextSecondary: "hsl(var(--muted-foreground))",
                  colorInputBackground: "transparent",
                  colorInputText: "hsl(var(--foreground))",
                  colorBorder: "hsl(var(--border))",
                  borderRadius: "0.375rem",
                },

                elements: {
                  rootBox: "w-full",
                  cardBox: "w-full",
                  card: "w-full border-0 bg-transparent p-0 shadow-none",

                  headerTitle: "hidden",
                  headerSubtitle: "hidden",

                  socialButtonsBlockButton:
                    "h-11 border border-border bg-background text-foreground shadow-none hover:bg-muted",

                  socialButtonsBlockButtonText: "font-medium text-sm",

                  dividerLine: "bg-border",

                  dividerText: "text-muted-foreground text-xs",

                  formFieldLabel: "text-sm font-medium text-foreground",

                  formFieldInput:
                    "h-11 rounded-md border-border bg-background text-foreground shadow-none focus:border-red-500 focus:ring-red-500",

                  formButtonPrimary:
                    "h-11 rounded-md bg-red-600 text-sm font-semibold text-white shadow-none hover:bg-red-700",

                  footer: "hidden",

                  identityPreview: "border-border",

                  formFieldSuccessText: "text-green-600",

                  formFieldErrorText: "text-red-600",

                  alert: "border-red-200 bg-red-50 text-red-700",
                },
              }}
            />

            <div className="mt-7 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-red-600 hover:text-red-700"
              >
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default Register;
```

===============================================================================
FILE: src/components/HeroSection.jsx
===============================================================================

```jsx
import { lazy, Suspense } from "react";
import { siteConfig } from "../config/site";

const HERO_COMPONENTS = {
  "editorial-split": lazy(() => import("./heroes/EditorialSplitHero")),
  "centered-spotlight": lazy(() => import("./heroes/CenteredSpotlightHero")),
  "bento-grid": lazy(() => import("./heroes/BentoGridHero")),
  "orbit-showcase": lazy(() => import("./heroes/OrbitShowcaseHero")),
  "minimal-type": lazy(() => import("./heroes/MinimalTypeHero")),
  "mesh-gradient": lazy(() => import("./heroes/MeshGradientHero")),
  "product-dashboard": lazy(() => import("./heroes/ProductDashboardHero")),
  "creative-collage": lazy(() => import("./heroes/CreativeCollageHero")),
  "immersive-image": lazy(() => import("./heroes/ImmersiveImageHero")),
  "cursor-trail": lazy(() => import("./heroes/CursorTrailHero")),
};

function HeroFallback() {
  return (
    <section className="hero-loading page-width" aria-label="Loading introduction">
      <span />
    </section>
  );
}

export default function HeroSection(props) {
  const SelectedHero =
    HERO_COMPONENTS[siteConfig.heroStyle] ||
    HERO_COMPONENTS["editorial-split"];

  return (
    <Suspense fallback={<HeroFallback />}>
      <SelectedHero {...props} />
    </Suspense>
  );
}
```

===============================================================================
FILE: src/components/ui/avatar.jsx
===============================================================================

```jsx
"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  ...props
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",
        className
      )}
      {...props} />
  );
}

function AvatarImage({
  className,
  ...props
}) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full rounded-full object-cover", className)}
      {...props} />
  );
}

function AvatarFallback({
  className,
  ...props
}) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props} />
  );
}

function AvatarBadge({
  className,
  ...props
}) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props} />
  );
}

function AvatarGroup({
  className,
  ...props
}) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props} />
  );
}

function AvatarGroupCount({
  className,
  ...props
}) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props} />
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
```

===============================================================================
FILE: src/components/ui/button.jsx
===============================================================================

```jsx
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props} />
  );
}

export { Button, buttonVariants }
```

===============================================================================
FILE: src/components/ui/card.jsx
===============================================================================

```jsx
import * as React from "react"

import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props} />
  );
}

function CardHeader({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props} />
  );
}

function CardTitle({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props} />
  );
}

function CardDescription({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props} />
  );
}

function CardAction({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props} />
  );
}

function CardContent({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props} />
  );
}

function CardFooter({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)",
        className
      )}
      {...props} />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
```

===============================================================================
FILE: src/components/ui/dropdown-menu.jsx
===============================================================================

```jsx
import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, CheckIcon } from "lucide-react"

function DropdownMenu({
  ...props
}) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({
  ...props
}) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({
  ...props
}) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}>
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props} />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({
  ...props
}) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className
      )}
      {...props} />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props} />
  );
}

function DropdownMenuSub({
  ...props
}) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-popup-open:bg-accent data-popup-open:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}>
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -3,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "w-auto min-w-[96px] rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className
      )}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props} />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}>
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator">
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({
  ...props
}) {
  return (<MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />);
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}>
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator">
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props} />
  );
}

function DropdownMenuShortcut({
  className,
  ...props
}) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground",
        className
      )}
      {...props} />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
```

===============================================================================
FILE: src/components/ui/input.jsx
===============================================================================

```jsx
import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props} />
  );
}

export { Input }
```

===============================================================================
FILE: src/components/ui/label.jsx
===============================================================================

```jsx
import * as React from "react"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props} />
  );
}

export { Label }
```

===============================================================================
FILE: src/components/ui/scroll-area.jsx
===============================================================================

```jsx
"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"

import { cn } from "@/lib/utils"

function ScrollArea({
  className,
  children,
  ...props
}) {
  return (
    <ScrollAreaPrimitive.Root data-slot="scroll-area" className={cn("relative", className)} {...props}>
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1">
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent",
        className
      )}
      {...props}>
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-border" />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar }
```

===============================================================================
FILE: src/components/ui/separator.jsx
===============================================================================

```jsx
"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props} />
  );
}

export { Separator }
```

===============================================================================
FILE: src/components/ui/tooltip.jsx
===============================================================================

```jsx
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delay = 0,
  ...props
}) {
  return (<TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />);
}

function Tooltip({
  ...props
}) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({
  ...props
}) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}>
          {children}
          <TooltipPrimitive.Arrow
            className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
```

===============================================================================
FILE: src/components/userlayout/Home.jsx
===============================================================================

```jsx
import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Clock3,
  EllipsisVertical,
  Flag,
  Gamepad2,
  History,
  Home as HomeIcon,
  Library,
  ListVideo,
  Menu,
  Mic,
  Moon,
  Music2,
  Newspaper,
  Play,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  ThumbsUp,
  Tv,
  User,
  Users,
  Video,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

const DEFAULT_CATEGORIES = [
  {
    name: "Shopping",
    icon: ShoppingBag,
  },
  {
    name: "Music",
    icon: Music2,
  },
  {
    name: "Movies & TV",
    icon: Tv,
  },
  {
    name: "Live",
    icon: Video,
  },
  {
    name: "Gaming",
    icon: Gamepad2,
  },
  {
    name: "News",
    icon: Newspaper,
  },
  {
    name: "Sport",
    icon: Play,
  },
  {
    name: "Courses",
    icon: Library,
  },
];

const formatViews = (views = 0) => {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return views.toString();
};

const formatDate = (date) => {
  if (!date) return "";

  const value = new Date(date);
  const seconds = Math.floor((Date.now() - value.getTime()) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 30) {
    return `${days} day${days === 1 ? "" : "s"} ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} month${months === 1 ? "" : "s"} ago`;
  }

  const years = Math.floor(months / 12);

  return `${years} year${years === 1 ? "" : "s"} ago`;
};

function YouTubeLogo() {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-1.5"
      aria-label="YouTube"
    >
      <span className="relative flex h-7 w-10 items-center justify-center rounded-[9px] bg-[#ff0000]">
        <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
      </span>

      <span className="text-xl font-bold tracking-[-0.7px]">YouTube</span>

      <span className="-mt-4 text-[9px] text-muted-foreground">IN</span>
    </Link>
  );
}

function HomeHeader({
  onMenuClick,
  user,
  onSearch,
  searchValue,
  setSearchValue,
  theme,
  setTheme,
}) {
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-3 border-b border-border bg-background px-4">
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 rounded-full"
        onClick={onMenuClick}
      >
        <Menu className="size-6" />
      </Button>

      <YouTubeLogo />

      <div className="mx-auto hidden w-full max-w-[650px] items-center md:flex">
        <form
          className="flex w-full"
          onSubmit={(event) => {
            event.preventDefault();

            if (searchValue.trim()) {
              onSearch(searchValue.trim());
            }
          }}
        >
          <div className="flex h-10 flex-1 items-center rounded-l-full border border-border bg-background px-4">
            <Search className="mr-3 size-5 text-muted-foreground" />

            <input
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />

            {searchValue && (
              <button
                type="button"
                onClick={() => setSearchValue("")}
                className="rounded-full p-1 hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <Button
            type="submit"
            variant="outline"
            className="h-10 w-16 rounded-l-none rounded-r-full border-l-0"
          >
            <Search className="size-5" />
          </Button>
        </form>

        <TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="ml-3 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <Mic className="size-5" />
              </TooltipTrigger>
              <TooltipContent>Search with your voice</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </TooltipProvider>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full md:hidden"
          onClick={() => {
            if (searchValue.trim()) {
              onSearch(searchValue.trim());
            }
          }}
        >
          <Search className="size-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <EllipsisVertical className="size-5" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                {theme === "dark" ? (
                  <Moon className="mr-2 size-4" />
                ) : (
                  <Sun className="mr-2 size-4" />
                )}
                Appearance
              </DropdownMenuSubTrigger>

              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 size-4" />
                  Light theme
                  {theme === "light" && " ✓"}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 size-4" />
                  Dark theme
                  {theme === "dark" && " ✓"}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Settings className="mr-2 size-4" />
                  Use device theme
                  {theme === "system" && " ✓"}
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuItem>
              <Settings className="mr-2 size-4" />
              Settings
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Flag className="mr-2 size-4" />
              Report history
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem>Help</DropdownMenuItem>

            <DropdownMenuItem>Send feedback</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="ml-1 rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring">
              <Avatar className="size-9">
                <AvatarImage
                  src={user.imageUrl || user.profilePic}
                  alt={user.name || "User"}
                />
                <AvatarFallback>
                  {(user.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-72">
              <div className="flex items-center gap-3 px-3 py-3">
                <Avatar className="size-10">
                  <AvatarImage src={user.imageUrl || user.profilePic} />

                  <AvatarFallback>
                    {(user.name || "U").charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="truncate font-medium">{user.name}</p>

                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={() => navigate("/profile")}>
                <User className="mr-2 size-4" />
                Your profile
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Settings className="mr-2 size-4" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => navigate("/login")}
          >
            <User className="mr-2 size-4" />
            Sign in
          </Button>
        )}
      </div>
    </header>
  );
}

function Sidebar({ collapsed, setCollapsed }) {
  const navigate = useNavigate();

  const mainItems = [
    {
      label: "Home",
      icon: HomeIcon,
      path: "/",
    },
    {
      label: "Shorts",
      icon: Play,
      path: "/shorts",
    },
    {
      label: "Subscriptions",
      icon: Users,
      path: "/subscriptions",
    },
  ];

  const youItems = [
    {
      label: "You",
      icon: User,
      path: "/you",
    },
    {
      label: "History",
      icon: History,
      path: "/history",
    },
    {
      label: "Playlists",
      icon: ListVideo,
      path: "/playlists",
    },
    {
      label: "Watch later",
      icon: Clock3,
      path: "/watch-later",
    },
    {
      label: "Liked videos",
      icon: ThumbsUp,
      path: "/liked",
    },
  ];

  const renderItem = (item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.label}
        onClick={() => navigate(item.path)}
        className={`flex w-full items-center gap-5 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted ${
          item.label === "Home" ? "bg-muted font-medium" : ""
        } ${collapsed ? "justify-center px-0" : ""}`}
      >
        <Icon className="size-5 shrink-0" />

        {!collapsed && <span>{item.label}</span>}
      </button>
    );
  };

  return (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-40 hidden overflow-y-auto border-r border-border bg-background px-2 py-3 lg:block ${
        collapsed ? "w-[76px]" : "w-[240px]"
      }`}
    >
      <div className="space-y-1">{mainItems.map(renderItem)}</div>

      {!collapsed && (
        <>
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">You</div>

          <div className="space-y-1">{youItems.map(renderItem)}</div>

          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">Explore</div>

          <div className="space-y-1">
            {DEFAULT_CATEGORIES.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  onClick={() =>
                    navigate(
                      `/explore/${category.name
                        .toLowerCase()
                        .replaceAll(" ", "-")}`,
                    )
                  }
                  className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                >
                  <Icon className="size-5 shrink-0" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">
            More from YouTube
          </div>

          <div className="space-y-1 text-sm">
            <button className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted">
              <Play className="size-5 fill-current text-red-600" />
              YouTube Premium
            </button>

            <button className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted">
              <Music2 className="size-5 text-red-600" />
              YouTube Music
            </button>

            <button className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted">
              <Play className="size-5 fill-current text-red-600" />
              YouTube Kids
            </button>
          </div>

          <Separator className="my-3" />

          <div className="px-3 text-xs leading-5 text-muted-foreground">
            About · Press · Copyright · Contact us
            <br />
            Creators · Advertise · Developers
            <br />
            Terms · Privacy · Policy & Safety
          </div>
        </>
      )}

      <div className="mt-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? (
            <ChevronDown className="size-5 -rotate-90" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </div>
    </aside>
  );
}

function MobileSidebar({ open, setOpen }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        className="absolute inset-0 bg-black/50"
        onClick={() => setOpen(false)}
        aria-label="Close menu"
      />

      <div className="relative h-full w-[280px] bg-background p-3 shadow-xl">
        <div className="mb-4 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setOpen(false)}
          >
            <X className="size-5" />
          </Button>

          <YouTubeLogo />
        </div>

        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-4">
            <HomeIcon className="size-5" />
            Home
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-4">
            <Play className="size-5" />
            Shorts
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-4">
            <Users className="size-5" />
            Subscriptions
          </Button>

          <Separator className="my-3" />

          <Button variant="ghost" className="w-full justify-start gap-4">
            <User className="size-5" />
            You
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-4">
            <History className="size-5" />
            History
          </Button>
        </div>
      </div>
    </div>
  );
}

function VideoCard({ video, user, onWatchLater, onDelete, onLike }) {
  const navigate = useNavigate();

  const owner = video.owner || {};

  const isOwner = user?._id && owner?._id && user._id === owner._id;

  return (
    <article className="group min-w-0">
      <button
        className="relative block aspect-video w-full overflow-hidden rounded-xl bg-muted"
        onClick={() => navigate(`/watch/${video._id}`)}
      >
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />

        {video.duration > 0 && (
          <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-xs font-medium text-white">
            {Math.floor(video.duration / 60)}:
            {String(Math.floor(video.duration % 60)).padStart(2, "0")}
          </span>
        )}
      </button>

      <div className="mt-3 flex gap-3">
        <Avatar className="mt-0.5 size-9 shrink-0">
          <AvatarImage src={owner.imageUrl || owner.profilePic} />

          <AvatarFallback>
            {(owner.name || "U").charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/watch/${video._id}`)}
              className="line-clamp-2 text-left text-sm font-semibold leading-5 hover:text-foreground"
            >
              {video.title}
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full opacity-0 transition-opacity hover:bg-accent hover:text-accent-foreground group-hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <EllipsisVertical className="size-4" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onWatchLater(video)}>
                  <Clock3 className="mr-2 size-4" />
                  Save to Watch later
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <ListVideo className="mr-2 size-4" />
                  Save to playlist
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => onLike(video)}>
                  <ThumbsUp className="mr-2 size-4" />
                  Like
                </DropdownMenuItem>

                <DropdownMenuItem>Not interested</DropdownMenuItem>

                <DropdownMenuSeparator />

                {isOwner && (
                  <>
                    <DropdownMenuItem>Edit video</DropdownMenuItem>

                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => onDelete(video)}
                    >
                      Delete video
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <button
            onClick={() => navigate(`/channel/${owner._id}`)}
            className="mt-1 block text-left text-xs text-muted-foreground hover:text-foreground"
          >
            {owner.name || "Unknown channel"}
          </button>

          <p className="text-xs text-muted-foreground">
            {formatViews(video.views)} views · {formatDate(video.createdAt)}
          </p>
        </div>
      </div>
    </article>
  );
}

function ShortsSection({ shorts }) {
  const navigate = useNavigate();

  if (!shorts.length) return null;

  return (
    <section className="my-10">
      <div className="mb-5 flex items-center gap-2">
        <Play className="size-6 fill-current" />

        <h2 className="text-xl font-semibold">Shorts</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {shorts.slice(0, 6).map((short) => (
          <button
            key={short._id}
            onClick={() => navigate(`/shorts/${short._id}`)}
            className="group min-w-0 text-left"
          >
            <div className="aspect-[9/16] overflow-hidden rounded-xl bg-muted">
              <img
                src={short.thumbnailUrl}
                alt={short.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            <p className="mt-2 line-clamp-2 text-sm font-semibold leading-5">
              {short.title}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {formatViews(short.views)} views
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}

function Home() {
  const { user, loading: authLoading } = useAppAuth();

  const navigate = useNavigate();

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchValue, setSearchValue] = useState("");

  const [theme, setThemeState] = useState(
    () => localStorage.getItem("youtube-theme") || "system",
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...DEFAULT_CATEGORIES.map((item) => item.name)],
    [],
  );

  const setTheme = (value) => {
    setThemeState(value);
    localStorage.setItem("youtube-theme", value);

    const root = document.documentElement;

    if (value === "dark") {
      root.classList.add("dark");
      return;
    }

    if (value === "light") {
      root.classList.remove("dark");
      return;
    }

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    root.classList.toggle("dark", systemDark);
  };

  useEffect(() => {
    setTheme(theme);
  }, []);

  useEffect(() => {
    if (authLoading || !user) return;

    const loadHome = async () => {
      setLoading(true);
      setError("");

      try {
        const [videosResponse, shortsResponse] = await Promise.all([
          API.get("/videos"),
          API.get("/shorts"),
        ]);

        setVideos(
          Array.isArray(videosResponse.data)
            ? videosResponse.data
            : videosResponse.data.videos || [],
        );

        setShorts(
          Array.isArray(shortsResponse.data)
            ? shortsResponse.data
            : shortsResponse.data.shorts || [],
        );
      } catch (err) {
        console.error("Home feed error:", err);

        setError(err.response?.data?.message || "Could not load videos.");
      } finally {
        setLoading(false);
      }
    };

    loadHome();
  }, [authLoading, user]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === "All") {
      return videos;
    }

    return videos.filter(
      (video) =>
        video.category?.name?.toLowerCase() === activeCategory.toLowerCase(),
    );
  }, [videos, activeCategory]);

  const handleSearch = (query) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleWatchLater = async (video) => {
    try {
      await API.post(`/watch-later/video/${video._id}`);
    } catch (err) {
      console.error("Watch later error:", err);
    }
  };

  const handleLike = async (video) => {
    try {
      await API.post(`/likes/video/${video._id}`);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  const handleDelete = async (video) => {
    const confirmed = window.confirm(`Delete "${video.title}"?`);

    if (!confirmed) return;

    try {
      await API.delete(`/videos/${video._id}`);

      setVideos((current) => current.filter((item) => item._id !== video._id));
    } catch (err) {
      console.error("Delete video error:", err);

      window.alert(err.response?.data?.message || "Failed to delete video.");
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-2 border-muted border-t-foreground" />
      </div>
    );
  }

  if (!user) {
    navigate("/login", { replace: true });
    return null;
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <HomeHeader
          onMenuClick={() => setMobileSidebarOpen(true)}
          user={user}
          onSearch={handleSearch}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          theme={theme}
          setTheme={setTheme}
        />

        <Sidebar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        <MobileSidebar
          open={mobileSidebarOpen}
          setOpen={setMobileSidebarOpen}
        />

        <main
          className={`pt-16 transition-[margin] duration-200 ${
            sidebarCollapsed ? "lg:ml-[76px]" : "lg:ml-[240px]"
          }`}
        >
          <div className="sticky top-16 z-30 overflow-x-auto border-b border-border bg-background px-4 py-3 sm:px-6">
            <div className="flex min-w-max gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-foreground text-background"
                      : "bg-muted hover:bg-muted/70"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 py-6 sm:px-6 xl:px-8">
            {loading && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="space-y-3">
                    <div className="aspect-video animate-pulse rounded-xl bg-muted" />

                    <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />

                    <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
                  </div>
                ))}
              </div>
            )}

            {!loading && error && (
              <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
                <Video className="mb-4 size-10 text-muted-foreground" />

                <h2 className="text-lg font-semibold">Something went wrong</h2>

                <p className="mt-1 text-sm text-muted-foreground">{error}</p>

                <Button
                  className="mt-5"
                  onClick={() => window.location.reload()}
                >
                  Try again
                </Button>
              </div>
            )}

            {!loading &&
              !error &&
              filteredVideos.length === 0 &&
              shorts.length === 0 && (
                <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                  <Search className="mb-5 size-12 text-muted-foreground" />

                  <h2 className="text-2xl font-semibold">
                    Try searching to get started
                  </h2>

                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Start watching videos to help us build a feed of videos
                    you'll love.
                  </p>
                </div>
              )}

            {!loading && !error && filteredVideos.length > 0 && (
              <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredVideos.map((video) => (
                  <VideoCard
                    key={video._id}
                    video={video}
                    user={user}
                    onWatchLater={handleWatchLater}
                    onLike={handleLike}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            {!loading && !error && <ShortsSection shorts={shorts} />}
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

export default Home;
```

===============================================================================
FILE: src/components/userlayout/Profile.jsx
===============================================================================

```jsx

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

const valuesFromUser = (user) => Object.fromEntries(
  (user.profileFields || []).map((field) => {
    const value = field.type === "date" && typeof field.value === "string"
      ? field.value.slice(0, 10)
      : field.value;
    return [field.name, value ?? ""];
  })
);

function Profile() {
  const { user: sessionUser, loading: authLoading, refreshUser } = useAppAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [uploadingPic, setUploadingPic] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!sessionUser) {
      navigate("/login", { replace: true });
      return;
    }

    API.get("/auth/me")
      .then(({ data }) => {
        setUser(data);
        setForm(valuesFromUser(data));
      })
      .catch((err) => setMessage({ type: "error", text: err.response?.data?.message || "Could not load your profile." }))
      .finally(() => setLoading(false));
  }, [authLoading, navigate, sessionUser]);

  const updateField = (field, event) => {
    const value = field.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field.name]: value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const { data } = await API.put("/auth/profile", form);
      setUser(data.user);
      setForm(valuesFromUser(data.user));
      await refreshUser();
      setMessage({ type: "success", text: "Profile completed. Redirecting..." });

      window.setTimeout(() => {
        navigate(data.user.role === "admin" ? "/admin" : "/home", { replace: true });
      }, 500);
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Could not update your profile." });
    } finally {
      setSaving(false);
    }
  };

  
  const handleProfilePicChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage({ type: "error", text: "Profile image must be JPG, PNG, or WEBP." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "Profile image must be smaller than 5MB." });
      return;
    }

    const body = new FormData();
    body.append("profilePic", file);
    setUploadingPic(true);
    setMessage({ type: "", text: "" });

    try {
      const { data } = await API.put("/auth/profile-pic", body, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUser(data.user);
      setMessage({ type: "success", text: "Profile picture updated." });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Profile image upload failed." });
    } finally {
      setUploadingPic(false);
    }
  };
  

  if (loading || authLoading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-main)" }}>
        <div style={{ width: "40px", height: "40px", border: "4px solid var(--border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      </div>
    );
  }

  if (!user) return null;

  const fields = user.profileFields || [];
  const dashboardPath = user.role === "admin" ? "/admin" : "/home";
  const initials = user.name?.split(" ").map((part) => part[0]).join("").toUpperCase().slice(0, 2) || "U";
  const avatarUrl = user.profilePic || user.imageUrl;
  const inputStyle = { width: "100%", padding: "12px 14px", border: "1px solid var(--border)", borderRadius: "10px", backgroundColor: "var(--bg-input)", color: "var(--text-main)", fontSize: "14px", boxSizing: "border-box" };

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--bg-main)", color: "var(--text-main)", padding: "40px 24px" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {user.profileComplete && (
          <Link to={dashboardPath} style={{ display: "inline-block", marginBottom: "24px", color: "var(--primary)", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}>
            ← Back to dashboard
          </Link>
        )}

        <section style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "20px", padding: "36px", boxShadow: "var(--shadow)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "28px" }}>
            <div style={{ position: "relative", flex: "0 0 auto" }}>
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" style={{ width: "72px", height: "72px", borderRadius: "18px", objectFit: "cover", border: "2px solid var(--border)" }} />
              ) : (
                <div style={{ width: "72px", height: "72px", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--primary)", color: "#fff", fontSize: "22px", fontWeight: 900 }}>{initials}</div>
              )}
              
              <label htmlFor="profilePic" title="Upload profile picture" style={{ position: "absolute", right: "-6px", bottom: "-6px", width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", backgroundColor: "var(--primary)", color: "#fff", cursor: "pointer", fontSize: "13px" }}>
                {uploadingPic ? "…" : "✎"}
              </label>
              <input id="profilePic" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleProfilePicChange} disabled={uploadingPic} style={{ display: "none" }} />
              
            </div>
            <div>
              <h1 style={{ margin: "0 0 5px", fontSize: "1.65rem", fontWeight: 900 }}>{user.profileComplete ? "Your profile" : "Complete your profile"}</h1>
              <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "14px" }}>
                {user.profileComplete ? "Keep your application details current." : "Your account is ready. Add the remaining details to continue."}
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", padding: "18px", marginBottom: "24px", borderRadius: "14px", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
            <div>
              <span style={{ display: "block", color: "var(--text-faint)", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", marginBottom: "5px" }}>Account name</span>
              <span style={{ fontSize: "14px", fontWeight: 700 }}>{user.name}</span>
            </div>
            <div>
              <span style={{ display: "block", color: "var(--text-faint)", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", marginBottom: "5px" }}>Account email</span>
              <span style={{ fontSize: "14px", fontWeight: 700, wordBreak: "break-word" }}>{user.email}</span>
            </div>
          </div>

          {message.text && (
            <div style={{ marginBottom: "20px", padding: "12px 14px", borderRadius: "10px", color: message.type === "success" ? "#10b981" : "#ef4444", border: "1px solid " + (message.type === "success" ? "rgba(16,185,129,.3)" : "rgba(239,68,68,.3)"), backgroundColor: message.type === "success" ? "rgba(16,185,129,.08)" : "rgba(239,68,68,.08)", fontSize: "14px" }}>
              {message.text}
            </div>
          )}

          {fields.length > 0 ? (
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {fields.map((field) => (
                <div key={field.name} style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                  <label htmlFor={field.name} style={{ color: "var(--text-muted)", fontSize: "13px", fontWeight: 700 }}>
                    {field.label}{field.required ? " *" : ""}
                  </label>
                  {field.type === "select" ? (
                    <select id={field.name} value={form[field.name] ?? ""} onChange={(event) => updateField(field, event)} required={field.required} style={inputStyle}>
                      <option value="">Select {field.label}</option>
                      {(field.options || []).map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <input id={field.name} type="checkbox" checked={Boolean(form[field.name])} onChange={(event) => updateField(field, event)} style={{ width: "18px", height: "18px", accentColor: "var(--primary)" }} />
                  ) : (
                    <input id={field.name} type={field.type || "text"} value={form[field.name] ?? ""} onChange={(event) => updateField(field, event)} required={field.required} placeholder={field.label} style={inputStyle} />
                  )}
                </div>
              ))}
              <button type="submit" disabled={saving} style={{ marginTop: "6px", padding: "13px 20px", border: 0, borderRadius: "10px", backgroundColor: "var(--primary)", color: "#fff", cursor: saving ? "wait" : "pointer", fontWeight: 800, fontSize: "14px", opacity: saving ? 0.65 : 1 }}>
                {saving ? "Saving..." : user.profileComplete ? "Save profile" : "Complete profile"}
              </button>
            </form>
          ) : (
            <div style={{ padding: "18px", borderRadius: "12px", backgroundColor: "rgba(16,185,129,.08)", color: "#10b981", fontSize: "14px" }}>
              Your MongoDB User schema has no additional required profile fields.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Profile;
```

===============================================================================
FILE: src/components/userlayout/Watch.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Download,
  Edit3,
  Flag,
  Loader2,
  MessageCircle,
  MoreHorizontal,
  Send,
  Share2,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

function formatViews(views = 0) {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }

  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }

  return views.toString();
}

function formatDate(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

function formatDuration(seconds = 0) {
  if (!seconds || Number.isNaN(Number(seconds))) return "0:00";

  const totalSeconds = Math.floor(Number(seconds));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(
      secs,
    ).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function Watch() {
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);
    const [openCommentMenu, setOpenCommentMenu] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [editingSubmitting, setEditingSubmitting] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const { user: sessionUser, loading: authLoading } = useAppAuth();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchMenuOpen, setWatchMenuOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const [descriptionOpen, setDescriptionOpen] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!sessionUser) {
      navigate("/login", { replace: true });
      return;
    }

    if (!id) {
      setError("Video ID is missing.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadVideo = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await API.get(`/videos/${id}`);

        if (!cancelled) {
          setVideo(data);
        }

        // Increment view after the video is successfully loaded.
        try {
          await API.post(`/views/videos/${id}`);
        } catch (viewError) {
          console.error("Failed to increment video view:", viewError);
        }
      } catch (err) {
        console.error("Failed to load video:", err);

        if (!cancelled) {
          setError(err.response?.data?.message || "Unable to load this video.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadVideo();

    return () => {
      cancelled = true;
    };
  }, [id, authLoading, sessionUser, navigate]);

  useEffect(() => {
    if (!id) return;

    const loadComments = async () => {
      setCommentsLoading(true);

      try {
        const { data } = await API.get(`/comments/videos/${id}`);

        setComments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load comments:", err);
        setComments([]);
      } finally {
        setCommentsLoading(false);
      }
    };

    loadComments();
  }, [id]);
  const handleAddComment = async (event) => {
    event.preventDefault();

    const content = commentText.trim();

    if (!content || commentSubmitting) return;

    setCommentSubmitting(true);

    try {
      const { data } = await API.post(`/comments/videos/${video._id}`, {
        content,
      });

      if (data.comment) {
        setComments((current) => [data.comment, ...current]);
      }

      setCommentText("");
    } catch (err) {
      console.error("Failed to add comment:", err);

      window.alert(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setCommentSubmitting(false);
    }
  };
  const startEditingComment = (comment) => {
    setEditingCommentId(comment._id);
    setEditingText(comment.content);
  };

  const cancelEditingComment = () => {
    setEditingCommentId(null);
    setEditingText("");
  };

  const handleUpdateComment = async (commentId) => {
    const content = editingText.trim();

    if (!content || editingSubmitting) return;

    setEditingSubmitting(true);

    try {
      const { data } = await API.put(`/comments/${commentId}`, {
        content,
      });

      if (data.comment) {
        setComments((current) =>
          current.map((comment) =>
            comment._id === commentId ? data.comment : comment,
          ),
        );
      }

      cancelEditingComment();
    } catch (err) {
      console.error("Failed to update comment:", err);

      window.alert(err.response?.data?.message || "Failed to update comment.");
    } finally {
      setEditingSubmitting(false);
    }
  };
  const handleDownload = async () => {
    if (!video?.videoUrl) return;

    try {
      const response = await fetch(video.videoUrl);

      if (!response.ok) {
        throw new Error("Failed to download video.");
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${video.title || "youtube-video"}.mp4`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);

      window.alert("Unable to download this video.");
    }

    setWatchMenuOpen(false);
  };

  const handleReportVideo = () => {
    setWatchMenuOpen(false);

    window.alert(
      "Report functionality will be connected when the report API is added.",
    );
  };
  const handleDeleteComment = async (commentId) => {
    const confirmed = window.confirm("Delete this comment?");

    if (!confirmed) return;

    try {
      await API.delete(`/comments/${commentId}`);

      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );
    } catch (err) {
      console.error("Failed to delete comment:", err);

      window.alert(err.response?.data?.message || "Failed to delete comment.");
    }
  };

  useEffect(() => {
    if (!id || !sessionUser) return;

    const loadLikeStatus = async () => {
      try {
        const { data } = await API.get(`/likes/videos/${id}`);

        setLiked(Boolean(data.liked));
        setLikeCount(Number(data.likes || 0));
      } catch (err) {
        console.error("Failed to load like status:", err);
      }
    };

    loadLikeStatus();
  }, [id, sessionUser]);

  useEffect(() => {
    if (!video?.owner?._id || !sessionUser) return;

    const loadSubscriptionStatus = async () => {
      try {
        const { data } = await API.get(
          `/subscriptions/${video.owner._id}/status`,
        );

        setSubscribed(Boolean(data.subscribed));
      } catch (err) {
        console.error("Failed to load subscription status:", err);
      }
    };

    loadSubscriptionStatus();
  }, [video, sessionUser]);

  const handleLike = async () => {
    if (!sessionUser || !video) return;

    try {
      if (liked) {
        await API.delete(`/likes/videos/${video._id}`);

        setLiked(false);
        setLikeCount((current) => Math.max(0, current - 1));
      } else {
        await API.post(`/likes/videos/${video._id}`);

        setLiked(true);
        setLikeCount((current) => current + 1);
      }
    } catch (err) {
      console.error("Failed to update like:", err);
    }
  };

  const handleWatchLater = async () => {
    if (!video || saving) return;

    setSaving(true);

    try {
      await API.post(`/watch-later/videos/${video._id}`);
    } catch (err) {
      console.error("Failed to save video:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleSubscribe = async () => {
    if (!video?.owner?._id || subscribing) return;

    setSubscribing(true);

    try {
      if (subscribed) {
        await API.delete(`/subscriptions/${video.owner._id}`);

        setSubscribed(false);
      } else {
        await API.post(`/subscriptions/${video.owner._id}`);

        setSubscribed(true);
      }
    } catch (err) {
      console.error("Failed to update subscription:", err);
    } finally {
      setSubscribing(false);
    }
  };

  const handleShare = async () => {
    try {
      const url = window.location.href;

      if (navigator.share) {
        await navigator.share({
          title: video?.title || "Video",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error || !video) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
          <AlertCircle className="mb-4 h-10 w-10 text-muted-foreground" />

          <h1 className="text-xl font-semibold">
            {error || "Video not found"}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            The video may have been removed or the link is invalid.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Go home
          </button>
        </div>
      </main>
    );
  }

  const owner = video.owner || {};

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-5 md:px-6">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main content */}
          <section className="min-w-0">
            {/* Video player */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-sm">
              <video
                src={video.videoUrl}
                poster={video.thumbnailUrl}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>

            {/* Title */}
            <div className="mt-4">
              <h1 className="text-xl font-bold leading-tight md:text-2xl">
                {video.title}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>
                  {formatViews(video.views || video.viewCount || 0)} views
                </span>

                {video.createdAt && (
                  <>
                    <span>•</span>
                    <span>{formatDate(video.createdAt)}</span>
                  </>
                )}
              </div>
            </div>

            {/* Channel + actions */}
            <div className="mt-5 flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                {owner.imageUrl || owner.profilePic ? (
                  <img
                    src={owner.imageUrl || owner.profilePic}
                    alt={owner.name || "Channel"}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                    <UserRound className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}

                <div className="min-w-0">
                  <Link
                    to={`/channel/${owner._id}`}
                    className="block truncate font-semibold hover:underline"
                  >
                    {owner.name || "Unknown channel"}
                  </Link>

                  <p className="text-xs text-muted-foreground">Creator</p>
                </div>

                {owner._id !== sessionUser?._id && (
                  <button
                    type="button"
                    onClick={handleSubscribe}
                    disabled={subscribing}
                    className={`ml-2 rounded-full px-4 py-2 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-60 ${
                      subscribed
                        ? "bg-muted text-foreground"
                        : "bg-foreground text-background"
                    }`}
                  >
                    {subscribing
                      ? "..."
                      : subscribed
                        ? "Subscribed"
                        : "Subscribe"}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex overflow-hidden rounded-full bg-muted">
                  <button
                    type="button"
                    onClick={handleLike}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                      liked
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <ThumbsUp
                      className="h-4 w-4"
                      fill={liked ? "currentColor" : "none"}
                    />

                    <span>{likeCount}</span>
                  </button>

                  <div className="w-px bg-border" />

                  <button
                    type="button"
                    className="px-4 py-2.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ThumbsDown className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </button>

                <button
                  type="button"
                  onClick={handleWatchLater}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
                >
                  <Bookmark className="h-4 w-4" />
                  {saving ? "Saving..." : "Save"}
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setWatchMenuOpen((current) => !current)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-accent"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </button>

                  {watchMenuOpen && (
                    <div className="absolute right-0 top-12 z-50 w-48 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </button>

                      <button
                        type="button"
                        onClick={handleReportVideo}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                      >
                        <Flag className="h-4 w-4" />
                        Report
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="mt-5 rounded-xl bg-muted/50 p-4">
              <div
                className={`whitespace-pre-wrap text-sm leading-6 ${
                  descriptionOpen ? "" : "line-clamp-3"
                }`}
              >
                {video.description || "No description provided."}
              </div>

              {video.description && video.description.length > 180 && (
                <button
                  type="button"
                  onClick={() => setDescriptionOpen((current) => !current)}
                  className="mt-2 text-sm font-semibold"
                >
                  {descriptionOpen ? "Show less" : "Show more"}
                </button>
              )}
            </section>

            {/* Comments placeholder */}
            <section className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />

                <h2 className="text-xl font-semibold">
                  {comments.length}{" "}
                  {comments.length === 1 ? "Comment" : "Comments"}
                </h2>
              </div>

              {/* Add comment */}
              <form onSubmit={handleAddComment} className="mt-6 flex gap-3">
                {sessionUser?.imageUrl || sessionUser?.profilePic ? (
                  <img
                    src={sessionUser.imageUrl || sessionUser.profilePic}
                    alt={sessionUser.name || "You"}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <UserRound className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder="Add a comment..."
                    className="w-full border-b border-border bg-transparent px-1 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                  />

                  {commentText.trim() && (
                    <div className="mt-3 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setCommentText("")}
                        className="rounded-full px-4 py-2 text-sm font-medium hover:bg-muted"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={commentSubmitting}
                        className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-50"
                      >
                        <Send className="h-4 w-4" />

                        {commentSubmitting ? "Commenting..." : "Comment"}
                      </button>
                    </div>
                  )}
                </div>
              </form>

              {/* Loading */}
              {commentsLoading && (
                <div className="mt-8 flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              )}

              {/* Empty state */}
              {!commentsLoading && comments.length === 0 && (
                <div className="py-12 text-center">
                  <MessageCircle className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />

                  <p className="text-sm text-muted-foreground">
                    No comments yet.
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Be the first to comment.
                  </p>
                </div>
              )}

              {/* Comments */}
              {!commentsLoading && comments.length > 0 && (
                <div className="mt-8 space-y-7">
                  {comments.map((comment) => {
                    const commentUser = comment.user || {};

                    const isOwner =
                      sessionUser?._id &&
                      commentUser?._id &&
                      sessionUser._id === commentUser._id;

                    const isEditing = editingCommentId === comment._id;

                    return (
                      <article key={comment._id} className="flex gap-3">
                        {commentUser.imageUrl || commentUser.profilePic ? (
                          <img
                            src={commentUser.imageUrl || commentUser.profilePic}
                            alt={commentUser.name || "User"}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                            <UserRound className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">
                              {commentUser.name || "Unknown user"}
                            </span>

                            <span className="text-xs text-muted-foreground">
                              {formatDate(comment.createdAt)}
                            </span>
                          </div>

                          {isEditing ? (
                            <div className="mt-2">
                              <input
                                value={editingText}
                                onChange={(event) =>
                                  setEditingText(event.target.value)
                                }
                                autoFocus
                                className="w-full border-b border-border bg-transparent px-1 py-2 text-sm outline-none focus:border-foreground"
                              />

                              <div className="mt-2 flex gap-2">
                                <button
                                  type="button"
                                  onClick={cancelEditingComment}
                                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium hover:bg-muted"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  Cancel
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateComment(comment._id)
                                  }
                                  disabled={
                                    editingSubmitting || !editingText.trim()
                                  }
                                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background disabled:opacity-50"
                                >
                                  {editingSubmitting ? "Saving..." : "Save"}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="mt-1 whitespace-pre-wrap text-sm leading-6">
                              {comment.content}
                            </p>
                          )}
                        </div>

                        {isOwner && (
                          <div className="relative mt-1 ml-auto">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenCommentMenu((current) =>
                                  current === comment._id ? null : comment._id,
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </button>

                            {openCommentMenu === comment._id && (
                              <div className="absolute right-0 top-9 z-50 w-36 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg">
                                <button
                                  type="button"
                                  onClick={() => {
                                    startEditingComment(comment);
                                    setOpenCommentMenu(null);
                                  }}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                                >
                                  <Edit3 className="h-4 w-4" />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenCommentMenu(null);
                                    handleDeleteComment(comment._id);
                                  }}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </section>

          {/* Right side */}
          <aside className="hidden lg:block">
            <div className="sticky top-5 rounded-xl border border-border p-4">
              <h2 className="font-semibold">More videos</h2>

              <div className="mt-4 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                Recommended videos will appear here.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Watch;
```

===============================================================================
FILE: src/index.css
===============================================================================

```css
@import "tailwindcss";

@theme {
  --font-sans: "Geist Variable", sans-serif;
}

:root {
  --background: #ffffff;
  --foreground: #0f0f0f;

  --card: #ffffff;
  --card-foreground: #0f0f0f;

  --popover: #ffffff;
  --popover-foreground: #0f0f0f;

  --primary: #0f0f0f;
  --primary-foreground: #ffffff;

  --secondary: #f2f2f2;
  --secondary-foreground: #0f0f0f;

  --muted: #f2f2f2;
  --muted-foreground: #606060;

  --accent: #f2f2f2;
  --accent-foreground: #0f0f0f;

  --destructive: #ff0000;
  --destructive-foreground: #ffffff;

  --border: #e5e5e5;
  --input: #e5e5e5;
  --ring: #606060;

  --radius: 0.5rem;
}

.dark {
  --background: #0f0f0f;
  --foreground: #ffffff;

  --card: #0f0f0f;
  --card-foreground: #ffffff;

  --popover: #0f0f0f;
  --popover-foreground: #ffffff;

  --primary: #ffffff;
  --primary-foreground: #0f0f0f;

  --secondary: #272727;
  --secondary-foreground: #ffffff;

  --muted: #272727;
  --muted-foreground: #aaaaaa;

  --accent: #272727;
  --accent-foreground: #ffffff;

  --destructive: #ff0000;
  --destructive-foreground: #ffffff;

  --border: #3f3f3f;
  --input: #3f3f3f;
  --ring: #aaaaaa;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);

  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);

  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);

  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);

  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);

  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);

  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);

  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);

  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
}
```

===============================================================================
FILE: src/lib/utils.js
===============================================================================

```js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

===============================================================================
FILE: src/main.jsx
===============================================================================

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/theme.css";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { ClerkProvider } from "@clerk/react";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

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
```

===============================================================================
FILE: src/styles/theme.css
===============================================================================

```css
h1{
    font-size: 2rem;
}
```

===============================================================================
FILE: tailwind.config.js
===============================================================================

```js

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

===============================================================================
FILE: vite.config.js
===============================================================================

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

-------------------------------------------------------------------------------

Generated by ctx

Total Files: 35
