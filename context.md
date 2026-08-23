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
├── .gitignore
├── README.md
├── client
│   ├── .oxlintrc.json
│   ├── README.md
│   ├── components.json
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── src
│   │   ├── App.jsx
│   │   ├── axiosConfig.jsx
│   │   ├── components
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── auth
│   │   │   │   ├── AppAuthProvider.jsx
│   │   │   │   ├── AuthCallback.jsx
│   │   │   │   └── YouTubeLogo.jsx
│   │   │   ├── guestlayout
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── NotFound.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── ui
│   │   │   │   ├── avatar.jsx
│   │   │   │   ├── button.jsx
│   │   │   │   ├── card.jsx
│   │   │   │   ├── dropdown-menu.jsx
│   │   │   │   ├── input.jsx
│   │   │   │   ├── label.jsx
│   │   │   │   ├── scroll-area.jsx
│   │   │   │   ├── separator.jsx
│   │   │   │   ├── textarea.jsx
│   │   │   │   └── tooltip.jsx
│   │   │   └── userlayout
│   │   │       ├── Channel.jsx
│   │   │       ├── Explore.jsx
│   │   │       ├── Feedback.jsx
│   │   │       ├── Header.jsx
│   │   │       ├── Help.jsx
│   │   │       ├── History.jsx
│   │   │       ├── Home.jsx
│   │   │       ├── LikedVideos.jsx
│   │   │       ├── NotificationBell.jsx
│   │   │       ├── PlaylistDetail.jsx
│   │   │       ├── Playlists.jsx
│   │   │       ├── Profile.jsx
│   │   │       ├── ReportDialog.jsx
│   │   │       ├── ReportHistory.jsx
│   │   │       ├── Search.jsx
│   │   │       ├── Settings.jsx
│   │   │       ├── ShortComments.jsx
│   │   │       ├── Shorts.jsx
│   │   │       ├── ShortsFeed.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       ├── Subscriptions.jsx
│   │   │       ├── Upload.jsx
│   │   │       ├── UserLayout.jsx
│   │   │       ├── Watch.jsx
│   │   │       ├── WatchLater.jsx
│   │   │       └── You.jsx
│   │   ├── index.css
│   │   ├── lib
│   │   │   └── utils.js
│   │   ├── main.jsx
│   │   └── styles
│   │       └── theme.css
│   ├── tailwind.config.js
│   └── vite.config.js
└── server
    ├── config
    │   └── cloudinaryConfig.js
    ├── controllers
    │   ├── adminController.js
    │   ├── commentController.js
    │   ├── exploreController.js
    │   ├── feedbackController.js
    │   ├── historyController.js
    │   ├── likeController.js
    │   ├── notificationController.js
    │   ├── playlistController.js
    │   ├── reportController.js
    │   ├── searchController.js
    │   ├── shortController.js
    │   ├── subscriptionController.js
    │   ├── userController.js
    │   ├── videoController.js
    │   ├── viewController.js
    │   └── watchLaterController.js
    ├── index.js
    ├── middleware
    │   ├── adminOnly.js
    │   ├── auth.js
    │   ├── upload.js
    │   └── videoUpload.js
    ├── models
    │   ├── Category.js
    │   ├── Comment.js
    │   ├── Feedback.js
    │   ├── History.js
    │   ├── Like.js
    │   ├── Notification.js
    │   ├── Playlist.js
    │   ├── Report.js
    │   ├── Short.js
    │   ├── Subscription.js
    │   ├── User.js
    │   ├── Video.js
    │   └── WatchLater.js
    ├── package.json
    ├── routes
    │   ├── adminRoutes.js
    │   ├── commentRoutes.js
    │   ├── exploreRoutes.js
    │   ├── feedbackRoutes.js
    │   ├── historyRoutes.js
    │   ├── likeRoutes.js
    │   ├── notificationRoutes.js
    │   ├── playlistRoutes.js
    │   ├── reportRoutes.js
    │   ├── searchRoutes.js
    │   ├── shortRoutes.js
    │   ├── subscriptionRoutes.js
    │   ├── userRoutes.js
    │   ├── videoRoutes.js
    │   ├── viewRoutes.js
    │   └── watchLaterRoutes.js
    └── scripts
        └── assignDefaultCategory.js
```

===============================================================================
FILE: .gitignore
===============================================================================

```text
# Dependencies
client/node_modules/
server/node_modules/

# Build output
client/dist/
client/build/

# Environment files
client/.env
client/.env.local
client/.env.production
server/.env
server/.env.local
server/.env.production

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS and editor files
.DS_Store
Thumbs.db
*.pem
.vscode/
.idea/
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Testing and caches
coverage/
client/coverage/
server/coverage/
.cache/
.parcel-cache/
*.tgz
```

===============================================================================
FILE: client/.oxlintrc.json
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
FILE: client/components.json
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
FILE: client/index.html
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
    <title>Youtube</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

===============================================================================
FILE: client/jsconfig.json
===============================================================================

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "ignoreDeprecations": "6.0",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

===============================================================================
FILE: client/package.json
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
FILE: client/postcss.config.js
===============================================================================

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

===============================================================================
FILE: client/README.md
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
FILE: client/src/App.jsx
===============================================================================

```jsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppAuthProvider from "./components/auth/AppAuthProvider";
import UserLayout from "./components/userlayout/UserLayout";

import Home from "./components/userlayout/Home";
import LikedVideos from "./components/userlayout/LikedVideos";
import Upload from "./components/userlayout/upload";
import Shorts from "./components/userlayout/Shorts";

const Login = lazy(() => import("./components/guestlayout/Login"));
const Register = lazy(() => import("./components/guestlayout/Register"));
const NotFound = lazy(() => import("./components/guestlayout/NotFound"));
const AuthCallback = lazy(() => import("./components/auth/AuthCallback"));

const Profile = lazy(() => import("./components/userlayout/Profile"));
const Watch = lazy(() => import("./components/userlayout/Watch"));
const WatchLater = lazy(() => import("./components/userlayout/WatchLater"));
const Playlists = lazy(() => import("./components/userlayout/Playlists"));
const You = lazy(() => import("./components/userlayout/You"));
const History = lazy(() => import("./components/userlayout/History"));
const Settings = lazy(() => import("./components/userlayout/Settings"));
const Search = lazy(() => import("./components/userlayout/Search"));
const Explore = lazy(() => import("./components/userlayout/Explore"));
const Feedback = lazy(() => import("./components/userlayout/Feedback"));
const ShortsFeed = lazy(() => import("./components/userlayout/ShortsFeed"));
const Help = lazy(() => import("./components/userlayout/Help"));
const Channel = lazy(() => import("./components/userlayout/Channel"));
const Subscriptions = lazy(
  () => import("./components/userlayout/Subscriptions"),
);
const ReportHistory = lazy(
  () => import("./components/userlayout/ReportHistory"),
);
const PlaylistDetail = lazy(
  () => import("./components/userlayout/PlaylistDetail"),
);

const ShortComments = lazy(
  () => import("./components/userlayout/ShortComments"),
);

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
            {/* =========================================================
                PUBLIC / AUTH ROUTES
            ========================================================= */}

            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login/*" element={<Login />} />

            <Route path="/register/*" element={<Register />} />

            <Route path="/auth/callback" element={<AuthCallback />} />

            {/* =========================================================
                USER APPLICATION LAYOUT
            ========================================================= */}

            <Route element={<UserLayout />}>
              <Route path="/home" element={<Home />} />

              <Route path="/profile" element={<Profile />} />

              <Route path="/watch/:id" element={<Watch />} />

              <Route path="/watch-later" element={<WatchLater />} />
              <Route path="/shorts" element={<ShortsFeed />} />
              <Route path="/playlists" element={<Playlists />} />
              <Route path="/help" element={<Help />} />
              <Route path="/playlists/:id" element={<PlaylistDetail />} />
              <Route path="/report-history" element={<ReportHistory />} />
              <Route path="/subscriptions" element={<Subscriptions />} />

              <Route path="/you" element={<You />} />

              <Route path="/history" element={<History />} />

              <Route path="/search" element={<Search />} />

              <Route path="/explore/:slug" element={<Explore />} />

              <Route path="/liked" element={<LikedVideos />} />

              <Route path="/settings" element={<Settings />} />

              <Route path="/feedback" element={<Feedback />} />

              <Route path="/upload" element={<Upload />} />
              <Route path="/channel/:id" element={<Channel />} />
              <Route path="/shorts/:id" element={<Shorts />} />

              <Route path="/shorts/:id/comments" element={<ShortComments />} />
            </Route>

            {/* =========================================================
                FALLBACK
            ========================================================= */}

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
FILE: client/src/axiosConfig.jsx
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
FILE: client/src/components/auth/AppAuthProvider.jsx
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
FILE: client/src/components/auth/AuthCallback.jsx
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
FILE: client/src/components/auth/YouTubeLogo.jsx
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
FILE: client/src/components/ErrorBoundary.jsx
===============================================================================

```jsx

import { Component } from "react";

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
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "48px 24px",
            backgroundColor: "var(--bg-main)",
          }}
        >
          <div style={{ maxWidth: "480px" }}>
            <div style={{ fontSize: "48px", marginBottom: "20px" }}>⚠️</div>
            <h1
              style={{
                fontSize: "1.75rem",
                fontWeight: "900",
                color: "var(--text-main)",
                marginBottom: "12px",
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "14px",
                lineHeight: 1.8,
                marginBottom: "12px",
              }}
            >
              An unexpected error occurred and has been logged.
            </p>
            {this.state.error && (
              <p
                style={{
                  fontFamily: "monospace",
                  fontSize: "12px",
                  color: "#ef4444",
                  backgroundColor: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  marginBottom: "24px",
                  textAlign: "left",
                  wordBreak: "break-all",
                }}
              >
                {this.state.error.message}
              </p>
            )}
            <div
              style={{ display: "flex", gap: "12px", justifyContent: "center" }}
            >
              <button
                onClick={() => this.setState({ hasError: false, error: null })}
                style={{
                  padding: "10px 24px",
                  borderRadius: "9px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "var(--primary)",
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Try Again
              </button>
              <a
                href="/"
                style={{
                  padding: "10px 24px",
                  borderRadius: "9px",
                  textDecoration: "none",
                  border: "1px solid var(--border)",
                  color: "var(--text-muted)",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Go Home
              </a>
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
FILE: client/src/components/guestlayout/Login.jsx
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
FILE: client/src/components/guestlayout/NotFound.jsx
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
FILE: client/src/components/guestlayout/Register.jsx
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
FILE: client/src/components/HeroSection.jsx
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
FILE: client/src/components/ui/avatar.jsx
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
FILE: client/src/components/ui/button.jsx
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
FILE: client/src/components/ui/card.jsx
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
FILE: client/src/components/ui/dropdown-menu.jsx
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
FILE: client/src/components/ui/input.jsx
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
FILE: client/src/components/ui/label.jsx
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
FILE: client/src/components/ui/scroll-area.jsx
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
FILE: client/src/components/ui/separator.jsx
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
FILE: client/src/components/ui/textarea.jsx
===============================================================================

```jsx
import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props} />
  );
}

export { Textarea }
```

===============================================================================
FILE: client/src/components/ui/tooltip.jsx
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
FILE: client/src/components/userlayout/Channel.jsx
===============================================================================

```jsx
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Camera,
  Check,
  Loader2,
  Play,
  Share2,
  UserPlus,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatSubscribers(count = 0) {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }

  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1)}K`;
  }

  return String(count);
}

function formatDate(date) {
  if (!date) return "";

  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);

  if (days <= 0) return "today";

  if (days === 1) return "1 day ago";

  if (days < 30) {
    return `${days} days ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ago`;
  }

  const years = Math.floor(months / 12);

  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

function Channel() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [channel, setChannel] = useState(null);

  const [videos, setVideos] = useState([]);

  const [subscribed, setSubscribed] = useState(false);

  const [subscriberCount, setSubscriberCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [videosLoading, setVideosLoading] = useState(true);

  const [error, setError] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  // Banner upload state
  const [uploadingBanner, setUploadingBanner] = useState(false);

  /*
   * ----------------------------------------------------
   * LOAD CHANNEL
   * ----------------------------------------------------
   */

  useEffect(() => {
    if (authLoading || !user || !id) {
      return;
    }

    const loadChannel = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get(`/subscriptions/${id}/status`);

        setChannel(data?.channel || null);

        setSubscribed(Boolean(data?.subscribed));

        setSubscriberCount(data?.subscriberCount || 0);
      } catch (err) {
        console.error("Get channel error:", err);

        setError(err.response?.data?.message || "Channel not found.");
      } finally {
        setLoading(false);
      }
    };

    loadChannel();
  }, [authLoading, user, id]);

  /*
   * ----------------------------------------------------
   * LOAD CHANNEL VIDEOS
   *
   * /videos already exists in your backend.
   * Filter videos belonging to this channel.
   * ----------------------------------------------------
   */

  useEffect(() => {
    if (authLoading || !user || !id) {
      return;
    }

    const loadVideos = async () => {
      try {
        setVideosLoading(true);

        const { data } = await API.get("/videos");

        const allVideos = Array.isArray(data) ? data : data?.videos || [];

        const channelVideos = allVideos.filter((video) => {
          const ownerId = video?.owner?._id || video?.owner;

          return String(ownerId) === String(id);
        });

        setVideos(channelVideos);
      } catch (err) {
        console.error("Get channel videos error:", err);

        setVideos([]);
      } finally {
        setVideosLoading(false);
      }
    };

    loadVideos();
  }, [authLoading, user, id]);

  /*
   * ----------------------------------------------------
   * SUBSCRIBE / UNSUBSCRIBE
   * ----------------------------------------------------
   */

  const handleSubscription = async () => {
    if (subscribing || !channel) {
      return;
    }

    if (String(user?._id) === String(id)) {
      return;
    }

    try {
      setSubscribing(true);

      if (subscribed) {
        await API.delete(`/subscriptions/${id}`);

        setSubscribed(false);

        setSubscriberCount((count) => Math.max(0, count - 1));
      } else {
        const { data } = await API.post(`/subscriptions/${id}`);

        setSubscribed(true);

        setSubscriberCount(data?.subscriberCount ?? subscriberCount + 1);
      }
    } catch (err) {
      console.error("Subscription error:", err);

      window.alert(
        err.response?.data?.message || "Failed to update subscription.",
      );
    } finally {
      setSubscribing(false);
    }
  };

  /*
   * ----------------------------------------------------
   * CHANNEL BANNER UPLOAD
   * ----------------------------------------------------
   */

  const handleBannerChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      window.alert("Banner must be JPG, PNG, or WEBP.");

      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      window.alert("Banner image must be smaller than 10MB.");

      event.target.value = "";
      return;
    }

    const formData = new FormData();

    formData.append("banner", file);

    try {
      setUploadingBanner(true);

      const { data } = await API.put("/auth/banner", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setChannel((currentChannel) => ({
        ...currentChannel,
        bannerImage: data?.user?.bannerImage || "",
        bannerImagePublicId: data?.user?.bannerImagePublicId || "",
      }));
    } catch (err) {
      console.error("Banner upload error:", err);

      window.alert(err.response?.data?.message || "Failed to upload banner.");
    } finally {
      setUploadingBanner(false);

      // Allows selecting the same file again
      event.target.value = "";
    }
  };

  /*
   * ----------------------------------------------------
   * AUTH
   * ----------------------------------------------------
   */

  if (authLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (!user) {
    navigate("/login", {
      replace: true,
    });

    return null;
  }

  /*
   * ----------------------------------------------------
   * LOADING
   * ----------------------------------------------------
   */

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  /*
   * ----------------------------------------------------
   * ERROR
   * ----------------------------------------------------
   */

  if (error || !channel) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-muted">
            <UserPlus className="size-9 text-muted-foreground" />
          </div>

          <h1 className="text-xl font-semibold">Channel not found</h1>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {error || "This channel doesn't exist or is no longer available."}
          </p>

          <Button
            className="mt-5 rounded-full"
            onClick={() => navigate("/home")}
          >
            Return to home
          </Button>
        </div>
      </main>
    );
  }

  const isOwnChannel = String(user?._id) === String(id);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 md:px-8">
        {/* =====================================================
            CHANNEL HEADER
        ===================================================== */}

        <section className="overflow-hidden rounded-2xl border border-border bg-background">
          {/* =================================================
              BANNER
          ================================================= */}

          <div className="group relative h-32 overflow-hidden bg-muted md:h-48">
            {channel.bannerImage ? (
              <img
                src={channel.bannerImage}
                alt={`${channel.name || "Channel"} banner`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-muted via-muted/70 to-muted" />
            )}

            {/* Banner upload button - only owner */}
            {isOwnChannel && (
              <>
                <label
                  htmlFor="channel-banner"
                  className="absolute right-4 top-4 flex cursor-pointer items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 hover:bg-black/80 group-hover:opacity-100"
                >
                  {uploadingBanner ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Camera className="size-4" />
                  )}

                  {uploadingBanner
                    ? "Uploading..."
                    : channel.bannerImage
                      ? "Change banner"
                      : "Upload banner"}
                </label>

                <input
                  id="channel-banner"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleBannerChange}
                  disabled={uploadingBanner}
                  className="hidden"
                />
              </>
            )}
          </div>

          {/* =================================================
              CHANNEL INFORMATION
          ================================================= */}

          <div className="px-5 pb-6 md:px-8">
            <div className="-mt-10 flex flex-col gap-5 sm:flex-row sm:items-end">
              <Avatar className="size-24 shrink-0 border-4 border-background md:size-32">
                <AvatarImage
                  src={channel.imageUrl || channel.profilePic}
                  alt={channel.name}
                />

                <AvatarFallback className="text-3xl">
                  {(channel.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1 pb-1">
                <h1 className="text-2xl font-bold md:text-3xl">
                  {channel.name || "Unknown channel"}
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                  @
                  {channel.name?.toLowerCase().replace(/\s+/g, "") || "channel"}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {formatSubscribers(subscriberCount)} subscribers
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                {!isOwnChannel && (
                  <Button
                    className="rounded-full"
                    variant={subscribed ? "secondary" : "default"}
                    disabled={subscribing}
                    onClick={handleSubscription}
                  >
                    {subscribing ? (
                      <Loader2 className="mr-2 size-4 animate-spin" />
                    ) : subscribed ? (
                      <Check className="mr-2 size-4" />
                    ) : (
                      <UserPlus className="mr-2 size-4" />
                    )}

                    {subscribed ? "Subscribed" : "Subscribe"}
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  onClick={() =>
                    navigator.clipboard?.writeText(window.location.href)
                  }
                >
                  <Share2 className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CHANNEL TABS
        ===================================================== */}

        <div className="mt-5 flex gap-6 overflow-x-auto border-b border-border">
          <button
            type="button"
            className="border-b-2 border-foreground px-1 py-3 text-sm font-semibold"
          >
            Home
          </button>

          <button
            type="button"
            className="px-1 py-3 text-sm text-muted-foreground hover:text-foreground"
          >
            Videos
          </button>

          <button
            type="button"
            className="px-1 py-3 text-sm text-muted-foreground hover:text-foreground"
          >
            Shorts
          </button>

          <button
            type="button"
            className="px-1 py-3 text-sm text-muted-foreground hover:text-foreground"
          >
            About
          </button>
        </div>

        {/* =====================================================
            VIDEOS
        ===================================================== */}

        <section className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Videos</h2>

            {videos.length > 0 && (
              <span className="text-sm text-muted-foreground">
                {videos.length} {videos.length === 1 ? "video" : "videos"}
              </span>
            )}
          </div>

          {videosLoading ? (
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({
                length: 8,
              }).map((_, index) => (
                <div key={index} className="space-y-3">
                  <div className="aspect-video animate-pulse rounded-xl bg-muted" />

                  <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />

                  <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
                </div>
              ))}
            </div>
          ) : videos.length === 0 ? (
            <div className="flex min-h-[35vh] flex-col items-center justify-center rounded-2xl border border-dashed border-border text-center">
              <Play className="mb-4 size-10 text-muted-foreground" />

              <h3 className="font-semibold">No videos yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                This channel hasn't uploaded any videos yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {videos.map((video) => (
                <article key={video._id} className="group min-w-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/watch/${video._id}`)}
                    className="relative block aspect-video w-full overflow-hidden rounded-xl bg-muted"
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
                        {String(Math.floor(video.duration % 60)).padStart(
                          2,
                          "0",
                        )}
                      </span>
                    )}
                  </button>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="line-clamp-2 text-left text-sm font-semibold leading-5"
                    >
                      {video.title}
                    </button>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatViews(video.views)} views ·{" "}
                      {formatDate(video.createdAt)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Channel;
```

===============================================================================
FILE: client/src/components/userlayout/Explore.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Loader2, Play, Search } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const formatViews = (views = 0) => {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
};

function Explore() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadCategory = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get(
          `/explore/categories/${encodeURIComponent(slug)}`,
        );

        setCategory(data.category || null);

        setVideos(Array.isArray(data.videos) ? data.videos : []);

        setShorts(Array.isArray(data.shorts) ? data.shorts : []);
      } catch (err) {
        console.error("Explore category error:", err);

        setError(err.response?.data?.message || "Failed to load category.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadCategory();
    }
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Search className="mx-auto mb-4 size-10 text-muted-foreground" />

          <h1 className="text-xl font-semibold">Category unavailable</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-8">
        <h1 className="text-2xl font-bold capitalize">
          {category?.name || slug}
        </h1>

        {/* Videos */}

        {videos.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-5 text-xl font-semibold">Videos</h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {videos.map((video) => {
                const owner = video.owner || {};

                return (
                  <article key={video._id} className="group">
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="relative block aspect-video w-full overflow-hidden rounded-xl bg-muted"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </button>

                    <div className="mt-3 flex gap-3">
                      <Avatar className="size-9 shrink-0">
                        <AvatarImage src={owner.imageUrl || owner.profilePic} />

                        <AvatarFallback>
                          {(owner.name || "U").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="line-clamp-2 text-left text-sm font-semibold"
                        >
                          {video.title}
                        </button>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {owner.name || "Unknown channel"}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {formatViews(video.views)} views
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts */}

        {shorts.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Play className="size-5 fill-current" />

              <h2 className="text-xl font-semibold">Shorts</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {shorts.map((short) => (
                <button
                  key={short._id}
                  type="button"
                  onClick={() => navigate(`/shorts/${short._id}`)}
                  className="group text-left"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl">
                    <img
                      src={short.thumbnailUrl}
                      alt={short.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
                      loading="lazy"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-12">
                      <p className="line-clamp-2 text-sm font-semibold text-white">
                        {short.title}
                      </p>

                      <p className="text-xs text-white/80">
                        {formatViews(short.views)} views
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {videos.length === 0 && shorts.length === 0 && (
          <div className="flex min-h-[50vh] items-center justify-center text-center">
            <div>
              <h2 className="text-xl font-semibold">No content yet</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                There are no videos or Shorts in this category.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Explore;
```

===============================================================================
FILE: client/src/components/userlayout/Feedback.jsx
===============================================================================

```jsx
import { useState } from "react";
import { ArrowLeft, Loader2, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

function Feedback() {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!feedback.trim()) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await API.post("/feedback", {
        message: feedback.trim(),
      });

      setFeedback("");
      setSubmitted(true);
    } catch (err) {
      console.error("Feedback submission error:", err);

      setError(err.response?.data?.message || "Failed to send feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 rounded-full"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h1 className="text-2xl font-semibold">Send feedback</h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Tell us what you think about YouTube or report something that could
            be improved.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-xl border border-border bg-muted/50 p-5">
              <h2 className="font-semibold">Thanks for your feedback</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your feedback has been submitted successfully.
              </p>

              <div className="mt-5 flex gap-3">
                <Button
                  className="rounded-full"
                  onClick={() => setSubmitted(false)}
                >
                  Send another
                </Button>

                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => navigate(-1)}
                >
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <Textarea
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                placeholder="Share your feedback..."
                className="min-h-40 resize-none"
                disabled={submitting}
              />

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button
                type="submit"
                disabled={!feedback.trim() || submitting}
                className="rounded-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 size-4" />
                    Send feedback
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default Feedback;
```

===============================================================================
FILE: client/src/components/userlayout/Header.jsx
===============================================================================

```jsx
import {
  EllipsisVertical,
  Flag,
  Menu,
  Mic,
  Moon,
  Search,
  Settings,
  Sun,
  UploadCloud,
  User,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAppAuth } from "../auth/AppAuthProvider";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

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

function YouTubeLogo() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/home")}
      className="flex shrink-0 items-center gap-1.5"
      aria-label="Home"
    >
      <span className="relative flex h-7 w-10 items-center justify-center rounded-[9px] bg-[#ff0000]">
        <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
      </span>

      <span className="text-xl font-bold tracking-[-0.7px]">YouTube</span>

      <span className="-mt-4 text-[9px] text-muted-foreground">IN</span>
    </button>
  );
}

function Header({ onMenuClick, searchValue, setSearchValue, theme, setTheme }) {
  const navigate = useNavigate();

  const { user } = useAppAuth();

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) {
      navigate("/search");
      return;
    }

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <TooltipProvider>
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-3 border-b border-border bg-background px-4">
        {/* MENU */}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full"
          onClick={onMenuClick}
        >
          <Menu className="size-6" />
        </Button>

        {/* LOGO */}
        <YouTubeLogo />

        {/* SEARCH */}
        <div className="mx-auto hidden w-full max-w-[650px] items-center md:flex">
          <form className="flex w-full" onSubmit={handleSearch}>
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

          <Tooltip>
            <TooltipTrigger
              type="button"
              className="ml-3 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Mic className="size-5" />
            </TooltipTrigger>

            <TooltipContent>Search with your voice</TooltipContent>
          </Tooltip>
        </div>

        {/* RIGHT SIDE */}
        <div className="ml-auto flex items-center gap-1">
          {/* MOBILE SEARCH */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => {
              if (searchValue.trim()) {
                navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
              } else {
                navigate("/search");
              }
            }}
          >
            <Search className="size-5" />
          </Button>

          {/* CREATE */}
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => navigate("/upload")}
          >
            <UploadCloud className="mr-2 size-5" />
            <span className="hidden sm:inline">Create</span>
          </Button>

          {/* MORE MENU */}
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

              <DropdownMenuItem onClick={() => navigate("/settings")}>
                <Settings className="mr-2 size-4" />
                Settings
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/report-history")}>
                <Flag className="mr-2 size-4" />
                Report history
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/help")}>
                Help
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/feedback")}>
                Send feedback
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* USER */}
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

                <DropdownMenuItem onClick={() => navigate("/settings")}>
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
    </TooltipProvider>
  );
}

export default Header;
```

===============================================================================
FILE: client/src/components/userlayout/Help.jsx
===============================================================================

```jsx
import {
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Search,
  Shield,
} from "lucide-react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

const FAQS = [
  {
    question: "How do I upload a video?",
    answer:
      "Open Create from the top-right corner and select Upload video. Add your video, title, description, thumbnail and category, then publish it.",
  },
  {
    question: "How do I upload a Short?",
    answer:
      "Open Create and choose the Short upload option. Select your vertical video and complete the upload details.",
  },
  {
    question: "How do I subscribe to a channel?",
    answer:
      "Open a channel or watch one of its videos and click the Subscribe button.",
  },
  {
    question: "Where can I see my subscriptions?",
    answer:
      "Your subscribed channels appear in the Subscriptions section of the left sidebar.",
  },
  {
    question: "How do I change my channel banner?",
    answer:
      "Open your channel page and hover over the banner. If it is your channel, the Change banner option will appear.",
  },
  {
    question: "Where can I find my liked videos?",
    answer: "Open the You section in the left sidebar and select Liked videos.",
  },
  {
    question: "How do I save a video for later?",
    answer:
      "Open the three-dot menu on a video and choose Save to Watch later.",
  },
  {
    question: "How do I report a problem?",
    answer:
      "Use Send feedback from the account menu or report the relevant content from its available options.",
  },
];

function Help() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = FAQS.filter((faq) => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return true;
    }

    return (
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query)
    );
  });

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 md:px-8">
        {/* HEADER */}

        <div className="text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-muted">
            <HelpCircle className="size-8" />
          </div>

          <h1 className="text-3xl font-bold">Help</h1>

          <p className="mt-2 text-muted-foreground">
            Find answers and learn how to use YouTube.
          </p>
        </div>

        {/* SEARCH */}

        <div className="mx-auto mt-8 flex max-w-2xl items-center rounded-full border border-border px-4">
          <Search className="size-5 shrink-0 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search help"
            className="border-0 shadow-none focus-visible:ring-0"
          />
        </div>

        {/* FAQ */}

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">
            Frequently asked questions
          </h2>

          <div className="overflow-hidden rounded-xl border border-border">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center">
                <Search className="mx-auto mb-3 size-8 text-muted-foreground" />

                <p className="font-medium">No results found</p>

                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search.
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    className="border-b border-border last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted"
                    >
                      <span className="font-medium">{faq.question}</span>

                      {isOpen ? (
                        <ChevronDown className="size-5 shrink-0" />
                      ) : (
                        <ChevronRight className="size-5 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-6 text-muted-foreground">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* QUICK LINKS */}

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">Quick links</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => navigate("/upload")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Upload videos</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Upload videos and Shorts to your channel.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/settings")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Account settings</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage your account and preferences.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/subscriptions")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Subscriptions</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage the channels you subscribe to.
              </p>
            </button>

            <button
              type="button"
              onClick={() => navigate("/feedback")}
              className="rounded-xl border border-border p-5 text-left hover:bg-muted"
            >
              <h3 className="font-semibold">Send feedback</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Tell us about a problem or suggest an improvement.
              </p>
            </button>
          </div>
        </section>

        {/* SAFETY */}

        <section className="mt-10 rounded-xl border border-border p-5">
          <div className="flex gap-4">
            <Shield className="size-6 shrink-0" />

            <div>
              <h2 className="font-semibold">Safety and privacy</h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Keep your account secure and use the available reporting tools
                when you encounter inappropriate content.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => navigate("/home")}
          >
            Back to YouTube
          </Button>
        </div>
      </div>
    </main>
  );
}

export default Help;
```

===============================================================================
FILE: client/src/components/userlayout/History.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Clock3, EllipsisVertical, Loader2, Play, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatWatchedAt(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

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

  return `${Math.floor(months / 12)} year${
    Math.floor(months / 12) === 1 ? "" : "s"
  } ago`;
}

function formatDuration(seconds = 0) {
  if (!seconds) return "";

  const total = Math.floor(Number(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(secs).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function History() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);

  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadHistory = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await API.get("/history");

        setVideos(Array.isArray(data.videos) ? data.videos : []);

        setShorts(Array.isArray(data.shorts) ? data.shorts : []);
      } catch (err) {
        console.error("Get history error:", err);

        setError(
          err.response?.data?.message || "Failed to load watch history.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [authLoading, user, navigate]);

  const removeVideo = async (videoId) => {
    try {
      await API.delete(`/history/videos/${videoId}`);

      setVideos((current) => current.filter((video) => video._id !== videoId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove video history error:", err);

      window.alert(
        err.response?.data?.message || "Failed to remove video from history.",
      );
    }
  };

  const removeShort = async (shortId) => {
    try {
      await API.delete(`/history/shorts/${shortId}`);

      setShorts((current) => current.filter((short) => short._id !== shortId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove short history error:", err);

      window.alert(
        err.response?.data?.message || "Failed to remove Short from history.",
      );
    }
  };

  const clearHistory = async () => {
    if (clearing) return;

    const confirmed = window.confirm("Clear your entire watch history?");

    if (!confirmed) return;

    setClearing(true);

    try {
      await API.delete("/history");

      setVideos([]);
      setShorts([]);
    } catch (err) {
      console.error("Clear history error:", err);

      window.alert(
        err.response?.data?.message || "Failed to clear watch history.",
      );
    } finally {
      setClearing(false);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
          <Clock3 className="mb-4 size-12 text-muted-foreground" />

          <h1 className="text-xl font-semibold">Unable to load history</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>

          <Button
            className="mt-5 rounded-full"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
        </div>
      </main>
    );
  }

  const totalItems = videos.length + shorts.length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-7 md:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <Clock3 className="size-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Watch history</h1>

              <p className="text-sm text-muted-foreground">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
            </div>
          </div>

          {totalItems > 0 && (
            <Button
              variant="outline"
              className="rounded-full"
              onClick={clearHistory}
              disabled={clearing}
            >
              <Trash2 className="mr-2 size-4" />

              {clearing ? "Clearing..." : "Clear all watch history"}
            </Button>
          )}
        </div>

        {/* Empty state */}
        {totalItems === 0 && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <Clock3 className="mb-5 size-16 text-muted-foreground" />

            <h2 className="text-xl font-semibold">
              Your watch history is empty
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Videos and Shorts that you watch will appear here.
            </p>

            <Button className="mt-5 rounded-full" onClick={() => navigate("/")}>
              Browse videos
            </Button>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <section>
            <h2 className="mb-5 text-lg font-semibold">Videos</h2>

            <div className="space-y-4">
              {videos.map((video) => {
                const owner = video.owner || {};

                return (
                  <article
                    key={video._id}
                    className="group flex gap-4 rounded-xl p-2 transition-colors hover:bg-muted/50"
                  >
                    {/* Thumbnail */}
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="relative aspect-video w-[200px] shrink-0 overflow-hidden rounded-lg bg-muted sm:w-[260px] md:w-[300px]"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />

                      {video.duration > 0 && (
                        <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-xs font-medium text-white">
                          {formatDuration(video.duration)}
                        </span>
                      )}
                    </button>

                    {/* Content */}
                    <div className="min-w-0 flex-1 py-1">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="line-clamp-2 text-left text-base font-semibold leading-6"
                        >
                          {video.title}
                        </button>

                        <div className="relative ml-auto shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenu((current) =>
                                current === video._id ? null : video._id,
                              )
                            }
                            className="flex size-8 items-center justify-center rounded-full hover:bg-muted"
                          >
                            <EllipsisVertical className="size-4" />
                          </button>

                          {openMenu === video._id && (
                            <div className="absolute right-0 top-9 z-30 w-52 rounded-xl border border-border bg-popover p-1 shadow-lg">
                              <button
                                type="button"
                                onClick={() => removeVideo(video._id)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-muted"
                              >
                                <Trash2 className="size-4" />
                                Remove from history
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/channel/${owner._id}`)}
                        className="mt-2 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <Avatar className="size-6">
                          <AvatarImage
                            src={owner.imageUrl || owner.profilePic}
                          />

                          <AvatarFallback>
                            {(owner.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        {owner.name || "Unknown channel"}
                      </button>

                      <p className="mt-2 text-xs text-muted-foreground">
                        {formatViews(video.views)} views
                        {" · "}
                        Watched {formatWatchedAt(video.watchedAt)}
                      </p>

                      {video.description && (
                        <p className="mt-2 hidden line-clamp-2 text-sm text-muted-foreground md:block">
                          {video.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts */}
        {shorts.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Play className="size-5 fill-current" />

              <h2 className="text-lg font-semibold">Shorts</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {shorts.map((short) => (
                <article key={short._id} className="group relative">
                  <button
                    type="button"
                    onClick={() => navigate(`/shorts/${short._id}`)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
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
                      Watched {formatWatchedAt(short.watchedAt)}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeShort(short._id)}
                    className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    title="Remove from history"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default History;
```

===============================================================================
FILE: client/src/components/userlayout/Home.jsx
===============================================================================

```jsx
import { useEffect, useMemo, useState } from "react";

import {
  Clock3,
  EllipsisVertical,
  Gamepad2,
  Library,
  ListVideo,
  Newspaper,
  Play,
  Search,
  ShoppingBag,
  ThumbsUp,
  Tv,
  Video,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";

import { useAppAuth } from "../auth/AppAuthProvider";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const DEFAULT_CATEGORIES = [
  {
    name: "Shopping",
    icon: ShoppingBag,
  },
  {
    name: "Music",
    icon: Play,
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

  if (seconds < 60) {
    return "just now";
  }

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

function VideoCard({ video, user, onWatchLater, onDelete, onLike }) {
  const navigate = useNavigate();

  const owner = video.owner || {};

  const isOwner = user?._id && owner?._id && user._id === owner._id;

  return (
    <article className="group min-w-0">
      <button
        type="button"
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
              type="button"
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
            type="button"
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

  if (!shorts.length) {
    return null;
  }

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
            type="button"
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

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...DEFAULT_CATEGORIES.map((item) => item.name)],
    [],
  );

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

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

    if (!confirmed) {
      return;
    }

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
    navigate("/login", {
      replace: true,
    });

    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* CATEGORY BAR */}
      <div className="sticky top-16 z-30 overflow-x-auto border-b border-border bg-background px-4 py-3 sm:px-6">
        <div className="flex min-w-max gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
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

      {/* CONTENT */}
      <div className="px-4 py-6 sm:px-6 xl:px-8">
        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({
              length: 8,
            }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="aspect-video animate-pulse rounded-xl bg-muted" />

                <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />

                <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
            <Video className="mb-4 size-10 text-muted-foreground" />

            <h2 className="text-lg font-semibold">Something went wrong</h2>

            <p className="mt-1 text-sm text-muted-foreground">{error}</p>

            <Button className="mt-5" onClick={() => window.location.reload()}>
              Try again
            </Button>
          </div>
        )}

        {/* EMPTY */}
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
                Start watching videos to help us build a feed of videos you'll
                love.
              </p>
            </div>
          )}

        {/* VIDEOS */}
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

        {/* SHORTS */}
        {!loading && !error && <ShortsSection shorts={shorts} />}
      </div>
    </div>
  );
}

export default Home;
```

===============================================================================
FILE: client/src/components/userlayout/LikedVideos.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  Loader2,
  Play,
  ThumbsUp,
  Clock3,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatDate(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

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
}

function formatDuration(seconds = 0) {
  if (!seconds) return "";

  const total = Math.floor(Number(seconds));

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(secs).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function LikedVideos() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadLikedContent = async () => {
      setLoading(true);
      setError("");

      try {
        const [videosResponse, shortsResponse] = await Promise.all([
          API.get("/likes/videos"),
          API.get("/likes/shorts"),
        ]);

        setVideos(
          Array.isArray(videosResponse.data?.videos)
            ? videosResponse.data.videos
            : [],
        );

        setShorts(
          Array.isArray(shortsResponse.data?.shorts)
            ? shortsResponse.data.shorts
            : [],
        );
      } catch (err) {
        console.error("Get liked content error:", err);

        setError(err.response?.data?.message || "Failed to load liked videos.");
      } finally {
        setLoading(false);
      }
    };

    loadLikedContent();
  }, [authLoading, user, navigate]);

  const removeVideo = async (videoId) => {
    try {
      await API.delete(`/likes/videos/${videoId}`);

      setVideos((current) => current.filter((video) => video._id !== videoId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove liked video error:", err);

      window.alert(
        err.response?.data?.message ||
          "Failed to remove video from liked videos.",
      );
    }
  };

  const removeShort = async (shortId) => {
    try {
      await API.delete(`/likes/shorts/${shortId}`);

      setShorts((current) => current.filter((short) => short._id !== shortId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove liked short error:", err);

      window.alert(
        err.response?.data?.message ||
          "Failed to remove Short from liked videos.",
      );
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <ThumbsUp className="mb-4 size-12 text-muted-foreground" />

          <h1 className="text-xl font-semibold">{error}</h1>

          <Button
            type="button"
            className="mt-5 rounded-full"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
        </div>
      </main>
    );
  }

  const totalLiked = videos.length + shorts.length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8">
        {/* Header */}
        <section className="mb-8">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted">
              <ThumbsUp className="size-7" />
            </div>

            <div>
              <h1 className="text-2xl font-semibold">Liked videos</h1>

              <p className="mt-1 text-sm text-muted-foreground">
                {totalLiked} {totalLiked === 1 ? "video" : "videos"}
              </p>
            </div>
          </div>
        </section>

        {/* Videos */}
        {videos.length > 0 && (
          <section>
            <h2 className="mb-5 text-xl font-semibold">Videos</h2>

            <div className="space-y-6">
              {videos.map((video) => {
                const owner = video.owner || {};

                return (
                  <article key={video._id} className="group flex gap-4">
                    {/* Thumbnail */}
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="relative block aspect-video w-[280px] shrink-0 overflow-hidden rounded-xl bg-muted text-left sm:w-[360px] lg:w-[420px]"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />

                      {video.duration > 0 && (
                        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
                          {formatDuration(video.duration)}
                        </span>
                      )}
                    </button>

                    {/* Content */}
                    <div className="min-w-0 flex-1 py-1">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="line-clamp-2 text-left text-base font-semibold leading-6 hover:text-foreground"
                        >
                          {video.title}
                        </button>

                        {/* Three dots */}
                        <div className="relative ml-auto shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenu((current) =>
                                current === video._id ? null : video._id,
                              )
                            }
                            className="flex size-8 items-center justify-center rounded-full hover:bg-muted"
                          >
                            <EllipsisVertical className="size-5" />
                          </button>

                          {openMenu === video._id && (
                            <div className="absolute right-0 top-9 z-30 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg">
                              <button
                                type="button"
                                onClick={() => removeVideo(video._id)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
                              >
                                <Trash2 className="size-4" />
                                Remove from liked videos
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenu(null);
                                  navigate(`/watch/${video._id}`);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
                              >
                                <Play className="size-4" />
                                Watch
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenu(null);
                                  navigate("/watch-later");
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
                              >
                                <Clock3 className="size-4" />
                                Go to Watch later
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Channel */}
                      <button
                        type="button"
                        onClick={() => navigate(`/channel/${owner._id}`)}
                        className="mt-3 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <Avatar className="size-7">
                          <AvatarImage
                            src={owner.imageUrl || owner.profilePic}
                          />

                          <AvatarFallback>
                            {(owner.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <span className="truncate">
                          {owner.name || "Unknown channel"}
                        </span>
                      </button>

                      {/* Metadata */}
                      <p className="mt-2 text-xs text-muted-foreground">
                        {formatViews(video.views)} views
                        {" · "}
                        {formatDate(video.createdAt)}
                      </p>

                      {video.description && (
                        <p className="mt-2 line-clamp-2 hidden text-sm text-muted-foreground md:block">
                          {video.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts */}
        {shorts.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Play className="size-5 fill-current" />

              <h2 className="text-xl font-semibold">Shorts</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
              {shorts.map((short) => (
                <article key={short._id} className="group relative">
                  <button
                    type="button"
                    onClick={() => navigate(`/shorts/${short._id}`)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                      <img
                        src={short.thumbnailUrl}
                        alt={short.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 pt-16">
                        <p className="line-clamp-2 text-sm font-medium text-white">
                          {short.title}
                        </p>

                        <p className="mt-1 text-xs text-white/80">
                          {formatViews(short.views)} views
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Shorts menu */}
                  <div className="absolute right-2 top-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();

                        setOpenMenu((current) =>
                          current === `short-${short._id}`
                            ? null
                            : `short-${short._id}`,
                        );
                      }}
                      className="flex size-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black/90"
                    >
                      <EllipsisVertical className="size-4" />
                    </button>

                    {openMenu === `short-${short._id}` && (
                      <div className="absolute right-0 top-9 z-30 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg">
                        <button
                          type="button"
                          onClick={() => removeShort(short._id)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
                        >
                          <Trash2 className="size-4" />
                          Remove from liked videos
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(`/shorts/${short._id}`);
                          }}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
                        >
                          <Play className="size-4" />
                          Watch
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Empty */}
        {videos.length === 0 && shorts.length === 0 && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-muted">
              <ThumbsUp className="size-9 text-muted-foreground" />
            </div>

            <h2 className="text-2xl font-semibold">No liked videos yet</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Videos and Shorts you like will appear here.
            </p>

            <Button
              type="button"
              className="mt-5 rounded-full"
              onClick={() => navigate("/home")}
            >
              Explore videos
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

export default LikedVideos;
```

===============================================================================
FILE: client/src/components/userlayout/NotificationBell.jsx
===============================================================================

```jsx
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Check,
  MessageCircle,
  ThumbsUp,
  UserPlus,
  MoreVertical,
  Trash2,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatNotificationDate(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d`;
  }

  return new Date(date).toLocaleDateString();
}

function getNotificationIcon(type) {
  switch (type) {
    case "subscribe":
      return UserPlus;

    case "comment":
      return MessageCircle;

    case "like":
      return ThumbsUp;

    default:
      return Bell;
  }
}

function NotificationBell() {
  const navigate = useNavigate();

  const containerRef = useRef(null);

  const [open, setOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(false);

  const [actionLoading, setActionLoading] = useState(null);

  // ─────────────────────────────────────────────
  // LOAD UNREAD COUNT
  // ─────────────────────────────────────────────

  const loadUnreadCount = async () => {
    try {
      const { data } = await API.get("/notifications/unread-count");

      setUnreadCount(Number(data.unreadCount || 0));
    } catch (err) {
      console.error("Notification count error:", err);
    }
  };

  // ─────────────────────────────────────────────
  // LOAD NOTIFICATIONS
  // ─────────────────────────────────────────────

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const { data } = await API.get("/notifications");

      setNotifications(
        Array.isArray(data.notifications) ? data.notifications : [],
      );

      setUnreadCount(Number(data.unreadCount || 0));
    } catch (err) {
      console.error("Notifications error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────
  // INITIAL COUNT
  // ─────────────────────────────────────────────

  useEffect(() => {
    loadUnreadCount();

    const interval = setInterval(loadUnreadCount, 30000);

    return () => clearInterval(interval);
  }, []);

  // ─────────────────────────────────────────────
  // CLOSE WHEN CLICKING OUTSIDE
  // ─────────────────────────────────────────────

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ─────────────────────────────────────────────
  // TOGGLE
  // ─────────────────────────────────────────────

  const toggleNotifications = () => {
    const nextState = !open;

    setOpen(nextState);

    if (nextState) {
      loadNotifications();
    }
  };

  // ─────────────────────────────────────────────
  // MARK ONE READ
  // ─────────────────────────────────────────────

  const markAsRead = async (notification) => {
    if (notification.isRead) {
      return;
    }

    try {
      setActionLoading(notification._id);

      await API.put(`/notifications/${notification._id}/read`);

      setNotifications((current) =>
        current.map((item) =>
          item._id === notification._id
            ? {
                ...item,
                isRead: true,
              }
            : item,
        ),
      );

      setUnreadCount((current) => Math.max(0, current - 1));
    } catch (err) {
      console.error("Mark notification read error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // MARK ALL READ
  // ─────────────────────────────────────────────

  const markAllAsRead = async () => {
    if (unreadCount === 0) {
      return;
    }

    try {
      setActionLoading("all");

      await API.put("/notifications/read-all");

      setNotifications((current) =>
        current.map((item) => ({
          ...item,
          isRead: true,
        })),
      );

      setUnreadCount(0);
    } catch (err) {
      console.error("Mark all notifications read error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // DELETE ONE
  // ─────────────────────────────────────────────

  const deleteNotification = async (notificationId) => {
    try {
      setActionLoading(`delete-${notificationId}`);

      const notification = notifications.find(
        (item) => item._id === notificationId,
      );

      await API.delete(`/notifications/${notificationId}`);

      setNotifications((current) =>
        current.filter((item) => item._id !== notificationId),
      );

      if (notification && !notification.isRead) {
        setUnreadCount((current) => Math.max(0, current - 1));
      }
    } catch (err) {
      console.error("Delete notification error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // OPEN RELATED CONTENT
  // ─────────────────────────────────────────────

  const openNotification = async (notification) => {
    await markAsRead(notification);

    setOpen(false);

    if (notification.video?._id) {
      navigate(`/watch/${notification.video._id}`);

      return;
    }

    if (notification.short?._id) {
      navigate(`/shorts/${notification.short._id}`);

      return;
    }

    if (notification.type === "subscribe" && notification.sender?._id) {
      navigate(`/channel/${notification.sender._id}`);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Bell */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={toggleNotifications}
        className="relative rounded-full"
        aria-label="Notifications"
      >
        <Bell className="size-5" />

        {unreadCount > 0 && (
          <span className="absolute right-0.5 top-0.5 flex min-w-4.5 h-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-12 z-[100] w-[380px] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="font-semibold">Notifications</h2>

              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">
                  {unreadCount} unread
                </p>
              )}
            </div>

            {unreadCount > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                disabled={actionLoading === "all"}
                className="rounded-full text-xs"
              >
                {actionLoading === "all" ? (
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                ) : (
                  <CheckCheck className="mr-1.5 size-3.5" />
                )}
                Mark all as read
              </Button>
            )}
          </div>

          {/* Content */}
          <div className="max-h-[520px] overflow-y-auto">
            {loading ? (
              <div className="flex min-h-[220px] items-center justify-center">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
                  <Bell className="size-6 text-muted-foreground" />
                </div>

                <h3 className="font-semibold">No notifications</h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  Your notifications will appear here.
                </p>
              </div>
            ) : (
              <div>
                {notifications.map((notification) => {
                  const Icon = getNotificationIcon(notification.type);

                  const sender = notification.sender;

                  const isDeleting =
                    actionLoading === `delete-${notification._id}`;

                  return (
                    <div
                      key={notification._id}
                      className={`group relative flex gap-3 px-4 py-3 transition-colors hover:bg-muted ${
                        !notification.isRead ? "bg-muted/50" : ""
                      }`}
                    >
                      {/* Notification icon */}
                      <button
                        type="button"
                        onClick={() => openNotification(notification)}
                        className="shrink-0"
                      >
                        <Avatar className="size-10">
                          <AvatarImage
                            src={sender?.imageUrl || sender?.profilePic}
                            alt={sender?.name || "User"}
                          />

                          <AvatarFallback>
                            {(sender?.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </button>

                      {/* Text */}
                      <button
                        type="button"
                        onClick={() => openNotification(notification)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-start gap-2">
                          <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                          <p className="line-clamp-3 text-sm leading-5">
                            {notification.message}
                          </p>
                        </div>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatNotificationDate(notification.createdAt)}
                        </p>
                      </button>

                      {/* Unread dot */}
                      {!notification.isRead && (
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-blue-600" />
                      )}

                      {/* Menu */}
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();

                            setActionLoading(
                              actionLoading === `menu-${notification._id}`
                                ? null
                                : `menu-${notification._id}`,
                            );
                          }}
                          className="flex size-8 items-center justify-center rounded-full opacity-0 hover:bg-background group-hover:opacity-100"
                        >
                          <MoreVertical className="size-4" />
                        </button>

                        {actionLoading === `menu-${notification._id}` && (
                          <div className="absolute right-0 top-9 z-50 w-48 rounded-xl border border-border bg-popover p-1 shadow-lg">
                            {!notification.isRead && (
                              <button
                                type="button"
                                onClick={() => markAsRead(notification)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                              >
                                <Check className="size-4" />
                                Mark as read
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() =>
                                deleteNotification(notification._id)
                              }
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                            >
                              {isDeleting ? (
                                <Loader2 className="size-4 animate-spin" />
                              ) : (
                                <Trash2 className="size-4" />
                              )}
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
```

===============================================================================
FILE: client/src/components/userlayout/PlaylistDetail.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  EllipsisVertical,
  Loader2,
  ListVideo,
  Trash2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatDate(date) {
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

  return value.toLocaleDateString();
}

function PlaylistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadPlaylist = async () => {
      try {
        const { data } = await API.get(`/playlists/${id}`);

        setPlaylist(data);
      } catch (err) {
        console.error("Get playlist error:", err);

        setError(err.response?.data?.message || "Failed to load playlist.");
      } finally {
        setLoading(false);
      }
    };

    loadPlaylist();
  }, [id, authLoading, user, navigate]);

  const removeVideo = async (videoId) => {
    try {
      await API.delete(`/playlists/${playlist._id}/videos/${videoId}`);

      setPlaylist((current) => ({
        ...current,
        videos: current.videos.filter((video) => video._id !== videoId),
      }));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove video error:", err);

      window.alert(err.response?.data?.message || "Failed to remove video.");
    }
  };

  const removeShort = async (shortId) => {
    try {
      await API.delete(`/playlists/${playlist._id}/shorts/${shortId}`);

      setPlaylist((current) => ({
        ...current,
        shorts: current.shorts.filter((short) => short._id !== shortId),
      }));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove short error:", err);

      window.alert(err.response?.data?.message || "Failed to remove short.");
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error || !playlist) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
          <ListVideo className="mb-4 size-12 text-muted-foreground" />

          <h1 className="text-xl font-semibold">
            {error || "Playlist not found"}
          </h1>

          <Button
            className="mt-5 rounded-full"
            onClick={() => navigate("/playlists")}
          >
            Back to playlists
          </Button>
        </div>
      </main>
    );
  }

  const videos = playlist.videos || [];
  const shorts = playlist.shorts || [];

  const totalItems = videos.length + shorts.length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-8">
        <button
          type="button"
          onClick={() => navigate("/playlists")}
          className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium hover:bg-muted"
        >
          <ArrowLeft className="size-4" />
          Playlists
        </button>

        {/* Playlist header */}
        <section className="mb-8 rounded-2xl bg-muted/50 p-5 md:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex size-32 shrink-0 items-center justify-center rounded-xl bg-muted md:size-44">
              <ListVideo className="size-16 text-muted-foreground" />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold md:text-3xl">
                {playlist.name}
              </h1>

              <div className="mt-2 flex items-center gap-2">
                <Avatar className="size-7">
                  <AvatarImage
                    src={playlist.owner?.imageUrl || playlist.owner?.profilePic}
                  />

                  <AvatarFallback>
                    {(playlist.owner?.name || "U").charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <span className="text-sm font-medium">
                  {playlist.owner?.name || "You"}
                </span>
              </div>

              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                {playlist.description || "No description"}
              </p>

              <p className="mt-3 text-sm font-medium">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
        </section>

        {/* Empty */}
        {totalItems === 0 && (
          <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
            <ListVideo className="mb-4 size-12 text-muted-foreground" />

            <h2 className="text-xl font-semibold">This playlist is empty</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Add videos or Shorts to this playlist.
            </p>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <section>
            <h2 className="mb-5 text-lg font-semibold">Videos</h2>

            <div className="space-y-3">
              {videos.map((video, index) => {
                const owner = video.owner || {};

                return (
                  <article
                    key={video._id}
                    className="group flex gap-4 rounded-xl p-2 hover:bg-muted/50"
                  >
                    <span className="hidden w-5 items-center justify-center text-sm text-muted-foreground sm:flex">
                      {index + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="relative aspect-video w-44 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-56 md:w-64"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => navigate(`/watch/${video._id}`)}
                        className="line-clamp-2 text-left text-base font-semibold"
                      >
                        {video.title}
                      </button>

                      <p className="mt-2 text-sm text-muted-foreground">
                        {owner.name || "Unknown channel"}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatViews(video.views)} views
                        {" · "}
                        {formatDate(video.createdAt)}
                      </p>
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((current) =>
                            current === video._id ? null : video._id,
                          )
                        }
                        className="flex size-9 items-center justify-center rounded-full hover:bg-muted"
                      >
                        <EllipsisVertical className="size-4" />
                      </button>

                      {openMenu === video._id && (
                        <div className="absolute right-0 top-10 z-30 w-48 rounded-xl border border-border bg-popover p-1 shadow-lg">
                          <button
                            type="button"
                            onClick={() => removeVideo(video._id)}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-muted"
                          >
                            <Trash2 className="size-4" />
                            Remove from playlist
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts */}
        {shorts.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-5 text-lg font-semibold">Shorts</h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {shorts.map((short) => (
                <article key={short._id} className="group relative">
                  <button
                    type="button"
                    onClick={() => navigate(`/shorts/${short._id}`)}
                    className="w-full text-left"
                  >
                    <div className="aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                      <img
                        src={short.thumbnailUrl}
                        alt={short.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm font-semibold">
                      {short.title}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeShort(short._id)}
                    className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default PlaylistDetail;
```

===============================================================================
FILE: client/src/components/userlayout/Playlists.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  ListVideo,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";

function Playlists() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadPlaylists = async () => {
      try {
        const { data } = await API.get("/playlists");

        setPlaylists(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Get playlists error:", err);

        setError(err.response?.data?.message || "Failed to load playlists.");
      } finally {
        setLoading(false);
      }
    };

    loadPlaylists();
  }, [authLoading, user, navigate]);

  const createPlaylist = async (event) => {
    event.preventDefault();

    if (!name.trim() || creating) return;

    setCreating(true);

    try {
      const { data } = await API.post("/playlists", {
        name: name.trim(),
        description: description.trim(),
      });

      if (data.playlist) {
        setPlaylists((current) => [data.playlist, ...current]);
      }

      setName("");
      setDescription("");
      setShowCreate(false);
    } catch (err) {
      console.error("Create playlist error:", err);

      window.alert(err.response?.data?.message || "Failed to create playlist.");
    } finally {
      setCreating(false);
    }
  };

  const deletePlaylist = async (playlistId) => {
    const confirmed = window.confirm("Delete this playlist?");

    if (!confirmed) return;

    try {
      await API.delete(`/playlists/${playlistId}`);

      setPlaylists((current) =>
        current.filter((playlist) => playlist._id !== playlistId),
      );

      setOpenMenu(null);
    } catch (err) {
      console.error("Delete playlist error:", err);

      window.alert(err.response?.data?.message || "Failed to delete playlist.");
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-8 md:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <ListVideo className="size-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Playlists</h1>

              <p className="text-sm text-muted-foreground">Your playlists</p>
            </div>
          </div>

          <Button onClick={() => setShowCreate(true)} className="rounded-full">
            <Plus className="mr-2 size-4" />
            Create playlist
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Create form */}
        {showCreate && (
          <div className="mb-8 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-lg font-semibold">Create playlist</h2>

            <form onSubmit={createPlaylist} className="space-y-4">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Playlist name"
                autoFocus
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-foreground"
              />

              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Description (optional)"
                rows={3}
                className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-foreground"
              />

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setShowCreate(false);
                    setName("");
                    setDescription("");
                  }}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={creating || !name.trim()}>
                  {creating ? "Creating..." : "Create"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Empty */}
        {playlists.length === 0 && !showCreate && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <ListVideo className="mb-5 size-14 text-muted-foreground" />

            <h2 className="text-xl font-semibold">No playlists yet</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Create playlists to organize videos and Shorts you want to watch.
            </p>

            <Button
              className="mt-5 rounded-full"
              onClick={() => setShowCreate(true)}
            >
              <Plus className="mr-2 size-4" />
              Create playlist
            </Button>
          </div>
        )}

        {/* Playlist cards */}
        {playlists.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {playlists.map((playlist) => (
              <article key={playlist._id} className="group relative">
                <button
                  type="button"
                  onClick={() => navigate(`/playlists/${playlist._id}`)}
                  className="block w-full text-left"
                >
                  {/* Playlist thumbnail */}
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ListVideo className="size-14 text-muted-foreground transition-transform group-hover:scale-110" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                      <div className="flex items-center gap-2 text-sm font-medium text-white">
                        <ListVideo className="size-4" />
                        {playlist.videos?.length || 0} videos
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-3 line-clamp-2 text-base font-semibold">
                    {playlist.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {playlist.description || "No description"}
                  </p>
                </button>

                {/* Menu */}
                <div className="absolute right-1 top-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((current) =>
                        current === playlist._id ? null : playlist._id,
                      )
                    }
                    className="flex size-9 items-center justify-center rounded-full bg-background/90 opacity-0 shadow-sm transition-opacity hover:bg-muted group-hover:opacity-100"
                  >
                    <EllipsisVertical className="size-4" />
                  </button>

                  {openMenu === playlist._id && (
                    <div className="absolute right-0 top-10 z-30 w-44 rounded-xl border border-border bg-popover p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => deletePlaylist(playlist._id)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-muted"
                      >
                        <Trash2 className="size-4" />
                        Delete playlist
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Playlists;
```

===============================================================================
FILE: client/src/components/userlayout/Profile.jsx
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
FILE: client/src/components/userlayout/ReportDialog.jsx
===============================================================================

```jsx
import { CheckCircle2, Flag, Loader2, X } from "lucide-react";

import { useState } from "react";

import API from "../../axiosConfig";

import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

const REPORT_REASONS = [
  {
    value: "sexual_content",
    label: "Sexual content",
  },
  {
    value: "violent_or_repulsive",
    label: "Violent or repulsive content",
  },
  {
    value: "hateful_or_abusive",
    label: "Hateful or abusive content",
  },
  {
    value: "harmful_or_dangerous",
    label: "Harmful or dangerous acts",
  },
  {
    value: "spam_or_misleading",
    label: "Spam or misleading",
  },
  {
    value: "copyright",
    label: "Copyright",
  },
  {
    value: "other",
    label: "Other",
  },
];

function ReportDialog({ open, onClose, targetType, targetId, targetTitle }) {
  const [reason, setReason] = useState("");

  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  if (!open) {
    return null;
  }

  const handleClose = () => {
    if (submitting) {
      return;
    }

    setReason("");
    setDescription("");
    setError("");
    setSubmitted(false);

    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!reason) {
      setError("Please select a reason.");

      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await API.post("/reports", {
        targetType,
        targetId,
        reason,
        description: description.trim(),
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Report submission error:", err);

      setError(err.response?.data?.message || "Failed to submit report.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-background shadow-2xl">
        {/* HEADER */}

        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <Flag className="size-5" />

            <h2 className="font-semibold">Report</h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            className="rounded-full p-2 hover:bg-muted"
          >
            <X className="size-5" />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <CheckCircle2 className="mx-auto size-12 text-green-500" />

            <h3 className="mt-4 text-lg font-semibold">Report submitted</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Thanks for helping keep the community safe.
            </p>

            <Button className="mt-6 rounded-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            {targetTitle && (
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Reporting
                </p>

                <p className="mt-1 line-clamp-2 text-sm font-medium">
                  {targetTitle}
                </p>
              </div>
            )}

            <div>
              <p className="mb-3 text-sm font-medium">
                Why are you reporting this?
              </p>

              <div className="space-y-1">
                {REPORT_REASONS.map((item) => (
                  <label
                    key={item.value}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 hover:bg-muted"
                  >
                    <input
                      type="radio"
                      name="report-reason"
                      value={item.value}
                      checked={reason === item.value}
                      onChange={() => setReason(item.value)}
                      className="size-4"
                    />

                    <span className="text-sm">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">
                Additional details
                <span className="ml-1 font-normal text-muted-foreground">
                  (optional)
                </span>
              </p>

              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={1000}
                placeholder="Tell us more..."
                className="min-h-24 resize-none"
              />

              <p className="mt-1 text-right text-xs text-muted-foreground">
                {description.length}/1000
              </p>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={handleClose}
                disabled={submitting}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="rounded-full"
                disabled={!reason || submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Reporting...
                  </>
                ) : (
                  "Report"
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ReportDialog;
```

===============================================================================
FILE: client/src/components/userlayout/ReportHistory.jsx
===============================================================================

```jsx
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Flag,
  Loader2,
  XCircle,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusIcon(status) {
  switch (status) {
    case "resolved":
      return <CheckCircle2 className="size-5 text-green-500" />;

    case "rejected":
      return <XCircle className="size-5 text-red-500" />;

    case "reviewing":
      return <AlertCircle className="size-5 text-yellow-500" />;

    default:
      return <Clock3 className="size-5 text-muted-foreground" />;
  }
}

function getStatusLabel(status) {
  switch (status) {
    case "resolved":
      return "Resolved";

    case "rejected":
      return "Rejected";

    case "reviewing":
      return "Under review";

    default:
      return "Pending";
  }
}

function getReasonLabel(reason) {
  switch (reason) {
    case "sexual_content":
      return "Sexual content";

    case "violent_or_repulsive":
      return "Violent or repulsive content";

    case "hateful_or_abusive":
      return "Hateful or abusive content";

    case "harmful_or_dangerous":
      return "Harmful or dangerous acts";

    case "spam_or_misleading":
      return "Spam or misleading";

    case "copyright":
      return "Copyright";

    case "other":
      return "Other";

    default:
      return reason || "Content report";
  }
}

function getTargetTypeLabel(targetType) {
  switch (targetType) {
    case "video":
      return "Video";

    case "short":
      return "Short";

    case "channel":
      return "Channel";

    default:
      return "Content";
  }
}

function ReportHistory() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const loadReports = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get("/reports/history");

        const items = Array.isArray(data) ? data : data?.reports || [];

        setReports(items);
      } catch (err) {
        console.error("Report history error:", err);

        setError(
          err.response?.data?.message || "Failed to load report history.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, [authLoading, user]);

  if (authLoading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (!user) {
    navigate("/login", {
      replace: true,
    });

    return null;
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-8">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
            <Flag className="size-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold">Report history</h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Review the content you've reported and the status of your reports.
            </p>
          </div>
        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-5">
            <div className="flex gap-3">
              <AlertCircle className="size-5 shrink-0 text-destructive" />

              <div>
                <p className="font-medium">Couldn't load reports</p>

                <p className="mt-1 text-sm text-muted-foreground">{error}</p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-medium underline underline-offset-4"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            LOADING
        ===================================================== */}

        {loading && (
          <div className="mt-8 space-y-4">
            {Array.from({
              length: 4,
            }).map((_, index) => (
              <div key={index} className="rounded-xl border border-border p-5">
                <div className="h-5 w-1/3 animate-pulse rounded bg-muted" />

                <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-muted" />

                <div className="mt-3 h-3 w-1/4 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        )}

        {/* =====================================================
            EMPTY
        ===================================================== */}

        {!loading && !error && reports.length === 0 && (
          <div className="mt-10 flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted">
              <Flag className="size-8 text-muted-foreground" />
            </div>

            <h2 className="mt-5 text-xl font-semibold">No reports</h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              You haven't reported any content yet. Reports you submit will
              appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate("/home")}
              className="mt-5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Return to home
            </button>
          </div>
        )}

        {/* =====================================================
            REPORT LIST
        ===================================================== */}

        {!loading && !error && reports.length > 0 && (
          <div className="mt-8 space-y-4">
            {/* COUNT */}

            <div className="text-sm text-muted-foreground">
              {reports.length} {reports.length === 1 ? "report" : "reports"}
            </div>

            {reports.map((report) => {
              const status = report.status || "pending";

              return (
                <article
                  key={report._id || report.id}
                  className="rounded-xl border border-border bg-background p-5 transition-colors hover:bg-muted/30"
                >
                  <div className="flex gap-4">
                    {/* REPORT ICON */}

                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Flag className="size-5" />
                    </div>

                    {/* CONTENT */}

                    <div className="min-w-0 flex-1">
                      {/* TITLE + STATUS */}

                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="font-semibold">
                            {getReasonLabel(report.reason || report.category)}
                          </h2>

                          {report.targetType && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              Reported {getTargetTypeLabel(report.targetType)}
                            </p>
                          )}
                        </div>

                        {/* STATUS */}

                        <div className="flex shrink-0 items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm">
                          {getStatusIcon(status)}

                          <span>{getStatusLabel(status)}</span>
                        </div>
                      </div>

                      {/* TARGET TITLE */}

                      {report.targetTitle && (
                        <div className="mt-4 rounded-lg bg-muted/50 p-3">
                          <p className="text-xs text-muted-foreground">
                            Reported content
                          </p>

                          <p className="mt-1 line-clamp-2 text-sm font-medium">
                            {report.targetTitle}
                          </p>
                        </div>
                      )}

                      {/* DESCRIPTION */}

                      {report.description && (
                        <div className="mt-4">
                          <p className="text-xs text-muted-foreground">
                            Your report
                          </p>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {report.description}
                          </p>
                        </div>
                      )}

                      {/* ADMIN NOTE */}

                      {report.adminNote && (
                        <div className="mt-4 rounded-lg border border-border p-3">
                          <p className="text-xs font-medium">Response</p>

                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {report.adminNote}
                          </p>
                        </div>
                      )}

                      {/* DATE */}

                      {report.createdAt && (
                        <p className="mt-4 text-xs text-muted-foreground">
                          Reported {formatDate(report.createdAt)}
                        </p>
                      )}

                      {/* UPDATED DATE */}

                      {report.updatedAt &&
                        report.updatedAt !== report.createdAt && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Last updated {formatDate(report.updatedAt)}
                          </p>
                        )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* =====================================================
            FOOTER
        ===================================================== */}

        {!loading && !error && reports.length > 0 && (
          <div className="mt-8 rounded-xl border border-border p-5 text-center">
            <p className="text-sm text-muted-foreground">
              Reports are reviewed by the platform team. The status shown here
              may change as your report is reviewed.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default ReportHistory;
```

===============================================================================
FILE: client/src/components/userlayout/Search.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  Clock3,
  Loader2,
  MoreVertical,
  Play,
  Search as SearchIcon,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

import API from "../../axiosConfig";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

const formatViews = (views = 0) => {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
};

const formatDate = (date) => {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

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

function Search() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") || "";

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const search = async () => {
      if (!query.trim()) {
        setVideos([]);
        setShorts([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const { data } = await API.get(
          `/search?q=${encodeURIComponent(query)}`,
        );

        setVideos(Array.isArray(data?.videos) ? data.videos : []);

        setShorts(Array.isArray(data?.shorts) ? data.shorts : []);
      } catch (err) {
        console.error("Search error:", err);

        setError(err.response?.data?.message || "Failed to search.");
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [query]);

  const totalResults = videos.length + shorts.length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-6 md:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <SearchIcon className="size-6 text-muted-foreground" />

            <h1 className="text-2xl font-semibold">Search results</h1>
          </div>

          {query && (
            <p className="mt-2 text-sm text-muted-foreground">
              Results for{" "}
              <span className="font-medium text-foreground">"{query}"</span>
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[50vh] items-center justify-center">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
            <h2 className="text-xl font-semibold">Something went wrong</h2>

            <p className="mt-2 text-sm text-muted-foreground">{error}</p>

            <Button
              className="mt-5 rounded-full"
              onClick={() => window.location.reload()}
            >
              Try again
            </Button>
          </div>
        )}

        {/* Results */}
        {!loading && !error && totalResults > 0 && (
          <div className="space-y-10">
            {/* Videos */}
            {videos.length > 0 && (
              <section>
                <h2 className="mb-5 text-xl font-semibold">Videos</h2>

                <div className="space-y-5">
                  {videos.map((video) => {
                    const owner = video.owner || {};

                    return (
                      <article key={video._id} className="group flex gap-4">
                        {/* Thumbnail */}
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="relative aspect-video w-[260px] shrink-0 overflow-hidden rounded-xl bg-muted sm:w-[320px]"
                        >
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            loading="lazy"
                          />

                          {video.duration > 0 && (
                            <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
                              {Math.floor(video.duration / 60)}:
                              {String(Math.floor(video.duration % 60)).padStart(
                                2,
                                "0",
                              )}
                            </span>
                          )}
                        </button>

                        {/* Information */}
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => navigate(`/watch/${video._id}`)}
                              className="line-clamp-2 text-left text-lg font-semibold"
                            >
                              {video.title}
                            </button>

                            <button
                              type="button"
                              className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-muted"
                            >
                              <MoreVertical className="size-5" />
                            </button>
                          </div>

                          <p className="mt-2 text-sm text-muted-foreground">
                            {formatViews(video.views)} views
                            {" · "}
                            {formatDate(video.createdAt)}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              owner?._id && navigate(`/channel/${owner._id}`)
                            }
                            className="mt-3 flex items-center gap-2"
                          >
                            <Avatar className="size-7">
                              <AvatarImage
                                src={owner.imageUrl || owner.profilePic}
                              />

                              <AvatarFallback>
                                {(owner.name || "U").charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>

                            <span className="text-sm text-muted-foreground">
                              {owner.name || "Unknown channel"}
                            </span>
                          </button>

                          {video.description && (
                            <p className="mt-3 hidden line-clamp-2 text-sm text-muted-foreground sm:block">
                              {video.description}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Shorts */}
            {shorts.length > 0 && (
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <Play className="size-5 fill-current" />

                  <h2 className="text-xl font-semibold">Shorts</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
                  {shorts.map((short) => (
                    <button
                      key={short._id}
                      type="button"
                      onClick={() => navigate(`/shorts/${short._id}`)}
                      className="group text-left"
                    >
                      <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                        <img
                          src={short.thumbnailUrl}
                          alt={short.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          loading="lazy"
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-14">
                          <p className="line-clamp-2 text-sm font-semibold text-white">
                            {short.title}
                          </p>

                          <p className="mt-1 text-xs text-white/80">
                            {formatViews(short.views)} views
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* No results */}
        {!loading && !error && totalResults === 0 && (
          <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
            <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted">
              <SearchIcon className="size-7 text-muted-foreground" />
            </div>

            <h2 className="text-xl font-semibold">No results found</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Try different keywords or check your spelling.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Search;
```

===============================================================================
FILE: client/src/components/userlayout/Settings.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Monitor,
  Moon,
  Palette,
  Settings as SettingsIcon,
  Sun,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAppAuth } from "../auth/AppAuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

const THEME_KEY = "youtube-theme";

function Settings() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "system";

    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const applyTheme = (selectedTheme) => {
      const root = document.documentElement;

      root.classList.remove("light", "dark");

      if (selectedTheme === "system") {
        const prefersDark = window.matchMedia(
          "(prefers-color-scheme: dark)",
        ).matches;

        root.classList.add(prefersDark ? "dark" : "light");

        return;
      }

      root.classList.add(selectedTheme);
    };

    applyTheme(theme);

    localStorage.setItem("youtube-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [authLoading, user, navigate]);

  if (authLoading || !user) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <SettingsIcon className="size-7 animate-pulse text-muted-foreground" />
        </div>
      </main>
    );
  }

  const themeOptions = [
    {
      id: "system",
      label: "Use device theme",
      description: "Automatically match your device's appearance.",
      icon: Monitor,
    },
    {
      id: "light",
      label: "Light theme",
      description: "Use a light appearance.",
      icon: Sun,
    },
    {
      id: "dark",
      label: "Dark theme",
      description: "Use a dark appearance.",
      icon: Moon,
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1000px] px-4 py-6 md:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="size-5" />
          </Button>

          <div>
            <h1 className="text-2xl font-semibold">Settings</h1>

            <p className="text-sm text-muted-foreground">
              Manage your YouTube preferences
            </p>
          </div>
        </div>

        {/* Account */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <UserRound className="size-5" />

            <h2 className="text-lg font-semibold">Account</h2>
          </div>

          <div className="rounded-xl border border-border p-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-14">
                <AvatarImage
                  src={user.imageUrl || user.profilePic}
                  alt={user.name || "User"}
                />

                <AvatarFallback>
                  {(user.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h3 className="font-semibold">{user.name || "User"}</h3>

                <p className="truncate text-sm text-muted-foreground">
                  {user.email || ""}
                </p>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Appearance */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <Palette className="size-5" />

            <div>
              <h2 className="text-lg font-semibold">Appearance</h2>

              <p className="text-sm text-muted-foreground">
                Customize how YouTube looks on this device.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const selected = theme === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? "border-foreground/30 bg-muted"
                      : "border-border hover:bg-muted/60"
                  }`}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{option.label}</p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </div>

                  {selected && (
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="size-4" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Notifications */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <Bell className="size-5" />

            <div>
              <h2 className="text-lg font-semibold">Notifications</h2>

              <p className="text-sm text-muted-foreground">
                Notification preferences will be available here.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left opacity-60"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <Bell className="size-5" />
            </div>

            <div className="flex-1">
              <p className="font-medium">Notification settings</p>

              <p className="text-sm text-muted-foreground">Coming soon</p>
            </div>

            <ChevronRight className="size-5 text-muted-foreground" />
          </button>
        </section>
      </div>
    </main>
  );
}

export default Settings;
```

===============================================================================
FILE: client/src/components/userlayout/ShortComments.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Loader2, MoreVertical, Send, Trash2, Pencil, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

function ShortComments() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAppAuth();

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    loadComments();
  }, [id]);

  const loadComments = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.get(`/comments/short/${id}`);

      const items = Array.isArray(data) ? data : data.comments || [];

      setComments(items);
    } catch (err) {
      console.error("Get short comments error:", err);

      setError(err.response?.data?.message || "Failed to load comments.");
    } finally {
      setLoading(false);
    }
  };

  const getUserId = (value) => {
    if (!value) return null;

    if (typeof value === "string") {
      return value;
    }

    return value._id || value.id || null;
  };

  const isOwner = (comment) => {
    const commentUser = comment.user || comment.owner || comment.author;

    return getUserId(commentUser) === getUserId(user);
  };

  const getCommentUser = (comment) =>
    comment.user || comment.owner || comment.author || {};

  const addComment = async (event) => {
    event.preventDefault();

    if (!text.trim() || submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const { data } = await API.post(`/comments/short/${id}`, {
        content: text.trim(),
      });

      const newComment = data.comment || data;

      setComments((current) => [newComment, ...current]);

      setText("");
    } catch (err) {
      console.error("Add short comment error:", err);

      setError(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const startEditing = (comment) => {
    setEditingId(comment._id);

    setEditingText(comment.content || comment.text || "");

    setOpenMenu(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = async (commentId) => {
    if (!editingText.trim()) {
      return;
    }

    try {
      setSubmitting(true);

      const { data } = await API.put(`/comments/${commentId}`, {
        content: editingText.trim(),
      });

      const updated = data.comment || data;

      setComments((current) =>
        current.map((comment) =>
          comment._id === commentId
            ? {
                ...comment,
                ...updated,
                content: updated.content || editingText.trim(),
              }
            : comment,
        ),
      );

      cancelEditing();
    } catch (err) {
      console.error("Edit short comment error:", err);

      setError(err.response?.data?.message || "Failed to edit comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      setSubmitting(true);

      await API.delete(`/comments/${commentId}`);

      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );

      setOpenMenu(null);
    } catch (err) {
      console.error("Delete short comment error:", err);

      setError(err.response?.data?.message || "Failed to delete comment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/60">
      <div className="flex h-full w-full max-w-[500px] flex-col bg-background text-foreground shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-semibold">Comments</h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/shorts/${id}`)}
            className="rounded-full"
          >
            <X className="size-5" />
          </Button>
        </div>

        {/* Error */}
        {error && (
          <div className="border-b border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Comments */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <Loader2 className="size-7 animate-spin text-muted-foreground" />
            </div>
          ) : comments.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <h3 className="font-semibold">No comments yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Be the first to comment.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {comments.map((comment) => {
                const commentUser = getCommentUser(comment);

                const userName = commentUser.name || "User";

                const content = comment.content || comment.text || "";

                const isEditing = editingId === comment._id;

                return (
                  <div key={comment._id} className="group flex gap-3">
                    <Avatar className="size-9 shrink-0">
                      <AvatarImage
                        src={commentUser.imageUrl || commentUser.profilePic}
                        alt={userName}
                      />

                      <AvatarFallback>
                        {userName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold">{userName}</p>

                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {comment.createdAt
                              ? new Date(comment.createdAt).toLocaleDateString()
                              : ""}
                          </p>
                        </div>

                        {/* Only owner sees menu */}
                        {isOwner(comment) && (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenMenu(
                                  openMenu === comment._id ? null : comment._id,
                                )
                              }
                              className="flex size-8 items-center justify-center rounded-full opacity-0 hover:bg-muted group-hover:opacity-100"
                            >
                              <MoreVertical className="size-4" />
                            </button>

                            {openMenu === comment._id && (
                              <div className="absolute right-0 top-9 z-20 w-40 rounded-xl border border-border bg-popover p-1 shadow-lg">
                                <button
                                  type="button"
                                  onClick={() => startEditing(comment)}
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                                >
                                  <Pencil className="size-4" />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  disabled={submitting}
                                  onClick={() => deleteComment(comment._id)}
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted"
                                >
                                  <Trash2 className="size-4" />
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="mt-2 flex gap-2">
                          <Input
                            value={editingText}
                            onChange={(event) =>
                              setEditingText(event.target.value)
                            }
                            autoFocus
                          />

                          <Button
                            size="sm"
                            onClick={() => saveEdit(comment._id)}
                            disabled={submitting}
                          >
                            Save
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={cancelEditing}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-5">
                          {content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Input */}
        {user && (
          <form
            onSubmit={addComment}
            className="border-t border-border bg-background p-4"
          >
            <div className="flex items-center gap-3">
              <Avatar className="size-9 shrink-0">
                <AvatarImage src={user.imageUrl || user.profilePic} />

                <AvatarFallback>
                  {(user.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="relative flex-1">
                <Input
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="Add a comment..."
                  disabled={submitting}
                  className="pr-10 rounded-full"
                />

                <button
                  type="submit"
                  disabled={!text.trim() || submitting}
                  className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-muted disabled:opacity-40"
                >
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ShortComments;
```

===============================================================================
FILE: client/src/components/userlayout/Shorts.jsx
===============================================================================

```jsx
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import ReportDialog from "./ReportDialog";

import {
  ArrowLeft,
  Flag,
  Heart,
  Loader2,
  MessageCircle,
  Volume2,
  VolumeX,
} from "lucide-react";

import { Button } from "../ui/button";

function Shorts() {
  const { id } = useParams();
  const navigate = useNavigate();

  const videoRef = useRef(null);

  // Preloaded videos
  const preloadRefs = useRef(new Map());

  const currentIndexRef = useRef(0);
  const shortsRef = useRef([]);

  const [short, setShort] = useState(null);
  const [shorts, setShorts] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [feedLoading, setFeedLoading] = useState(true);
  const [error, setError] = useState("");

  const [muted, setMuted] = useState(true);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const [reportOpen, setReportOpen] = useState(false);

  // ------------------------------------------------------------
  // Keep refs synchronized
  // ------------------------------------------------------------

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    shortsRef.current = shorts;
  }, [shorts]);

  // ------------------------------------------------------------
  // PRELOAD NEXT VIDEOS
  // ------------------------------------------------------------

  const preloadVideo = useCallback((video) => {
    if (!video?.videoUrl) return;

    const existing = preloadRefs.current.get(video._id);

    if (existing) {
      return;
    }

    const element = document.createElement("video");

    element.preload = "auto";
    element.muted = true;
    element.playsInline = true;

    element.src = video.videoUrl;

    // Start loading immediately
    element.load();

    preloadRefs.current.set(video._id, element);
  }, []);

  // ------------------------------------------------------------
  // PRELOAD WINDOW
  //
  // Current + next 2 videos
  // ------------------------------------------------------------

  const preloadAround = useCallback(
    (index, items) => {
      if (!items?.length) return;

      const indexesToPreload = [index + 1, index + 2, index + 3];

      indexesToPreload.forEach((targetIndex) => {
        if (targetIndex >= 0 && targetIndex < items.length) {
          preloadVideo(items[targetIndex]);
        }
      });

      // Remove videos that are far behind
      const keepIds = new Set(
        indexesToPreload
          .filter(
            (targetIndex) => targetIndex >= 0 && targetIndex < items.length,
          )
          .map((targetIndex) => items[targetIndex]._id),
      );

      keepIds.add(items[index]?._id);

      preloadRefs.current.forEach((element, videoId) => {
        if (!keepIds.has(videoId)) {
          element.pause();
          element.removeAttribute("src");
          element.load();

          preloadRefs.current.delete(videoId);
        }
      });
    },
    [preloadVideo],
  );

  // ------------------------------------------------------------
  // LOAD CURRENT SHORT
  // ------------------------------------------------------------

  const loadShort = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      /*
       * First try to use the already loaded feed.
       * This avoids another API request when possible.
       */
      const existingShort = shortsRef.current.find((item) => item._id === id);

      if (existingShort) {
        setShort(existingShort);

        setLikeCount(
          existingShort.likeCount ||
            existingShort.likesCount ||
            existingShort.likes?.length ||
            0,
        );

        setLoading(false);
      } else {
        const { data } = await API.get(`/shorts/${id}`);

        setShort(data);

        setLikeCount(
          data.likeCount || data.likesCount || data.likes?.length || 0,
        );
      }

      // Check whether current user liked it
      try {
        const likeResponse = await API.get(`/likes/shorts/${id}`);

        setLiked(
          Boolean(likeResponse.data?.liked ?? likeResponse.data?.isLiked),
        );
      } catch {
        setLiked(false);
      }
    } catch (err) {
      console.error("Get short error:", err);

      setError(err.response?.data?.message || "Short not found.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  // ------------------------------------------------------------
  // LOAD SHORTS FEED
  // ------------------------------------------------------------

  const loadShortsFeed = useCallback(async () => {
    try {
      setFeedLoading(true);

      const { data } = await API.get("/shorts");

      const items = Array.isArray(data) ? data : data.shorts || [];

      shortsRef.current = items;
      setShorts(items);

      const index = items.findIndex((item) => item._id === id);

      const safeIndex = index >= 0 ? index : 0;

      currentIndexRef.current = safeIndex;
      setCurrentIndex(safeIndex);

      // Immediately preload next videos
      preloadAround(safeIndex, items);
    } catch (err) {
      console.error("Load Shorts feed error:", err);
    } finally {
      setFeedLoading(false);
    }
  }, [id, preloadAround]);

  // ------------------------------------------------------------
  // INITIAL LOAD
  // ------------------------------------------------------------

  useEffect(() => {
    loadShortsFeed();
  }, [loadShortsFeed]);

  // ------------------------------------------------------------
  // LOAD CURRENT SHORT
  // ------------------------------------------------------------

  useEffect(() => {
    loadShort();
  }, [loadShort]);

  // ------------------------------------------------------------
  // WHEN CURRENT INDEX CHANGES
  // PRELOAD MORE
  // ------------------------------------------------------------

  useEffect(() => {
    preloadAround(currentIndex, shortsRef.current);
  }, [currentIndex, preloadAround]);

  // ------------------------------------------------------------
  // PLAY CURRENT VIDEO
  // ------------------------------------------------------------

  useEffect(() => {
    if (!videoRef.current || !short) {
      return;
    }

    const video = videoRef.current;

    video.muted = muted;

    const playVideo = () => {
      video.play().catch(() => {});
    };

    if (video.readyState >= 1) {
      playVideo();
    } else {
      video.addEventListener("loadedmetadata", playVideo);
    }

    return () => {
      video.removeEventListener("loadedmetadata", playVideo);
    };
  }, [short, muted]);

  // ------------------------------------------------------------
  // CHANGE CURRENT SHORT
  // ------------------------------------------------------------

  const changeShort = useCallback(
    (targetIndex) => {
      const items = shortsRef.current;

      if (!items.length) {
        return;
      }

      if (targetIndex < 0 || targetIndex >= items.length) {
        return;
      }

      const nextShort = items[targetIndex];

      currentIndexRef.current = targetIndex;
      setCurrentIndex(targetIndex);

      /*
       * IMPORTANT:
       *
       * Set the short directly from the already loaded
       * feed instead of waiting for another API request.
       */
      setShort(nextShort);

      setLikeCount(
        nextShort.likeCount ||
          nextShort.likesCount ||
          nextShort.likes?.length ||
          0,
      );

      // Preload more
      preloadAround(targetIndex, items);

      /*
       * Update URL without depending on the URL
       * to load the video.
       */
      navigate(`/shorts/${nextShort._id}`, {
        replace: true,
      });

      /*
       * Scroll page back to top if necessary.
       */
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    },
    [navigate, preloadAround],
  );

  // ------------------------------------------------------------
  // NEXT
  // ------------------------------------------------------------

  const goToNextShort = useCallback(() => {
    const nextIndex = currentIndexRef.current + 1;

    changeShort(nextIndex);
  }, [changeShort]);

  // ------------------------------------------------------------
  // PREVIOUS
  // ------------------------------------------------------------

  const goToPreviousShort = useCallback(() => {
    const previousIndex = currentIndexRef.current - 1;

    changeShort(previousIndex);
  }, [changeShort]);

  // ------------------------------------------------------------
  // WHEEL NAVIGATION
  // ------------------------------------------------------------

  useEffect(() => {
    let isProcessing = false;
    let wheelTimeout;

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) < 30) {
        return;
      }

      if (isProcessing) {
        return;
      }

      isProcessing = true;

      if (event.deltaY > 0) {
        goToNextShort();
      } else {
        goToPreviousShort();
      }

      clearTimeout(wheelTimeout);

      wheelTimeout = setTimeout(() => {
        isProcessing = false;
      }, 500);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);

      clearTimeout(wheelTimeout);
    };
  }, [goToNextShort, goToPreviousShort]);

  // ------------------------------------------------------------
  // KEYBOARD NAVIGATION
  // ------------------------------------------------------------

  useEffect(() => {
    let isProcessing = false;
    let keyTimeout;

    const handleKeyDown = (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
        return;
      }

      event.preventDefault();

      if (isProcessing) {
        return;
      }

      isProcessing = true;

      if (event.key === "ArrowDown") {
        goToNextShort();
      } else {
        goToPreviousShort();
      }

      clearTimeout(keyTimeout);

      keyTimeout = setTimeout(() => {
        isProcessing = false;
      }, 500);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      clearTimeout(keyTimeout);
    };
  }, [goToNextShort, goToPreviousShort]);

  // ------------------------------------------------------------
  // LIKE
  // ------------------------------------------------------------

  const handleLike = async () => {
    try {
      if (liked) {
        await API.delete(`/likes/shorts/${id}`);

        setLiked(false);

        setLikeCount((count) => Math.max(0, count - 1));
      } else {
        await API.post(`/likes/shorts/${id}`);

        setLiked(true);

        setLikeCount((count) => count + 1);
      }
    } catch (err) {
      console.error("Short like error:", err);
    }
  };

  // ------------------------------------------------------------
  // SHARE
  // ------------------------------------------------------------

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: short?.title || "Short",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch (err) {
      console.error("Share error:", err);
    }
  };

  // ------------------------------------------------------------
  // MUTE
  // ------------------------------------------------------------

  const toggleMute = () => {
    setMuted((value) => !value);
  };

  // ------------------------------------------------------------
  // CLEANUP PRELOADED VIDEOS
  // ------------------------------------------------------------

  useEffect(() => {
    return () => {
      preloadRefs.current.forEach((video) => {
        video.pause();
        video.removeAttribute("src");
        video.load();
      });

      preloadRefs.current.clear();
    };
  }, []);

  // ------------------------------------------------------------
  // LOADING
  // ------------------------------------------------------------

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black">
        <Loader2 className="size-8 animate-spin text-white" />
      </main>
    );
  }

  // ------------------------------------------------------------
  // ERROR
  // ------------------------------------------------------------

  if (error || !short) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-xl font-semibold">Short not found</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>

          <Button className="mt-5 rounded-full" onClick={() => navigate("/")}>
            Go home
          </Button>
        </div>
      </main>
    );
  }

  const owner = short.owner;

  // ------------------------------------------------------------
  // UI
  // ------------------------------------------------------------

  return (
    <main className="fixed inset-0 z-50 flex bg-black">
      {/* Back */}

      <Button
        variant="ghost"
        size="icon"
        onClick={() => navigate(-1)}
        className="absolute left-4 top-4 z-30 rounded-full text-white hover:bg-white/10 hover:text-white"
      >
        <ArrowLeft className="size-6" />
      </Button>

      {/* Main Short */}

      <div className="relative mx-auto h-full w-full max-w-[500px]">
        <video
          ref={videoRef}
          src={short.videoUrl}
          poster={short.thumbnailUrl}
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="auto"
          controls={false}
          onClick={toggleMute}
          className="h-full w-full object-contain"
        />

        {/* Gradient */}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Mute */}

        <button
          type="button"
          onClick={toggleMute}
          className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
        >
          {muted ? (
            <VolumeX className="size-5" />
          ) : (
            <Volume2 className="size-5" />
          )}
        </button>

        {/* Right Actions */}

        <div className="absolute bottom-28 right-3 z-20 flex flex-col items-center gap-5">
          {/* Like */}

          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={handleLike}
              className="flex size-12 items-center justify-center rounded-full bg-black/50 backdrop-blur"
            >
              <Heart
                className={`size-6 ${
                  liked ? "fill-red-500 text-red-500" : "text-white"
                }`}
              />
            </button>

            <span className="mt-1 text-xs font-medium text-white">
              {likeCount}
            </span>
          </div>

          {/* Comments */}

          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => navigate(`/shorts/${id}/comments`)}
              className="flex size-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
            >
              <MessageCircle className="size-6" />
            </button>
          </div>

          {/* Share */}

          <button
            type="button"
            onClick={handleShare}
            className="flex size-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
          >
            Share
          </button>
        </div>

        {/* Bottom Information */}

        <div className="absolute bottom-6 left-4 right-20 z-20 text-white">
          <div className="flex items-center gap-3">
            {owner?.profilePic || owner?.imageUrl ? (
              <img
                src={owner.profilePic || owner.imageUrl}
                alt=""
                className="size-10 rounded-full object-cover"
              />
            ) : (
              <div className="size-10 rounded-full bg-white/20" />
            )}

            <span className="font-semibold">{owner?.name || "User"}</span>
          </div>

          <h2 className="mt-3 text-lg font-semibold">{short.title}</h2>

          <p className="mt-1 line-clamp-2 text-sm text-white/80">
            {short.description}
          </p>
        </div>

        <ReportDialog
          open={reportOpen}
          onClose={() => setReportOpen(false)}
          targetType="short"
          targetId={short._id}
          targetTitle={short.title}
        />
      </div>
    </main>
  );
}

export default Shorts;
```

===============================================================================
FILE: client/src/components/userlayout/ShortsFeed.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Loader2, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function ShortsFeed() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const loadShorts = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get("/shorts");

        const items = Array.isArray(data) ? data : data?.shorts || [];

        setShorts(items);
      } catch (err) {
        console.error("Shorts feed error:", err);

        setError(err.response?.data?.message || "Failed to load Shorts.");
      } finally {
        setLoading(false);
      }
    };

    loadShorts();
  }, [authLoading, user]);

  if (authLoading || loading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <Play className="mb-4 size-12 text-muted-foreground" />

        <h1 className="text-xl font-semibold">Could not load Shorts</h1>

        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
      </main>
    );
  }

  if (!shorts.length) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <Play className="mb-4 size-12 text-muted-foreground" />

        <h1 className="text-xl font-semibold">No Shorts yet</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Upload a Short to see it here.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background px-4 py-6 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex items-center gap-2">
          <Play className="size-6 fill-current" />

          <h1 className="text-2xl font-bold">Shorts</h1>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {shorts.map((short) => {
            const owner = short.owner || {};

            return (
              <button
                key={short._id}
                type="button"
                onClick={() => navigate(`/shorts/${short._id}`)}
                className="group min-w-0 text-left"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                  {short.thumbnailUrl ? (
                    <img
                      src={short.thumbnailUrl}
                      alt={short.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={short.videoUrl}
                      muted
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="line-clamp-2 text-sm font-semibold text-white">
                      {short.title}
                    </p>
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-sm font-semibold">
                  {short.title}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {owner.name || "Unknown channel"}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatViews(short.views)} views
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default ShortsFeed;
```

===============================================================================
FILE: client/src/components/userlayout/Sidebar.jsx
===============================================================================

```jsx
import {
  ChevronDown,
  ChevronRight,
  Clock3,
  Gamepad2,
  History,
  Home,
  Library,
  ListVideo,
  Menu,
  Music2,
  Newspaper,
  Play,
  PlaySquare,
  ShoppingBag,
  ThumbsUp,
  Tv,
  User,
  Users,
  Video,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import API from "../../axiosConfig";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

import { Separator } from "../ui/separator";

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

function Sidebar({
  collapsed = false,
  setCollapsed,
  mobileOpen = false,
  onMobileClose,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [subscriptions, setSubscriptions] = useState([]);
  const [showAllSubscriptions, setShowAllSubscriptions] = useState(false);

  const [loadingSubscriptions, setLoadingSubscriptions] = useState(true);

  const loadSubscriptions = async () => {
    try {
      setLoadingSubscriptions(true);

      const { data } = await API.get("/subscriptions");

      setSubscriptions(
        Array.isArray(data?.subscriptions) ? data.subscriptions : [],
      );
    } catch (error) {
      console.error("Sidebar subscriptions error:", error);

      setSubscriptions([]);
    } finally {
      setLoadingSubscriptions(false);
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const go = (path) => {
    navigate(path);

    if (onMobileClose) {
      onMobileClose();
    }
  };

  const isActive = (path) => {
    if (path === "/home") {
      return location.pathname === "/" || location.pathname === "/home";
    }

    return location.pathname === path;
  };

  const visibleSubscriptions = showAllSubscriptions
    ? subscriptions
    : subscriptions.slice(0, 5);

  const mainItems = [
    {
      label: "Home",
      icon: Home,
      path: "/home",
    },
    {
      label: "Shorts",
      icon: PlaySquare,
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

  const renderMainItem = (item) => {
    const Icon = item.icon;

    const active = isActive(item.path);

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => go(item.path)}
        className={`flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted ${
          collapsed ? "justify-center px-0" : "gap-5"
        } ${active ? "bg-muted font-medium" : ""}`}
      >
        <Icon className="size-5 shrink-0" />

        {!collapsed && <span>{item.label}</span>}
      </button>
    );
  };

  const renderYouItem = (item) => {
    const Icon = item.icon;

    const active = isActive(item.path);

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => go(item.path)}
        className={`flex w-full items-center gap-5 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted ${
          active ? "bg-muted font-medium" : ""
        }`}
      >
        <Icon className="size-5 shrink-0" />

        <span>{item.label}</span>
      </button>
    );
  };

  const renderSubscriptions = () => {
    if (loadingSubscriptions) {
      return (
        <div className="space-y-3 px-3 py-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="size-7 animate-pulse rounded-full bg-muted" />

              <div className="h-3 w-28 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      );
    }

    if (!subscriptions.length) {
      return (
        <button
          type="button"
          onClick={() => go("/subscriptions")}
          className="w-full rounded-lg px-3 py-2 text-left text-xs leading-5 text-muted-foreground hover:bg-muted"
        >
          You haven't subscribed to any channels yet.
        </button>
      );
    }

    return (
      <div className="space-y-1">
        {visibleSubscriptions.map((subscription) => {
          const channel = subscription?.channel;

          if (!channel?._id) {
            return null;
          }

          return (
            <button
              key={subscription._id}
              type="button"
              onClick={() => go("/subscriptions")}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
              title={channel.name}
            >
              <Avatar className="size-7 shrink-0">
                <AvatarImage
                  src={channel.imageUrl || channel.profilePic}
                  alt={channel.name}
                />

                <AvatarFallback>
                  {(channel.name || "C").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <span className="min-w-0 flex-1 truncate">{channel.name}</span>
            </button>
          );
        })}

        {subscriptions.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAllSubscriptions((value) => !value)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            {showAllSubscriptions ? (
              <ChevronDown className="size-5" />
            ) : (
              <ChevronRight className="size-5" />
            )}

            {showAllSubscriptions
              ? "Show less"
              : `Show ${subscriptions.length - 5} more`}
          </button>
        )}
      </div>
    );
  };

  const desktopSidebar = (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-40 hidden overflow-y-auto border-r border-border bg-background px-2 py-3 lg:block ${
        collapsed ? "w-[76px]" : "w-[240px]"
      }`}
    >
      <div className="space-y-1">{mainItems.map(renderMainItem)}</div>

      {!collapsed && (
        <>
          {/* SUBSCRIPTIONS */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">Subscriptions</div>

          {renderSubscriptions()}

          {/* YOU */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">You</div>

          <div className="space-y-1">{youItems.map(renderYouItem)}</div>

          {/* EXPLORE */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">Explore</div>

          <div className="space-y-1">
            {DEFAULT_CATEGORIES.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    go(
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

          {/* MORE */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">
            More from YouTube
          </div>

          <div className="space-y-1 text-sm">
            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              <Play className="size-5 fill-current text-red-600" />
              YouTube Premium
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              <Music2 className="size-5 text-red-600" />
              YouTube Music
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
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

      {/* COLLAPSE */}
      <div className="mt-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? (
            <ChevronRight className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </div>
    </aside>
  );

  const mobileSidebar = (
    <div
      className={`fixed inset-0 z-[60] lg:hidden ${
        mobileOpen ? "block" : "pointer-events-none hidden"
      }`}
    >
      {/* BACKDROP */}
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onMobileClose}
        aria-label="Close menu"
      />

      {/* DRAWER */}
      <aside className="relative h-full w-[280px] overflow-y-auto bg-background p-3 shadow-xl">
        <div className="mb-4 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onMobileClose}
          >
            <X className="size-5" />
          </Button>

          <button
            type="button"
            onClick={() => go("/home")}
            className="flex items-center gap-1.5"
          >
            <span className="relative flex h-7 w-10 items-center justify-center rounded-[9px] bg-[#ff0000]">
              <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
            </span>

            <span className="text-xl font-bold">YouTube</span>
          </button>
        </div>

        {/* MAIN */}
        <div className="space-y-1">
          {mainItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.path)}
                className={`flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm hover:bg-muted ${
                  isActive(item.path) ? "bg-muted font-medium" : ""
                }`}
              >
                <Icon className="size-5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* SUBSCRIPTIONS */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">Subscriptions</div>

        {renderSubscriptions()}

        {/* YOU */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">You</div>

        <div className="space-y-1">{youItems.map(renderYouItem)}</div>

        {/* EXPLORE */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">Explore</div>

        <div className="space-y-1">
          {DEFAULT_CATEGORIES.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  go(
                    `/explore/${category.name
                      .toLowerCase()
                      .replaceAll(" ", "-")}`,
                  )
                }
                className="flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
              >
                <Icon className="size-5" />

                {category.name}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );

  return (
    <>
      {desktopSidebar}
      {mobileSidebar}
    </>
  );
}

export default Sidebar;
```

===============================================================================
FILE: client/src/components/userlayout/Subscriptions.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Bell, ChevronRight, Loader2, Play, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatDate(date) {
  if (!date) return "";

  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);

  if (days <= 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ago`;
  }

  const years = Math.floor(months / 12);

  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

function formatSubscribers(count = 0) {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M subscribers`;
  }

  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1)}K subscribers`;
  }

  return `${count} ${count === 1 ? "subscriber" : "subscribers"}`;
}

function Subscriptions() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [subscriptions, setSubscriptions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", {
        replace: true,
      });
      return;
    }

    loadSubscriptions();
  }, [authLoading, user, navigate]);

  const loadSubscriptions = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.get("/subscriptions");

      setSubscriptions(
        Array.isArray(data?.subscriptions) ? data.subscriptions : [],
      );
    } catch (err) {
      console.error("Get subscriptions error:", err);

      setError(err.response?.data?.message || "Failed to load subscriptions.");
    } finally {
      setLoading(false);
    }
  };

  const unsubscribe = async (channelId) => {
    try {
      await API.delete(`/subscriptions/${channelId}`);

      setSubscriptions((current) =>
        current.filter((item) => item.channel?._id !== channelId),
      );
    } catch (err) {
      console.error("Unsubscribe error:", err);

      window.alert(err.response?.data?.message || "Failed to unsubscribe.");
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <Bell className="mb-4 size-12 text-muted-foreground" />

          <h1 className="text-xl font-semibold">
            Unable to load subscriptions
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>

          <Button className="mt-5 rounded-full" onClick={loadSubscriptions}>
            Try again
          </Button>
        </div>
      </main>
    );
  }

  const hasVideos = subscriptions.some((item) => item.videos?.length > 0);

  const hasShorts = subscriptions.some((item) => item.shorts?.length > 0);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8">
        {/* ───────── HEADER ───────── */}

        <div className="mb-8 flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <Bell className="size-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold">Subscriptions</h1>

            <p className="text-sm text-muted-foreground">
              {subscriptions.length} subscribed{" "}
              {subscriptions.length === 1 ? "channel" : "channels"}
            </p>
          </div>
        </div>

        {/* ───────── EMPTY ───────── */}

        {subscriptions.length === 0 && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-muted">
              <Users className="size-9 text-muted-foreground" />
            </div>

            <h2 className="text-xl font-semibold">Don't miss new videos</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Subscribe to channels to see their latest videos and Shorts here.
            </p>

            <Button className="mt-5 rounded-full" onClick={() => navigate("/")}>
              Explore videos
            </Button>
          </div>
        )}

        {/* ───────── CHANNELS ───────── */}

        {subscriptions.length > 0 && (
          <section>
            <h2 className="mb-5 text-lg font-semibold">Your subscriptions</h2>

            <div className="space-y-2">
              {subscriptions.map((subscription) => {
                const channel = subscription.channel;

                if (!channel) return null;

                return (
                  <div
                    key={subscription._id}
                    className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-muted/50"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(`/channel/${channel._id}`)}
                    >
                      <Avatar className="size-14">
                        <AvatarImage
                          src={channel.imageUrl || channel.profilePic}
                          alt={channel.name}
                        />

                        <AvatarFallback>
                          {(channel.name || "U").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/channel/${channel._id}`)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <h3 className="truncate font-semibold">
                        {channel.name || "Unknown channel"}
                      </h3>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatSubscribers(channel.subscriberCount || 0)}
                      </p>
                    </button>

                    <Button
                      variant="secondary"
                      className="hidden rounded-full sm:flex"
                      onClick={() => unsubscribe(channel._id)}
                    >
                      Subscribed
                    </Button>

                    <button
                      type="button"
                      onClick={() => navigate(`/channel/${channel._id}`)}
                      className="flex size-9 items-center justify-center rounded-full hover:bg-muted"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ───────── LATEST VIDEOS ───────── */}

        {hasVideos && (
          <section className="mt-12">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Latest videos</h2>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {subscriptions.flatMap((subscription) =>
                (subscription.videos || []).map((video) => {
                  const channel = subscription.channel;

                  return (
                    <article key={video._id} className="group min-w-0">
                      {/* Thumbnail */}
                      <button
                        type="button"
                        onClick={() => navigate(`/watch/${video._id}`)}
                        className="relative block aspect-video w-full overflow-hidden rounded-xl bg-muted"
                      >
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />

                        {video.duration > 0 && (
                          <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
                            {Math.floor(video.duration / 60)}:
                            {String(Math.floor(video.duration % 60)).padStart(
                              2,
                              "0",
                            )}
                          </span>
                        )}
                      </button>

                      {/* Info */}
                      <div className="mt-3 flex gap-3">
                        <Avatar className="size-9 shrink-0">
                          <AvatarImage
                            src={channel?.imageUrl || channel?.profilePic}
                          />

                          <AvatarFallback>
                            {(channel?.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => navigate(`/watch/${video._id}`)}
                            className="line-clamp-2 text-left text-sm font-semibold leading-5"
                          >
                            {video.title}
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate(`/channel/${channel?._id}`)}
                            className="mt-1 block truncate text-sm text-muted-foreground hover:text-foreground"
                          >
                            {channel?.name || "Unknown channel"}
                          </button>

                          <p className="text-xs text-muted-foreground">
                            {formatViews(video.views)} views
                            {" · "}
                            {formatDate(video.createdAt)}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                }),
              )}
            </div>
          </section>
        )}

        {/* ───────── SHORTS ───────── */}

        {hasShorts && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Play className="size-5 fill-current" />

              <h2 className="text-xl font-semibold">Shorts</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
              {subscriptions.flatMap((subscription) =>
                (subscription.shorts || []).map((short) => (
                  <article key={short._id} className="group min-w-0">
                    <button
                      type="button"
                      onClick={() => navigate(`/shorts/${short._id}`)}
                      className="block w-full text-left"
                    >
                      <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                        <img
                          src={short.thumbnailUrl}
                          alt={short.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-14">
                          <p className="line-clamp-2 text-sm font-medium text-white">
                            {short.title}
                          </p>

                          <p className="mt-1 text-xs text-white/80">
                            {formatViews(short.views)} views
                          </p>
                        </div>
                      </div>
                    </button>
                  </article>
                )),
              )}
            </div>
          </section>
        )}

        {/* ───────── NO CONTENT ───────── */}

        {subscriptions.length > 0 && !hasVideos && !hasShorts && (
          <div className="mt-12 flex min-h-[35vh] flex-col items-center justify-center text-center">
            <Play className="mb-4 size-12 text-muted-foreground" />

            <h2 className="text-xl font-semibold">No new content yet</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Your subscribed channels haven't uploaded anything yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Subscriptions;
```

===============================================================================
FILE: client/src/components/userlayout/Upload.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  FileVideo,
  ImagePlus,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

const MAX_VIDEO_SIZE = 500 * 1024 * 1024;
const MAX_THUMBNAIL_SIZE = 10 * 1024 * 1024;

function Upload() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [mode, setMode] = useState("video");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [videoFile, setVideoFile] = useState(null);

  const [thumbnailFile, setThumbnailFile] = useState(null);

  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [categories, setCategories] = useState([]);

  const [loadingCategories, setLoadingCategories] = useState(true);

  const [uploading, setUploading] = useState(false);

  const [uploadProgress, setUploadProgress] = useState(0);

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", {
        replace: true,
      });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview("");
      return;
    }

    const url = URL.createObjectURL(thumbnailFile);

    setThumbnailPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [thumbnailFile]);

  const loadCategories = async () => {
    try {
      setLoadingCategories(true);
        
      const { data } = await API.get("/explore/categories");

      const items = Array.isArray(data) ? data : data.categories || [];

      setCategories(items);
    } catch (err) {
      console.error("Load categories error:", err);
    } finally {
      setLoadingCategories(false);
    }
  };

  const handleVideoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      setError("Video file must be smaller than 500 MB.");
      return;
    }

    setError("");
    setVideoFile(file);
  };

  const handleThumbnailChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > MAX_THUMBNAIL_SIZE) {
      setError("Thumbnail must be smaller than 10 MB.");
      return;
    }

    setError("");
    setThumbnailFile(file);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setVideoFile(null);
    setThumbnailFile(null);
    setThumbnailPreview("");
    setUploadProgress(0);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!videoFile) {
      setError("Please select a video.");
      return;
    }

    if (!thumbnailFile) {
      setError("Please select a thumbnail.");
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      const formData = new FormData();

      formData.append("title", title.trim());

      formData.append("description", description.trim());

      formData.append("category", category);

      formData.append("video", videoFile);

      formData.append("thumbnail", thumbnailFile);

      const endpoint = mode === "video" ? "/videos" : "/shorts";

      await API.post(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (progressEvent) => {
          if (!progressEvent.total) {
            return;
          }

          const progress = Math.round(
            (progressEvent.loaded / progressEvent.total) * 100,
          );

          setUploadProgress(progress);
        },
      });

      setUploadProgress(100);
      setSuccess(true);

      setTimeout(() => {
        resetForm();
        setSuccess(false);
      }, 2500);
    } catch (err) {
      console.error("Upload error:", err);

      setError(
        err.response?.data?.message ||
          `Failed to upload ${mode === "video" ? "video" : "Short"}.`,
      );
    } finally {
      setUploading(false);
    }
  };

  if (authLoading || !user) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[900px] px-4 py-8 md:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Upload</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Share your video or Short with your audience.
          </p>
        </div>

        {/* Video / Short selector */}
        <div className="mb-6 flex rounded-xl bg-muted p-1">
          <button
            type="button"
            disabled={uploading}
            onClick={() => setMode("video")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "video"
                ? "bg-background shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Upload video
          </button>

          <button
            type="button"
            disabled={uploading}
            onClick={() => setMode("short")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "short"
                ? "bg-background shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Upload Short
          </button>
        </div>

        {/* Success */}
        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm">
            <CheckCircle2 className="size-5 text-green-600" />

            <span>
              {mode === "video"
                ? "Video uploaded successfully."
                : "Short uploaded successfully."}
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            <span>{error}</span>

            <button type="button" onClick={() => setError("")}>
              <X className="size-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Video */}
          <section className="rounded-2xl border border-border p-5">
            <div className="mb-4">
              <h2 className="font-semibold">
                {mode === "video" ? "Video file" : "Short video"}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Select the video you want to upload.
              </p>
            </div>

            <label className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 text-center transition hover:bg-muted/60">
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoChange}
                disabled={uploading}
              />

              {videoFile ? (
                <>
                  <FileVideo className="mb-3 size-10" />

                  <p className="max-w-full truncate font-medium">
                    {videoFile.name}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </>
              ) : (
                <>
                  <UploadCloud className="mb-3 size-10 text-muted-foreground" />

                  <p className="font-medium">Select video</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    MP4, WebM, MOV and other video formats
                  </p>
                </>
              )}
            </label>
          </section>

          {/* Thumbnail */}
          <section className="rounded-2xl border border-border p-5">
            <div className="mb-4">
              <h2 className="font-semibold">Thumbnail</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Add a custom thumbnail for your
                {mode === "video" ? " video." : " Short."}
              </p>
            </div>

            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThumbnailChange}
                disabled={uploading}
              />

              {thumbnailPreview ? (
                <div className="relative aspect-video max-w-[500px] overflow-hidden rounded-xl border border-border">
                  <img
                    src={thumbnailPreview}
                    alt="Thumbnail preview"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition hover:bg-black/30">
                    <ImagePlus className="size-8 text-white opacity-0 transition group-hover:opacity-100" />
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[160px] max-w-[500px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30">
                  <ImagePlus className="mb-3 size-8 text-muted-foreground" />

                  <p className="font-medium">Choose thumbnail</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    JPG, PNG, WebP
                  </p>
                </div>
              )}
            </label>
          </section>

          {/* Details */}
          <section className="space-y-5 rounded-2xl border border-border p-5">
            <div>
              <h2 className="font-semibold">Details</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Tell viewers about your content.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>

              <Input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Add a title"
                maxLength={150}
                disabled={uploading}
              />

              <p className="text-right text-xs text-muted-foreground">
                {title.length}/150
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>

              <Textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Tell viewers about your video"
                rows={6}
                disabled={uploading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>

              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                disabled={uploading || loadingCategories}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">
                  {loadingCategories
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Progress */}
          {uploading && (
            <section className="rounded-2xl border border-border p-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium">Uploading...</span>

                <span>{uploadProgress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground transition-all duration-300"
                  style={{
                    width: `${uploadProgress}%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                Please don't close this page while your upload is in progress.
              </p>
            </section>
          )}

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              disabled={uploading}
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="rounded-full px-6"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadCloud className="mr-2 size-4" />
                  Upload {mode === "video" ? "video" : "Short"}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Upload;
```

===============================================================================
FILE: client/src/components/userlayout/UserLayout.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

function UserLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchValue, setSearchValue] = useState("");

  const [theme, setThemeState] = useState(
    () => localStorage.getItem("youtube-theme") || "system",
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
  }, [theme]);

  const toggleDesktopSidebar = () => {
    setSidebarCollapsed((value) => !value);
  };

  const openMobileSidebar = () => {
    setMobileSidebarOpen(true);
  };

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        onMenuClick={() => {
          if (window.innerWidth < 1024) {
            openMobileSidebar();
          } else {
            toggleDesktopSidebar();
          }
        }}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        theme={theme}
        setTheme={setTheme}
      />

      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={closeMobileSidebar}
      />

      <main
        className={`min-h-screen pt-16 transition-[padding] duration-200 ${
          sidebarCollapsed ? "lg:pl-[76px]" : "lg:pl-[240px]"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;
```

===============================================================================
FILE: client/src/components/userlayout/Watch.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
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
import ReportDialog from "./ReportDialog";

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
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [subscriberLoading, setSubscriberLoading] = useState(false);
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
  const [reportOpen, setReportOpen] = useState(false);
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

        try {
          await API.post(`/views/videos/${id}`);
        } catch (viewError) {
          console.error("Failed to increment video view:", viewError);
        }

        try {
          await API.post(`/history/videos/${id}`);
        } catch (historyError) {
          console.error("Failed to add video to history:", historyError);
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
    if (!video?.owner?._id) return;

    const loadSubscriberCount = async () => {
      setSubscriberLoading(true);

      try {
        const { data } = await API.get(
          `/subscriptions/${video.owner._id}/subscribers`,
        );

        setSubscriberCount(Number(data.total || 0));
      } catch (err) {
        console.error("Failed to load subscriber count:", err);
      } finally {
        setSubscriberLoading(false);
      }
    };

    loadSubscriberCount();
  }, [video?.owner?._id]);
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
    setReportOpen(true);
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

        setSubscriberCount((current) => Math.max(0, current - 1));
      } else {
        await API.post(`/subscriptions/${video.owner._id}`);

        setSubscribed(true);

        setSubscriberCount((current) => current + 1);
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

                  <p className="text-xs text-muted-foreground">
                    {subscriberLoading
                      ? "Loading subscribers..."
                      : `${subscriberCount.toLocaleString()} ${
                          subscriberCount === 1 ? "subscriber" : "subscribers"
                        }`}
                  </p>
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

      <ReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        targetType="video"
        targetId={video._id}
        targetTitle={video.title}
      />
    </main>
  );
}

export default Watch;
```

===============================================================================
FILE: client/src/components/userlayout/WatchLater.jsx
===============================================================================

```jsx
import { useEffect, useState } from "react";
import {
  Clock3,
  EllipsisVertical,
  Loader2,
  Trash2,
  Play,
  ListVideo,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatDate(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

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

  return `${Math.floor(months / 12)} year${
    Math.floor(months / 12) === 1 ? "" : "s"
  } ago`;
}

function formatDuration(seconds = 0) {
  if (!seconds) return "";

  const total = Math.floor(Number(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(
      secs,
    ).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function WatchLater() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadWatchLater = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await API.get("/watch-later");

        setVideos(Array.isArray(data.videos) ? data.videos : []);
        setShorts(Array.isArray(data.shorts) ? data.shorts : []);
      } catch (err) {
        console.error("Watch later error:", err);

        setError(err.response?.data?.message || "Failed to load Watch Later.");
      } finally {
        setLoading(false);
      }
    };

    loadWatchLater();
  }, [authLoading, user, navigate]);

  const removeVideo = async (videoId) => {
    try {
      await API.delete(`/watch-later/videos/${videoId}`);

      setVideos((current) => current.filter((video) => video._id !== videoId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove watch later video error:", err);

      window.alert(err.response?.data?.message || "Failed to remove video.");
    }
  };

  const removeShort = async (shortId) => {
    try {
      await API.delete(`/watch-later/shorts/${shortId}`);

      setShorts((current) => current.filter((short) => short._id !== shortId));

      setOpenMenu(null);
    } catch (err) {
      console.error("Remove watch later short error:", err);

      window.alert(err.response?.data?.message || "Failed to remove short.");
    }
  };

  const clearAll = async () => {
    if (clearing) return;

    const confirmed = window.confirm(
      "Remove all videos and shorts from Watch Later?",
    );

    if (!confirmed) return;

    setClearing(true);

    try {
      await API.delete("/watch-later");

      setVideos([]);
      setShorts([]);
    } catch (err) {
      console.error("Clear watch later error:", err);

      window.alert(
        err.response?.data?.message || "Failed to clear Watch Later.",
      );
    } finally {
      setClearing(false);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
          <Clock3 className="mb-4 size-10 text-muted-foreground" />

          <h1 className="text-xl font-semibold">Watch Later</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>

          <Button
            className="mt-5 rounded-full"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
        </div>
      </main>
    );
  }

  const totalItems = videos.length + shorts.length;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-8 md:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <Clock3 className="size-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Watch later</h1>

              <p className="text-sm text-muted-foreground">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
            </div>
          </div>

          {totalItems > 0 && (
            <Button
              variant="outline"
              onClick={clearAll}
              disabled={clearing}
              className="rounded-full"
            >
              <Trash2 className="mr-2 size-4" />

              {clearing ? "Clearing..." : "Clear all"}
            </Button>
          )}
        </div>

        {/* Empty state */}
        {totalItems === 0 && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <Clock3 className="mb-5 size-16 text-muted-foreground" />

            <h2 className="text-xl font-semibold">No videos saved for later</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Videos and Shorts you save for later will appear here.
            </p>

            <Button className="mt-5 rounded-full" onClick={() => navigate("/")}>
              Browse videos
            </Button>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <section>
            <h2 className="mb-5 text-lg font-semibold">Videos</h2>

            <div className="space-y-4">
              {videos.map((video) => {
                const owner = video.owner || {};

                return (
                  <article
                    key={video._id}
                    className="group flex gap-4 rounded-xl p-2 transition-colors hover:bg-muted/50"
                  >
                    {/* Thumbnail */}
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${video._id}`)}
                      className="relative aspect-video w-[220px] shrink-0 overflow-hidden rounded-lg bg-muted sm:w-[280px]"
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />

                      {video.duration > 0 && (
                        <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-xs font-medium text-white">
                          {formatDuration(video.duration)}
                        </span>
                      )}
                    </button>

                    {/* Content */}
                    <div className="min-w-0 flex-1 py-1">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="line-clamp-2 text-left text-base font-semibold leading-6 hover:text-foreground"
                        >
                          {video.title}
                        </button>

                        <div className="relative ml-auto shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenu((current) =>
                                current === video._id ? null : video._id,
                              )
                            }
                            className="flex size-8 items-center justify-center rounded-full hover:bg-muted"
                          >
                            <EllipsisVertical className="size-4" />
                          </button>

                          {openMenu === video._id && (
                            <div className="absolute right-0 top-9 z-20 w-48 rounded-xl border border-border bg-popover p-1 shadow-lg">
                              <button
                                type="button"
                                onClick={() => removeVideo(video._id)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-muted"
                              >
                                <Trash2 className="size-4" />
                                Remove from Watch later
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/channel/${owner._id}`)}
                        className="mt-2 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <Avatar className="size-6">
                          <AvatarImage
                            src={owner.imageUrl || owner.profilePic}
                          />

                          <AvatarFallback>
                            {(owner.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        {owner.name || "Unknown channel"}
                      </button>

                      <p className="mt-2 text-xs text-muted-foreground">
                        {formatViews(video.views)} views
                        {" · "}
                        {formatDate(video.createdAt)}
                      </p>

                      {video.description && (
                        <p className="mt-2 line-clamp-2 hidden text-sm text-muted-foreground md:block">
                          {video.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Shorts */}
        {shorts.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <Play className="size-5 fill-current" />

              <h2 className="text-lg font-semibold">Shorts</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {shorts.map((short) => (
                <article key={short._id} className="group relative">
                  <button
                    type="button"
                    onClick={() => navigate(`/shorts/${short._id}`)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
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
                  </button>

                  <button
                    type="button"
                    onClick={() => removeShort(short._id)}
                    className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    title="Remove from Watch later"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default WatchLater;
```

===============================================================================
FILE: client/src/components/userlayout/You.jsx
===============================================================================

```jsx
import { useEffect, useMemo, useState } from "react";
import {
  Clock3,
  History,
  ListVideo,
  Loader2,
  Play,
  ThumbsUp,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import NotificationBell from "./NotificationBell";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function formatDate(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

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

  return new Date(date).toLocaleDateString();
}

function You() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [playlists, setPlaylists] = useState([]);

  const [subscriberCount, setSubscriberCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [subscriberLoading, setSubscriberLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadData = async () => {
      setLoading(true);
      setError("");

      try {
        const [videosResponse, shortsResponse, playlistsResponse] =
          await Promise.all([
            API.get("/videos"),
            API.get("/shorts"),
            API.get("/playlists"),
          ]);

        const allVideos = Array.isArray(videosResponse.data)
          ? videosResponse.data
          : [];

        const allShorts = Array.isArray(shortsResponse.data)
          ? shortsResponse.data
          : [];

        const allPlaylists = Array.isArray(playlistsResponse.data)
          ? playlistsResponse.data
          : [];

        const currentUserId = String(user._id);

        setVideos(
          allVideos.filter(
            (video) =>
              String(video.owner?._id || video.owner) === currentUserId,
          ),
        );

        setShorts(
          allShorts.filter(
            (short) =>
              String(short.owner?._id || short.owner) === currentUserId,
          ),
        );

        setPlaylists(allPlaylists);
      } catch (err) {
        console.error("Failed to load You page:", err);

        setError(err.response?.data?.message || "Failed to load your content.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (authLoading || !user?._id) return;

    const loadSubscriberCount = async () => {
      setSubscriberLoading(true);

      try {
        const { data } = await API.get(
          `/subscriptions/${user._id}/subscribers`,
        );

        setSubscriberCount(Number(data.total || 0));
      } catch (err) {
        console.error("Failed to load subscriber count:", err);

        setSubscriberCount(0);
      } finally {
        setSubscriberLoading(false);
      }
    };

    loadSubscriberCount();
  }, [authLoading, user?._id]);

  const sortedVideos = useMemo(() => {
    return [...videos].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [videos]);

  const sortedShorts = useMemo(() => {
    return [...shorts].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [shorts]);

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
          <UserRound className="mb-4 size-12 text-muted-foreground" />

          <h1 className="text-xl font-semibold">Unable to load your page</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>

          <Button
            className="mt-5 rounded-full"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8">
        {/* Profile */}
        <section className="rounded-2xl bg-muted/50 p-5 md:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Avatar className="size-24 sm:size-28">
              <AvatarImage
                src={user?.imageUrl || user?.profilePic}
                alt={user?.name || "You"}
              />

              <AvatarFallback className="text-2xl">
                {(user?.name || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold md:text-3xl">
                {user?.name || "Your channel"}
              </h1>

              <p className="mt-1 text-sm text-muted-foreground">
                @{user?.username || user?.name || "user"}
              </p>

              <p className="mt-2 text-sm text-muted-foreground">
                {subscriberLoading
                  ? "Loading subscribers..."
                  : `${subscriberCount.toLocaleString()} ${
                      subscriberCount === 1 ? "subscriber" : "subscribers"
                    }`}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => navigate(`/channel/${user?._id}`)}
                >
                  View channel
                </Button>
                <NotificationBell />
              </div>
            </div>
          </div>
        </section>

        {/* Quick navigation */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Your activity</h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => navigate("/history")}
              className="flex items-center gap-3 rounded-xl bg-muted/60 p-4 text-left transition-colors hover:bg-muted"
            >
              <History className="size-5" />

              <div>
                <p className="text-sm font-semibold">History</p>

                <p className="text-xs text-muted-foreground">Watch history</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/watch-later")}
              className="flex items-center gap-3 rounded-xl bg-muted/60 p-4 text-left transition-colors hover:bg-muted"
            >
              <Clock3 className="size-5" />

              <div>
                <p className="text-sm font-semibold">Watch later</p>

                <p className="text-xs text-muted-foreground">Saved videos</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/playlists")}
              className="flex items-center gap-3 rounded-xl bg-muted/60 p-4 text-left transition-colors hover:bg-muted"
            >
              <ListVideo className="size-5" />

              <div>
                <p className="text-sm font-semibold">Playlists</p>

                <p className="text-xs text-muted-foreground">
                  {playlists.length}{" "}
                  {playlists.length === 1 ? "playlist" : "playlists"}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/liked-videos")}
              className="flex items-center gap-3 rounded-xl bg-muted/60 p-4 text-left transition-colors hover:bg-muted"
            >
              <ThumbsUp className="size-5" />

              <div>
                <p className="text-sm font-semibold">Liked videos</p>

                <p className="text-xs text-muted-foreground">
                  Videos you liked
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Videos */}
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your videos</h2>

            {videos.length > 0 && (
              <span className="text-sm text-muted-foreground">
                {videos.length} {videos.length === 1 ? "video" : "videos"}
              </span>
            )}
          </div>

          {sortedVideos.length === 0 ? (
            <div className="rounded-xl border border-border p-10 text-center">
              <Play className="mx-auto mb-3 size-9 text-muted-foreground" />

              <h3 className="font-semibold">No videos yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Videos you upload will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedVideos.map((video) => (
                <article key={video._id} className="group min-w-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/watch/${video._id}`)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-5">
                      {video.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatViews(video.views)} views ·{" "}
                      {formatDate(video.createdAt)}
                    </p>
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Shorts */}
        <section className="mt-12">
          <h2 className="mb-5 text-xl font-semibold">Your Shorts</h2>

          {sortedShorts.length === 0 ? (
            <div className="rounded-xl border border-border p-10 text-center">
              <Play className="mx-auto mb-3 size-9 text-muted-foreground" />

              <h3 className="font-semibold">No Shorts yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Shorts you upload will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {sortedShorts.map((short) => (
                <article key={short._id} className="group">
                  <button
                    type="button"
                    onClick={() => navigate(`/shorts/${short._id}`)}
                    className="block w-full text-left"
                  >
                    <div className="aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                      <img
                        src={short.thumbnailUrl}
                        alt={short.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>

                    <h3 className="mt-2 line-clamp-2 text-sm font-semibold">
                      {short.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatViews(short.views)} views
                    </p>
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Playlists */}
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your playlists</h2>

            <Button
              variant="ghost"
              className="rounded-full"
              onClick={() => navigate("/playlists")}
            >
              See all
            </Button>
          </div>

          {playlists.length === 0 ? (
            <div className="rounded-xl border border-border p-10 text-center">
              <ListVideo className="mx-auto mb-3 size-9 text-muted-foreground" />

              <h3 className="font-semibold">No playlists yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Create a playlist to organize your videos.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {playlists.slice(0, 4).map((playlist) => (
                <button
                  key={playlist._id}
                  type="button"
                  onClick={() => navigate(`/playlists/${playlist._id}`)}
                  className="group text-left"
                >
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-muted">
                    <ListVideo className="size-12 text-muted-foreground transition-transform group-hover:scale-110" />

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                      <p className="text-sm font-medium text-white">
                        {playlist.videos?.length || 0} videos
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-sm font-semibold">
                    {playlist.name}
                  </h3>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {playlist.description || "No description"}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default You;
```

===============================================================================
FILE: client/src/index.css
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
FILE: client/src/lib/utils.js
===============================================================================

```js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

===============================================================================
FILE: client/src/main.jsx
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
```

===============================================================================
FILE: client/src/styles/theme.css
===============================================================================

```css
h1{
    font-size: 2rem;
}
```

===============================================================================
FILE: client/tailwind.config.js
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
FILE: client/vite.config.js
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

===============================================================================
FILE: README.md
===============================================================================

```md
# Youtube

> Generated by [merncraft](https://www.npmjs.com/package/merncraft).

## Project structure

```
Youtube/
├── client/                 # React + Vite frontend
│   ├── src/components/    # Public, auth, user and admin UI
│   ├── src/styledcomponents/
│   ├── src/config/
│   ├── src/styles/
│   └── src/App.jsx
└── server/                 # Express + MongoDB backend
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── index.js
```

## Getting started

### Backend

```bash
cd server
npm run dev
```

Configure `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
CLERK_PUBLISHABLE_KEY=pk_test_or_pk_live_key
CLERK_SECRET_KEY=sk_test_or_sk_live_key
CLERK_AUTHORIZED_PARTIES=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend

```bash
cd client
npm run dev
```

Configure `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_or_pk_live_key
VITE_CLERK_SIGN_IN_URL=/login
VITE_CLERK_SIGN_UP_URL=/register
VITE_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/auth/callback
VITE_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/auth/callback
```

Open `http://localhost:5173`.

## Theme and styling

Colors and theme variables are in `client/src/styles/theme.css`.
The homepage uses the **editorial-split** hero.
Change `heroStyle` in `client/src/config/site.js` to switch hero designs.

## Authentication

Generated mode: **Clerk**.

Clerk authentication uses Clerk React and Clerk Express. Clerk identities are synchronized with MongoDB.

After authentication, required profile fields are checked before the user enters the dashboard.

### Auth routes

```
POST   /api/auth/logout
GET    /api/auth/me
PUT    /api/auth/profile
PUT    /api/auth/profile-pic
```

## Roles

| Role | Access |
|---|---|
| Guest | Public pages |
| User | Dashboard, feedback and profile |
| Admin | User access plus the admin panel |

Make a user an admin in MongoDB:

```js
db.users.updateOne(
  { email: "you@example.com" },
  { $set: { role: "admin" } }
)
```

## Interactive components

Import reusable components from `client/src/styledcomponents/index.ts`:

```jsx
import {
  MagneticButton,
  HoverImageReveal,
  GravityGallery,
} from "./styledcomponents";
```

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| Styling | Tailwind CSS v3 + premium CSS |
| Motion | Framer Motion, GSAP, Matter.js |
| HTTP | Axios with credentials and optional Clerk bearer tokens |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | Clerk |
| Uploads | Cloudinary and Multer |

## License

MIT
```

===============================================================================
FILE: server/config/cloudinaryConfig.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
```

===============================================================================
FILE: server/controllers/adminController.js
===============================================================================

```js
import { clerkClient } from "@clerk/express";
import User from "../models/User.js";

// ─── GET ALL USERS ───────────────────────────────────────
export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }
    const users = await User.find().select("-clerkId -password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// ─── BAN / UNBAN USER ────────────────────────────────────
export const toggleBanUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot ban your own account." });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isBanned = !user.isBanned;
    await User.findByIdAndUpdate(user._id, { $set: { isBanned } }, { runValidators: false });

    res.status(200).json({
      message: isBanned ? "User banned successfully." : "User unbanned successfully.",
      isBanned,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── CHANGE USER ROLE ────────────────────────────────────
export const changeUserRole = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    const { role } = req.body;

    if (!role || !["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Role must be user or admin." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot change your own role." });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: false }
    ).select("-clerkId -password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ message: "Role updated successfully.", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

```

===============================================================================
FILE: server/controllers/commentController.js
===============================================================================

```js
import { Comment } from "../models/Comment.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";
import { Notification } from "../models/Notification.js";
// ─── CREATE VIDEO COMMENT ──────────────────────────────────

export const createVideoComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { videoId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      user: req.user._id,
      video: videoId,
    });

    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );
    

    video = await Video.findById(videoId);

    if (video && video.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: video.owner,
        sender: req.user._id,
        type: "comment",
        message: `${req.user.name || "Someone"} commented on your video.`,
        video: video._id,
        comment: comment._id,
      });
    }
    res.status(201).json({
      message: "Comment added successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Create video comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add comment.",
    });
  }
};

// ─── GET VIDEO COMMENTS ────────────────────────────────────

export const getVideoComments = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const comments = await Comment.find({ video: videoId })
      .populate("user", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("Get video comments error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch comments.",
    });
  }
};

// ─── CREATE SHORT COMMENT ──────────────────────────────────

export const createShortComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { shortId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      user: req.user._id,
      short: shortId,
    });
    await Notification.create({
      recipient: short.owner,
      sender: req.user._id,
      type: "comment",
      message: `${req.user.name || "Someone"} commented on your Short.`,
      short: short._id,
      comment: comment._id,
    });
    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );

    res.status(201).json({
      message: "Comment added successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Create short comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add comment.",
    });
  }
};

// ─── GET SHORT COMMENTS ────────────────────────────────────

export const getShortComments = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const comments = await Comment.find({ short: shortId })
      .populate("user", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("Get short comments error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch comments.",
    });
  }
};

// ─── UPDATE COMMENT ─────────────────────────────────────────

export const updateComment = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Comment content is required.",
      });
    }

    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found.",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this comment.",
      });
    }

    comment.content = content.trim();

    await comment.save();

    const populatedComment = await comment.populate(
      "user",
      "name imageUrl profilePic",
    );

    res.status(200).json({
      message: "Comment updated successfully.",
      comment: populatedComment,
    });
  } catch (err) {
    console.error("Update comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid comment ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update comment.",
    });
  }
};

// ─── DELETE COMMENT ─────────────────────────────────────────

export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found.",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this comment.",
      });
    }

    await Comment.findByIdAndDelete(comment._id);

    res.status(200).json({
      message: "Comment deleted successfully.",
    });
  } catch (err) {
    console.error("Delete comment error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid comment ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete comment.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/exploreController.js
===============================================================================

```js
import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── GET ALL CATEGORIES ────────────────────────────────────

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 }).lean();

    res.status(200).json(categories);
  } catch (err) {
    console.error("Get categories error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch categories.",
    });
  }
};

// ─── GET CONTENT BY CATEGORY ────────────────────────────────

export const getCategoryContent = async (req, res) => {
  try {
    const { slug } = req.params;

    const category = await Category.findOne({
      slug: slug.toLowerCase(),
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videos, shorts] = await Promise.all([
      Video.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      category,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get category content error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch category content.",
    });
  }
};

// ─── CREATE CATEGORY ────────────────────────────────────────

export const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Category name is required.",
      });
    }

    const generatedSlug =
      slug?.trim().toLowerCase() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const existingCategory = await Category.findOne({
      $or: [{ name: name.trim() }, { slug: generatedSlug }],
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "Category already exists.",
      });
    }

    const category = await Category.create({
      name: name.trim(),
      slug: generatedSlug,
      description: description?.trim() || "",
    });

    res.status(201).json({
      message: "Category created successfully.",
      category,
    });
  } catch (err) {
    console.error("Create category error:", err);

    res.status(500).json({
      message: err.message || "Failed to create category.",
    });
  }
};

// ─── UPDATE CATEGORY ────────────────────────────────────────

export const updateCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Category name cannot be empty.",
        });
      }

      category.name = name.trim();
    }

    if (slug !== undefined) {
      if (!slug.trim()) {
        return res.status(400).json({
          message: "Category slug cannot be empty.",
        });
      }

      category.slug = slug.trim().toLowerCase();
    }

    if (description !== undefined) {
      category.description = description.trim();
    }

    await category.save();

    res.status(200).json({
      message: "Category updated successfully.",
      category,
    });
  } catch (err) {
    console.error("Update category error:", err);

    res.status(500).json({
      message: err.message || "Failed to update category.",
    });
  }
};

// ─── DELETE CATEGORY ────────────────────────────────────────

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videoCount, shortCount] = await Promise.all([
      Video.countDocuments({ category: category._id }),
      Short.countDocuments({ category: category._id }),
    ]);

    if (videoCount > 0 || shortCount > 0) {
      return res.status(400).json({
        message: "Cannot delete a category that contains videos or shorts.",
      });
    }

    await Category.findByIdAndDelete(category._id);

    res.status(200).json({
      message: "Category deleted successfully.",
    });
  } catch (err) {
    console.error("Delete category error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete category.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/feedbackController.js
===============================================================================

```js
import Feedback from "../models/Feedback.js";

/**
 * Create feedback
 * POST /api/feedback
 */
export const createFeedback = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Feedback message is required",
      });
    }

    if (message.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Feedback cannot exceed 2000 characters",
      });
    }

    // req.user should be populated by your auth middleware
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const feedback = await Feedback.create({
      user: userId,
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback,
    });
  } catch (error) {
    console.error("Create feedback error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit feedback",
    });
  }
};

/**
 * Get current user's feedback
 * GET /api/feedback/my
 */
export const getMyFeedback = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const feedback = await Feedback.find({
      user: userId,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      feedback,
    });
  } catch (error) {
    console.error("Get feedback error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch feedback",
    });
  }
};
```

===============================================================================
FILE: server/controllers/historyController.js
===============================================================================

```js
import { History } from "../models/History.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── ADD VIDEO TO HISTORY ───────────────────────────────────

export const addVideoToHistory = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    // Update existing entry so it becomes the latest item.
    const history = await History.findOneAndUpdate(
      {
        user: req.user._id,
        video: videoId,
      },
      {
        $set: {
          short: null,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          user: req.user._id,
          video: videoId,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      message: "Video added to history.",
      history,
    });
  } catch (err) {
    console.error("Add video history error:", err);

    res.status(500).json({
      message: err.message || "Failed to add video to history.",
    });
  }
};

// ─── ADD SHORT TO HISTORY ──────────────────────────────────

export const addShortToHistory = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const history = await History.findOneAndUpdate(
      {
        user: req.user._id,
        short: shortId,
      },
      {
        $set: {
          video: null,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          user: req.user._id,
          short: shortId,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      message: "Short added to history.",
      history,
    });
  } catch (err) {
    console.error("Add short history error:", err);

    res.status(500).json({
      message: err.message || "Failed to add short to history.",
    });
  }
};

// ─── GET MY HISTORY ─────────────────────────────────────────

export const getHistory = async (req, res) => {
  try {
    const items = await History.find({
      user: req.user._id,
    })
      .populate({
        path: "video",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "short",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ updatedAt: -1 });

    const videos = [];
    const shorts = [];

    items.forEach((item) => {
      if (item.video) {
        videos.push({
          ...item.video.toObject(),
          watchedAt: item.updatedAt,
        });
      }

      if (item.short) {
        shorts.push({
          ...item.short.toObject(),
          watchedAt: item.updatedAt,
        });
      }
    });

    res.status(200).json({
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get history error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch history.",
    });
  }
};

// ─── REMOVE VIDEO FROM HISTORY ─────────────────────────────

export const removeVideoFromHistory = async (req, res) => {
  try {
    const { videoId } = req.params;

    const result = await History.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!result) {
      return res.status(404).json({
        message: "Video is not in your history.",
      });
    }

    res.status(200).json({
      message: "Video removed from history.",
    });
  } catch (err) {
    console.error("Remove video from history error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from history.",
    });
  }
};

// ─── REMOVE SHORT FROM HISTORY ─────────────────────────────

export const removeShortFromHistory = async (req, res) => {
  try {
    const { shortId } = req.params;

    const result = await History.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!result) {
      return res.status(404).json({
        message: "Short is not in your history.",
      });
    }

    res.status(200).json({
      message: "Short removed from history.",
    });
  } catch (err) {
    console.error("Remove short from history error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from history.",
    });
  }
};

// ─── CLEAR HISTORY ──────────────────────────────────────────

export const clearHistory = async (req, res) => {
  try {
    await History.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      message: "Watch history cleared successfully.",
    });
  } catch (err) {
    console.error("Clear history error:", err);

    res.status(500).json({
      message: err.message || "Failed to clear watch history.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/likeController.js
===============================================================================

```js
import { Like } from "../models/Like.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";
import { Notification } from "../models/Notification.js";
// ─── LIKE VIDEO ─────────────────────────────────────────────

export const likeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const existingLike = await Like.findOne({
      user: req.user._id,
      video: videoId,
    });

    if (existingLike) {
      return res.status(400).json({
        message: "You already liked this video.",
      });
    }

    await Like.create({
      user: req.user._id,
      video: videoId,
    });

    const likes = await Like.countDocuments({
      video: videoId,
    });
    if (video.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: video.owner,
        sender: req.user._id,
        type: "like",
        message: `${req.user.name || "Someone"} liked your video.`,
        video: video._id,
      });
    }
    res.status(201).json({
      message: "Video liked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Like video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to like video.",
    });
  }
};

// ─── UNLIKE VIDEO ───────────────────────────────────────────

export const unlikeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    const like = await Like.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!like) {
      return res.status(404).json({
        message: "You have not liked this video.",
      });
    }

    const likes = await Like.countDocuments({
      video: videoId,
    });

    res.status(200).json({
      message: "Video unliked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Unlike video error:", err);

    res.status(500).json({
      message: err.message || "Failed to unlike video.",
    });
  }
};

// ─── LIKE SHORT ─────────────────────────────────────────────

export const likeShort = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const existingLike = await Like.findOne({
      user: req.user._id,
      short: shortId,
    });

    if (existingLike) {
      return res.status(400).json({
        message: "You already liked this short.",
      });
    }

    await Like.create({
      user: req.user._id,
      short: shortId,
    });

    const likes = await Like.countDocuments({
      short: shortId,
    });
    if (short.owner.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: short.owner,
        sender: req.user._id,
        type: "like",
        message: `${req.user.name || "Someone"} liked your Short.`,
        short: short._id,
      });
    }
    res.status(201).json({
      message: "Short liked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Like short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to like short.",
    });
  }
};

// ─── UNLIKE SHORT ───────────────────────────────────────────

export const unlikeShort = async (req, res) => {
  try {
    const { shortId } = req.params;

    const like = await Like.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!like) {
      return res.status(404).json({
        message: "You have not liked this short.",
      });
    }

    const likes = await Like.countDocuments({
      short: shortId,
    });

    res.status(200).json({
      message: "Short unliked successfully.",
      likes,
    });
  } catch (err) {
    console.error("Unlike short error:", err);

    res.status(500).json({
      message: err.message || "Failed to unlike short.",
    });
  }
};

// ─── GET VIDEO LIKE STATUS ─────────────────────────────────

export const getVideoLikeStatus = async (req, res) => {
  try {
    const { videoId } = req.params;

    const likes = await Like.countDocuments({
      video: videoId,
    });

    const liked = await Like.exists({
      user: req.user._id,
      video: videoId,
    });

    res.status(200).json({
      likes,
      liked: Boolean(liked),
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to get like status.",
    });
  }
};

// ─── GET SHORT LIKE STATUS ────────────────────────────────

export const getShortLikeStatus = async (req, res) => {
  try {
    const { shortId } = req.params;

    const likes = await Like.countDocuments({
      short: shortId,
    });

    const liked = await Like.exists({
      user: req.user._id,
      short: shortId,
    });

    res.status(200).json({
      likes,
      liked: Boolean(liked),
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to get like status.",
    });
  }
};

// ─── GET MY LIKED VIDEOS ─────────────────────────────────────

export const getMyLikedVideos = async (req, res) => {
  try {
    const likes = await Like.find({
      user: req.user._id,
      video: { $exists: true, $ne: null },
    })
      .populate({
        path: "video",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const videos = likes
      .filter((like) => like.video)
      .map((like) => ({
        ...like.video.toObject(),
        likedAt: like.createdAt,
      }));

    res.status(200).json({
      videos,
      total: videos.length,
    });
  } catch (err) {
    console.error("Get my liked videos error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch liked videos.",
    });
  }
};


// ─── GET MY LIKED SHORTS ─────────────────────────────────────

export const getMyLikedShorts = async (req, res) => {
  try {
    const likes = await Like.find({
      user: req.user._id,
      short: { $exists: true, $ne: null },
    })
      .populate({
        path: "short",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const shorts = likes
      .filter((like) => like.short)
      .map((like) => ({
        ...like.short.toObject(),
        likedAt: like.createdAt,
      }));

    res.status(200).json({
      shorts,
      total: shorts.length,
    });
  } catch (err) {
    console.error("Get my liked shorts error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch liked shorts.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/notificationController.js
===============================================================================

```js
import { Notification } from "../models/Notification.js";

// ─── GET MY NOTIFICATIONS ──────────────────────────────────

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user._id,
    })
      .populate("sender", "name imageUrl profilePic")
      .populate("video", "title thumbnailUrl")
      .populate("short", "title thumbnailUrl")
      .populate("comment", "content")
      .sort({
        createdAt: -1,
      })
      .limit(100);

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      notifications,
      unreadCount,
    });
  } catch (err) {
    console.error("Get notifications error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch notifications.",
    });
  }
};

// ─── GET UNREAD COUNT ──────────────────────────────────────

export const getUnreadNotificationCount = async (req, res) => {
  try {
    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.status(200).json({
      unreadCount,
    });
  } catch (err) {
    console.error("Get unread notification count error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch unread count.",
    });
  }
};

// ─── MARK ONE AS READ ──────────────────────────────────────

export const markNotificationAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        recipient: req.user._id,
      },
      {
        isRead: true,
      },
      {
        new: true,
      },
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found.",
      });
    }

    res.status(200).json({
      message: "Notification marked as read.",
      notification,
    });
  } catch (err) {
    console.error("Mark notification read error:", err);

    res.status(500).json({
      message: err.message || "Failed to update notification.",
    });
  }
};

// ─── MARK ALL AS READ ────────────────────────────────

export const markAllNotificationsAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        recipient: req.user._id,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
        },
      },
    );

    res.status(200).json({
      message: "All notifications marked as read.",
    });
  } catch (err) {
    console.error("Mark all notifications read error:", err);

    res.status(500).json({
      message: err.message || "Failed to update notifications.",
    });
  }
};

// ─── DELETE ONE ────────────────────────────────────────────

export const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      recipient: req.user._id,
    });

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found.",
      });
    }

    res.status(200).json({
      message: "Notification deleted successfully.",
    });
  } catch (err) {
    console.error("Delete notification error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete notification.",
    });
  }
};

// ─── DELETE ALL ────────────────────────────────────────────

export const clearNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({
      recipient: req.user._id,
    });

    res.status(200).json({
      message: "Notifications cleared successfully.",
    });
  } catch (err) {
    console.error("Clear notifications error:", err);

    res.status(500).json({
      message: err.message || "Failed to clear notifications.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/playlistController.js
===============================================================================

```js
import Playlist from "../models/Playlist.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── CREATE PLAYLIST ────────────────────────────────────────

export const createPlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Playlist name is required.",
      });
    }

    const playlist = await Playlist.create({
      name: name.trim(),
      description: description?.trim() || "",
      owner: req.user._id,
    });

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(201).json({
      message: "Playlist created successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Create playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to create playlist.",
    });
  }
};

// ─── GET MY PLAYLISTS ───────────────────────────────────────

export const getMyPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({
      owner: req.user._id,
    })
      .populate("owner", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(playlists);
  } catch (err) {
    console.error("Get playlists error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch playlists.",
    });
  }
};

// ─── GET SINGLE PLAYLIST ────────────────────────────────────

export const getPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate({
        path: "videos",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "shorts",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      });

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    res.status(200).json(playlist);
  } catch (err) {
    console.error("Get playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch playlist.",
    });
  }
};

// ─── UPDATE PLAYLIST ────────────────────────────────────────

export const updatePlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this playlist.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Playlist name cannot be empty.",
        });
      }

      playlist.name = name.trim();
    }

    if (description !== undefined) {
      playlist.description = description.trim();
    }

    await playlist.save();

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(200).json({
      message: "Playlist updated successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Update playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to update playlist.",
    });
  }
};

// ─── DELETE PLAYLIST ─────────────────────────────────────────

export const deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this playlist.",
      });
    }

    await Playlist.findByIdAndDelete(playlist._id);

    res.status(200).json({
      message: "Playlist deleted successfully.",
    });
  } catch (err) {
    console.error("Delete playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete playlist.",
    });
  }
};

// ─── ADD VIDEO TO PLAYLIST ──────────────────────────────────

export const addVideoToPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (playlist.videos.some((id) => id.toString() === videoId)) {
      return res.status(400).json({
        message: "Video is already in this playlist.",
      });
    }

    playlist.videos.push(videoId);

    await playlist.save();

    res.status(200).json({
      message: "Video added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add video to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add video to playlist.",
    });
  }
};

// ─── REMOVE VIDEO FROM PLAYLIST ─────────────────────────────

export const removeVideoFromPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const videoExists = playlist.videos.some(
      (video) => video.toString() === videoId,
    );

    if (!videoExists) {
      return res.status(404).json({
        message: "Video is not in this playlist.",
      });
    }

    playlist.videos = playlist.videos.filter(
      (video) => video.toString() !== videoId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Video removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove video from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from playlist.",
    });
  }
};

// ─── ADD SHORT TO PLAYLIST ─────────────────────────────────

export const addShortToPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (playlist.shorts.some((id) => id.toString() === shortId)) {
      return res.status(400).json({
        message: "Short is already in this playlist.",
      });
    }

    playlist.shorts.push(shortId);

    await playlist.save();

    res.status(200).json({
      message: "Short added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add short to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add short to playlist.",
    });
  }
};

// ─── REMOVE SHORT FROM PLAYLIST ─────────────────────────────

export const removeShortFromPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const shortExists = playlist.shorts.some(
      (short) => short.toString() === shortId,
    );

    if (!shortExists) {
      return res.status(404).json({
        message: "Short is not in this playlist.",
      });
    }

    playlist.shorts = playlist.shorts.filter(
      (short) => short.toString() !== shortId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Short removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove short from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from playlist.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/reportController.js
===============================================================================

```js
import mongoose from "mongoose";

import Report from "../models/Report.js";
import {Video} from "../models/Video.js";
import User from "../models/User.js";

const VALID_REASONS = [
  "sexual_content",
  "violent_or_repulsive",
  "hateful_or_abusive",
  "harmful_or_dangerous",
  "spam_or_misleading",
  "copyright",
  "other",
];

const VALID_TARGET_TYPES = ["video", "short", "channel"];

/*
|--------------------------------------------------------------------------
| Create report
|--------------------------------------------------------------------------
*/

export const createReport = async (req, res) => {
  try {
    const { targetType, targetId, reason, description = "" } = req.body;

    if (!targetType || !targetId || !reason) {
      return res.status(400).json({
        message: "targetType, targetId and reason are required.",
      });
    }

    if (!VALID_TARGET_TYPES.includes(targetType)) {
      return res.status(400).json({
        message: "Invalid report target.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({
        message: "Invalid target ID.",
      });
    }

    if (!VALID_REASONS.includes(reason)) {
      return res.status(400).json({
        message: "Invalid report reason.",
      });
    }

    if (description && description.length > 1000) {
      return res.status(400).json({
        message: "Description cannot exceed 1000 characters.",
      });
    }

    /*
     * Find the target so we can store a useful
     * title/name in the report.
     */

    let target;
    let targetTitle = "";

    if (targetType === "video" || targetType === "short") {
      target = await Video.findById(targetId).select("title");

      if (!target) {
        return res.status(404).json({
          message: "Content not found.",
        });
      }

      targetTitle = target.title || "";
    }

    if (targetType === "channel") {
      target = await User.findById(targetId).select("name");

      if (!target) {
        return res.status(404).json({
          message: "Channel not found.",
        });
      }

      targetTitle = target.name || "";
    }

    /*
     * Prevent the same user from repeatedly
     * reporting the exact same content/reason.
     */

    const existingReport = await Report.findOne({
      reporter: req.user._id,
      targetType,
      targetId,
      reason,
      status: {
        $in: ["pending", "reviewing"],
      },
    });

    if (existingReport) {
      return res.status(409).json({
        message: "You have already reported this content for this reason.",
        report: existingReport,
      });
    }

    const report = await Report.create({
      reporter: req.user._id,
      targetType,
      targetId,
      targetTitle,
      reason,
      description: description.trim(),
    });

    return res.status(201).json({
      message: "Report submitted successfully.",
      report,
    });
  } catch (error) {
    console.error("Create report error:", error);

    return res.status(500).json({
      message: "Failed to submit report.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get current user's report history
|--------------------------------------------------------------------------
*/

export const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({
      reporter: req.user._id,
    })
      .sort({
        createdAt: -1,
      })
      .lean();

    return res.status(200).json({
      reports,
    });
  } catch (error) {
    console.error("Get report history error:", error);

    return res.status(500).json({
      message: "Failed to load report history.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get one report
|--------------------------------------------------------------------------
*/

export const getMyReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid report ID.",
      });
    }

    const report = await Report.findOne({
      _id: id,
      reporter: req.user._id,
    }).lean();

    if (!report) {
      return res.status(404).json({
        message: "Report not found.",
      });
    }

    return res.status(200).json({
      report,
    });
  } catch (error) {
    console.error("Get report error:", error);

    return res.status(500).json({
      message: "Failed to load report.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/searchController.js
===============================================================================

```js
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── SEARCH VIDEOS AND SHORTS ──────────────────────────────

export const searchContent = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Search query is required.",
      });
    }

    const searchQuery = q.trim();

    const searchRegex = new RegExp(searchQuery, "i");

    const [videos, shorts] = await Promise.all([
      Video.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      query: searchQuery,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Search content error:", err);

    res.status(500).json({
      message: err.message || "Failed to search content.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/shortController.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import { Short } from "../models/Short.js";
import { Category } from "../models/Category.js";

const uploadToCloudinary = (buffer, resourceType, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ─── CREATE SHORT ───────────────────────────────────────────

export const createShort = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required.",
      });
    }

    const categoryExists = await Category.exists({
      _id: category,
    });

    if (!categoryExists) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    if (!req.files?.video?.[0]) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    if (!req.files?.thumbnail?.[0]) {
      return res.status(400).json({
        message: "Thumbnail file is required.",
      });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail[0];

    const videoUpload = await uploadToCloudinary(
      videoFile.buffer,
      "video",
      "youtube/shorts",
    );

    let thumbnailUpload;

    try {
      thumbnailUpload = await uploadToCloudinary(
        thumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );
    } catch (error) {
      await deleteFromCloudinary(videoUpload.public_id, "video");
      throw error;
    }

    const short = await Short.create({
      title: title.trim(),
      description: description.trim(),

      videoUrl: videoUpload.secure_url,
      videoPublicId: videoUpload.public_id,

      thumbnailUrl: thumbnailUpload.secure_url,
      thumbnailPublicId: thumbnailUpload.public_id,

      owner: req.user._id,
      category,

      views: 0,
    });

    res.status(201).json({
      message: "Short uploaded successfully.",
      short,
    });
  } catch (err) {
    console.error("Create short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to upload short.",
    });
  }
};

// ─── GET ALL SHORTS ─────────────────────────────────────────

export const getShorts = async (req, res) => {
  try {
    const shorts = await Short.find()
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description")
      .sort({ createdAt: -1 });

    res.status(200).json(shorts);
  } catch (err) {
    console.error("Get shorts error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch shorts.",
    });
  }
};

// ─── GET SINGLE SHORT ──────────────────────────────────────

export const getShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description");

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    res.status(200).json(short);
  } catch (err) {
    console.error("Get short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch short.",
    });
  }
};

// ─── UPDATE SHORT ──────────────────────────────────────────

export const updateShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this short.",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Title cannot be empty.",
        });
      }

      short.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty.",
        });
      }

      short.description = description.trim();
    }

    if (category !== undefined) {
      const categoryExists = await Category.exists({
        _id: category,
      });

      if (!categoryExists) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      short.category = category;
    }

    const newVideoFile = req.files?.video?.[0];
    const newThumbnailFile = req.files?.thumbnail?.[0];

    let oldVideoPublicId;
    let oldThumbnailPublicId;

    if (newVideoFile) {
      const videoUpload = await uploadToCloudinary(
        newVideoFile.buffer,
        "video",
        "youtube/shorts",
      );

      oldVideoPublicId = short.videoPublicId;

      short.videoUrl = videoUpload.secure_url;
      short.videoPublicId = videoUpload.public_id;
    }

    if (newThumbnailFile) {
      const thumbnailUpload = await uploadToCloudinary(
        newThumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );

      oldThumbnailPublicId = short.thumbnailPublicId;

      short.thumbnailUrl = thumbnailUpload.secure_url;
      short.thumbnailPublicId = thumbnailUpload.public_id;
    }

    await short.save();

    if (oldVideoPublicId) {
      await deleteFromCloudinary(oldVideoPublicId, "video");
    }

    if (oldThumbnailPublicId) {
      await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    res.status(200).json({
      message: "Short updated successfully.",
      short,
    });
  } catch (err) {
    console.error("Update short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID or category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update short.",
    });
  }
};

// ─── DELETE SHORT ──────────────────────────────────────────

export const deleteShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this short.",
      });
    }

    await deleteFromCloudinary(short.videoPublicId, "video");
    await deleteFromCloudinary(short.thumbnailPublicId, "image");

    await Short.findByIdAndDelete(short._id);

    res.status(200).json({
      message: "Short deleted successfully.",
    });
  } catch (err) {
    console.error("Delete short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete short.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/subscriptionController.js
===============================================================================

```js
import { Subscription } from "../models/Subscription.js";
import User from "../models/User.js";
import { Notification } from "../models/Notification.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── SUBSCRIBE ──────────────────────────────────────────────

export const subscribe = async (req, res) => {
  try {
    const { channelId } = req.params;

    if (req.user._id.toString() === channelId) {
      return res.status(400).json({
        message: "You cannot subscribe to yourself.",
      });
    }

    const channel = await User.findById(channelId);

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const existingSubscription = await Subscription.findOne({
      subscriber: req.user._id,
      channel: channelId,
    });

    if (existingSubscription) {
      return res.status(400).json({
        message: "You are already subscribed to this channel.",
      });
    }

    await Subscription.create({
      subscriber: req.user._id,
      channel: channelId,
    });

    await Notification.create({
      recipient: channelId,
      sender: req.user._id,
      type: "subscribe",
      message: `${req.user.name || "Someone"} subscribed to your channel.`,
    });

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(201).json({
      message: "Subscribed successfully.",
      subscribed: true,
      subscriberCount,
    });
  } catch (err) {
    console.error("Subscribe error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to subscribe.",
    });
  }
};

// ─── UNSUBSCRIBE ────────────────────────────────────────────

export const unsubscribe = async (req, res) => {
  try {
    const { channelId } = req.params;

    const subscription = await Subscription.findOneAndDelete({
      subscriber: req.user._id,
      channel: channelId,
    });

    if (!subscription) {
      return res.status(404).json({
        message: "You are not subscribed to this channel.",
      });
    }

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(200).json({
      message: "Unsubscribed successfully.",
      subscribed: false,
      subscriberCount,
    });
  } catch (err) {
    console.error("Unsubscribe error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to unsubscribe.",
    });
  }
};

// ─── SUBSCRIPTION STATUS ───────────────────────────────────

export const getSubscriptionStatus = async (req, res) => {
  try {
    const { channelId } = req.params;

    const channel = await User.findById(channelId).select(
      "_id name imageUrl profilePic",
    );

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const subscription = await Subscription.findOne({
      subscriber: req.user._id,
      channel: channelId,
    });

    const subscriberCount = await Subscription.countDocuments({
      channel: channelId,
    });

    res.status(200).json({
      channel,
      subscribed: Boolean(subscription),
      subscriberCount,
    });
  } catch (err) {
    console.error("Get subscription status error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to get subscription status.",
    });
  }
};

// ─── GET MY SUBSCRIPTIONS ──────────────────────────────────
export const getMySubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({
      subscriber: req.user._id,
    })
      .populate("channel", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    const result = await Promise.all(
      subscriptions.map(async (subscription) => {
        const channel = subscription.channel;

        if (!channel) return null;

        const subscriberCount = await Subscription.countDocuments({
          channel: channel._id,
        });

        const videos = await Video.find({
          owner: channel._id,
        })
          .select(
            "title description thumbnailUrl videoUrl views duration createdAt owner",
          )
          .sort({ createdAt: -1 })
          .limit(6);

        const shorts = await Short.find({
          owner: channel._id,
        })
          .select(
            "title description thumbnailUrl videoUrl views createdAt owner",
          )
          .sort({ createdAt: -1 })
          .limit(6);

        return {
          _id: subscription._id,

          subscribedAt: subscription.createdAt,

          channel: {
            _id: channel._id,
            name: channel.name,
            imageUrl: channel.imageUrl,
            profilePic: channel.profilePic,
            subscriberCount,
          },

          videos,
          shorts,
        };
      }),
    );

    res.status(200).json({
      subscriptions: result.filter(Boolean),
    });
  } catch (err) {
    console.error("Get subscriptions error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch subscriptions.",
    });
  }
};
// ─── GET CHANNEL SUBSCRIBERS ────────────────────────────────

export const getChannelSubscribers = async (req, res) => {
  try {
    const { channelId } = req.params;

    const channel = await User.findById(channelId);

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found.",
      });
    }

    const subscriptions = await Subscription.find({
      channel: channelId,
    })
      .populate("subscriber", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json({
      subscribers: subscriptions,
      total: subscriptions.length,
    });
  } catch (err) {
    console.error("Get channel subscribers error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid channel ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch subscribers.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/userController.js
===============================================================================

```js
import User, {
  getProfileFieldDefinitions,
  getProfileStatus,
} from "../models/User.js";

import { v2 as cloudinary } from "cloudinary";

const publicUser = (user) => ({
  ...user.toObject(),
  password: undefined,
  ...getProfileStatus(user),
});

export const logout = async (req, res) => {
  res.status(200).json({ message: "Signed out successfully." });
};

export const getMe = async (req, res) => {
  try {
    res.status(200).json(publicUser(req.user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const profileFields = getProfileFieldDefinitions();
    const updates = {};

    profileFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field.name)) {
        updates[field.name] = req.body[field.name];
      }
    });

    if (Object.keys(updates).length === 0 && profileFields.length > 0) {
      return res
        .status(400)
        .json({ message: "No profile fields were provided." });
    }

    const candidate = new Map(
      profileFields.map((field) => [
        field.name,
        Object.prototype.hasOwnProperty.call(updates, field.name)
          ? updates[field.name]
          : req.user.get(field.name),
      ]),
    );

    const missing = profileFields
      .filter((field) => {
        const value = candidate.get(field.name);
        return (
          value === undefined ||
          value === null ||
          (typeof value === "string" && value.trim() === "")
        );
      })
      .map((field) => field.label);

    if (missing.length) {
      return res.status(400).json({
        message: `Please complete: ${missing.join(", ")}`,
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      message: "Profile updated successfully.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    if (req.user.profilePicPublicId) {
      await cloudinary.uploader.destroy(req.user.profilePicPublicId);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        profilePic: req.file.path,
        profilePicPublicId: req.file.filename,
      },
      { new: true },
    );

    res.status(200).json({
      message: "Profile picture updated.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadBannerImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No banner image uploaded.",
      });
    }

    // Delete previous banner from Cloudinary
    if (req.user.bannerImagePublicId) {
      await cloudinary.uploader.destroy(req.user.bannerImagePublicId);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        bannerImage: req.file.path,
        bannerImagePublicId: req.file.filename,
      },
      {
        new: true,
      },
    );

    res.status(200).json({
      message: "Channel banner updated.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    console.error("Banner upload error:", err);

    res.status(500).json({
      message: err.message || "Failed to upload channel banner.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/videoController.js
===============================================================================

```js
import { v2 as cloudinary } from "cloudinary";
import { Video } from "../models/Video.js";
import { Category } from "../models/Category.js";

const uploadToCloudinary = (buffer, resourceType, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ─── CREATE VIDEO ───────────────────────────────────────────

export const createVideo = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required.",
      });
    }

    const categoryExists = await Category.exists({
      _id: category,
    });

    if (!categoryExists) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    if (!req.files?.video?.[0]) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    if (!req.files?.thumbnail?.[0]) {
      return res.status(400).json({
        message: "Thumbnail file is required.",
      });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail[0];

    const videoUpload = await uploadToCloudinary(
      videoFile.buffer,
      "video",
      "youtube/videos",
    );

    let thumbnailUpload;

    try {
      thumbnailUpload = await uploadToCloudinary(
        thumbnailFile.buffer,
        "image",
        "youtube/thumbnails",
      );
    } catch (error) {
      await deleteFromCloudinary(videoUpload.public_id, "video");
      throw error;
    }

    const video = await Video.create({
      title: title.trim(),
      description: description.trim(),

      videoUrl: videoUpload.secure_url,
      videoPublicId: videoUpload.public_id,

      thumbnailUrl: thumbnailUpload.secure_url,
      thumbnailPublicId: thumbnailUpload.public_id,

      owner: req.user._id,
      category,

      duration: videoUpload.duration || 0,
    });

    res.status(201).json({
      message: "Video uploaded successfully.",
      video,
    });
  } catch (err) {
    console.error("Create video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to upload video.",
    });
  }
};

// ─── GET ALL VIDEOS ─────────────────────────────────────────

export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find()
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description")
      .sort({ createdAt: -1 });

    res.status(200).json(videos);
  } catch (err) {
    console.error("Get videos error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch videos.",
    });
  }
};

// ─── GET SINGLE VIDEO ───────────────────────────────────────

export const getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description");

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    res.status(200).json(video);
  } catch (err) {
    console.error("Get video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch video.",
    });
  }
};

// ─── UPDATE VIDEO ───────────────────────────────────────────

export const updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (video.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this video.",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Title cannot be empty.",
        });
      }

      video.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty.",
        });
      }

      video.description = description.trim();
    }

    if (category !== undefined) {
      const categoryExists = await Category.exists({
        _id: category,
      });

      if (!categoryExists) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      video.category = category;
    }

    const newVideoFile = req.files?.video?.[0];
    const newThumbnailFile = req.files?.thumbnail?.[0];

    let oldVideoPublicId;
    let oldThumbnailPublicId;

    if (newVideoFile) {
      const videoUpload = await uploadToCloudinary(
        newVideoFile.buffer,
        "video",
        "youtube/videos",
      );

      oldVideoPublicId = video.videoPublicId;

      video.videoUrl = videoUpload.secure_url;
      video.videoPublicId = videoUpload.public_id;
      video.duration = videoUpload.duration || 0;
    }

    if (newThumbnailFile) {
      const thumbnailUpload = await uploadToCloudinary(
        newThumbnailFile.buffer,
        "image",
        "youtube/thumbnails",
      );

      oldThumbnailPublicId = video.thumbnailPublicId;

      video.thumbnailUrl = thumbnailUpload.secure_url;
      video.thumbnailPublicId = thumbnailUpload.public_id;
    }

    await video.save();

    if (oldVideoPublicId) {
      await deleteFromCloudinary(oldVideoPublicId, "video");
    }

    if (oldThumbnailPublicId) {
      await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    res.status(200).json({
      message: "Video updated successfully.",
      video,
    });
  } catch (err) {
    console.error("Update video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID or category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update video.",
    });
  }
};

// ─── DELETE VIDEO ───────────────────────────────────────────

export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (video.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this video.",
      });
    }

    await deleteFromCloudinary(video.videoPublicId, "video");
    await deleteFromCloudinary(video.thumbnailPublicId, "image");

    await Video.findByIdAndDelete(video._id);

    res.status(200).json({
      message: "Video deleted successfully.",
    });
  } catch (err) {
    console.error("Delete video error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete video.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/viewController.js
===============================================================================

```js
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── INCREMENT VIDEO VIEW ──────────────────────────────────

export const incrementVideoView = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findByIdAndUpdate(
      videoId,
      { $inc: { views: 1 } },
      { new: true },
    );

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    res.status(200).json({
      message: "Video view recorded.",
      views: video.views,
    });
  } catch (err) {
    console.error("Increment video view error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to record video view.",
    });
  }
};

// ─── INCREMENT SHORT VIEW ──────────────────────────────────

export const incrementShortView = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findByIdAndUpdate(
      shortId,
      { $inc: { views: 1 } },
      { new: true },
    );

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    res.status(200).json({
      message: "Short view recorded.",
      views: short.views,
    });
  } catch (err) {
    console.error("Increment short view error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to record short view.",
    });
  }
};
```

===============================================================================
FILE: server/controllers/watchLaterController.js
===============================================================================

```js
import { WatchLater } from "../models/WatchLater.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── ADD VIDEO TO WATCH LATER ───────────────────────────────

export const addVideoToWatchLater = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const existing = await WatchLater.findOne({
      user: req.user._id,
      video: videoId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Video is already in Watch Later.",
      });
    }

    await WatchLater.create({
      user: req.user._id,
      video: videoId,
    });

    res.status(201).json({
      message: "Video added to Watch Later.",
    });
  } catch (err) {
    console.error("Add video to Watch Later error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add video to Watch Later.",
    });
  }
};

// ─── REMOVE VIDEO FROM WATCH LATER ──────────────────────────

export const removeVideoFromWatchLater = async (req, res) => {
  try {
    const { videoId } = req.params;

    const deleted = await WatchLater.findOneAndDelete({
      user: req.user._id,
      video: videoId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Video is not in Watch Later.",
      });
    }

    res.status(200).json({
      message: "Video removed from Watch Later.",
    });
  } catch (err) {
    console.error("Remove video from Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from Watch Later.",
    });
  }
};

// ─── ADD SHORT TO WATCH LATER ───────────────────────────────

export const addShortToWatchLater = async (req, res) => {
  try {
    const { shortId } = req.params;

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    const existing = await WatchLater.findOne({
      user: req.user._id,
      short: shortId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Short is already in Watch Later.",
      });
    }

    await WatchLater.create({
      user: req.user._id,
      short: shortId,
    });

    res.status(201).json({
      message: "Short added to Watch Later.",
    });
  } catch (err) {
    console.error("Add short to Watch Later error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add short to Watch Later.",
    });
  }
};

// ─── REMOVE SHORT FROM WATCH LATER ──────────────────────────

export const removeShortFromWatchLater = async (req, res) => {
  try {
    const { shortId } = req.params;

    const deleted = await WatchLater.findOneAndDelete({
      user: req.user._id,
      short: shortId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Short is not in Watch Later.",
      });
    }

    res.status(200).json({
      message: "Short removed from Watch Later.",
    });
  } catch (err) {
    console.error("Remove short from Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from Watch Later.",
    });
  }
};

// ─── GET MY WATCH LATER ─────────────────────────────────────

export const getWatchLater = async (req, res) => {
  try {
    const items = await WatchLater.find({
      user: req.user._id,
    })
      .populate({
        path: "video",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "short",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .sort({ createdAt: -1 });

    const videos = [];
    const shorts = [];

    items.forEach((item) => {
      if (item.video) {
        videos.push({
          ...item.video.toObject(),
          addedAt: item.createdAt,
        });
      }

      if (item.short) {
        shorts.push({
          ...item.short.toObject(),
          addedAt: item.createdAt,
        });
      }
    });

    res.status(200).json({
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get Watch Later error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch Watch Later.",
    });
  }
};
```

===============================================================================
FILE: server/index.js
===============================================================================

```js
import express from "express";
import mongoose from "mongoose";
import { clerkMiddleware } from "@clerk/express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import videoRoutes from "./routes/videoRoutes.js";
import shortRoutes from "./routes/shortRoutes.js";

import commentRoutes from "./routes/commentRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import viewRoutes from "./routes/viewRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import watchLaterRoutes from "./routes/watchLaterRoutes.js";
import playlistRoutes from "./routes/playlistRoutes.js";
import exploreRoutes from "./routes/exploreRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";


dotenv.config();

const app = express();

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false,
}));

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: "Too many requests. Please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
});

const sanitizeObject = (obj) => {
  if (obj && typeof obj === "object") {
    Object.keys(obj).forEach((key) => {
      if (key.startsWith("$") || key.includes(".")) {
        delete obj[key];
      } else {
        sanitizeObject(obj[key]);
      }
    });
  }
};

const mongoSanitize = (req, res, next) => {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  next();
};

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const authorizedParties = (
  process.env.CLERK_AUTHORIZED_PARTIES ||
  process.env.CLIENT_URL ||
  "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(clerkMiddleware({ authorizedParties }));

app.use(mongoSanitize);

app.use("/api/auth", generalLimiter, userRoutes);
app.use("/api/admin", generalLimiter, adminRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/shorts", generalLimiter, shortRoutes);
app.use("/api/comments", generalLimiter, commentRoutes);
app.use("/api/likes", generalLimiter, likeRoutes);
app.use("/api/views", generalLimiter, viewRoutes);
app.use("/api/search", generalLimiter, searchRoutes);
app.use("/api/watch-later", generalLimiter, watchLaterRoutes);
app.use("/api/playlists", generalLimiter, playlistRoutes);
app.use("/api/explore", generalLimiter, exploreRoutes);
app.use("/api/subscriptions", generalLimiter, subscriptionRoutes);
app.use("/api/history", generalLimiter, historyRoutes);
app.use("/api/notifications", generalLimiter, notificationRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/reports", reportRoutes);
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running",
    authProvider: "clerk",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong.",
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
```

===============================================================================
FILE: server/middleware/adminOnly.js
===============================================================================

```js
const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Not authorized. Please sign in.",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required.",
    });
  }

  next();
};

export default adminOnly;
```

===============================================================================
FILE: server/middleware/auth.js
===============================================================================

```js
import { clerkClient, getAuth } from "@clerk/express";

import User from "../models/User.js";

const getPrimaryEmail = (clerkUser) => {
  const primary = clerkUser.emailAddresses.find(
    (email) => email.id === clerkUser.primaryEmailAddressId
  );
  return (primary || clerkUser.emailAddresses[0])?.emailAddress?.toLowerCase();
};

const findOrCreateClerkUser = async (clerkId) => {
  const clerkUser = await clerkClient.users.getUser(clerkId);
  const email = getPrimaryEmail(clerkUser);

  if (!email) {
    throw new Error("The Clerk account did not provide an email address.");
  }

  const name = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ")
    .trim() || clerkUser.username || email.split("@")[0];

  const identity = {
    clerkId,
    name,
    email,
    emailVerified: true,
    imageUrl: clerkUser.imageUrl || "",
  };

  const existingByEmail = await User.findOne({ email });
  if (existingByEmail) {
    return User.findByIdAndUpdate(
      existingByEmail._id,
      {
        $set: identity,
        $addToSet: { authMethods: "clerk" },
      },
      { new: true, runValidators: false }
    );
  }

  return User.findOneAndUpdate(
    { clerkId },
    {
      $setOnInsert: identity,
      $addToSet: { authMethods: "clerk" },
    },
    {
      upsert: true,
      new: true,
      runValidators: false,
      setDefaultsOnInsert: true,
    }
  );
};

const auth = async (req, res, next) => {
  try {
    let user = null;

    const clerkAuth = getAuth(req);
    if (clerkAuth.isAuthenticated && clerkAuth.userId) {
      user = await User.findOne({ clerkId: clerkAuth.userId });
      if (!user) user = await findOrCreateClerkUser(clerkAuth.userId);
    }

    

    if (!user) {
      return res.status(401).json({ message: "Not authorized. Please sign in." });
    }

    if (user.isBanned) {
      return res.status(403).json({ message: "Your account has been banned." });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Authentication error:", err);
    return res.status(500).json({
      message: err.message || "Authentication failed.",
    });
  }
};

export default auth;
```

===============================================================================
FILE: server/middleware/upload.js
===============================================================================

```js
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploads",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 500, height: 500, crop: "limit" }],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});


const bannerStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "youtube/channel-banners",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [
      {
        width: 2560,
        height: 1440,
        crop: "limit",
        quality: "auto",
        fetch_format: "auto",
      },
    ],
  },
});

export const bannerUpload = multer({
  storage: bannerStorage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});


export default upload;
```

===============================================================================
FILE: server/middleware/videoUpload.js
===============================================================================

```js
import multer from "multer";

const storage = multer.memoryStorage();

const videoUpload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024, // 500 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "video") {
      if (file.mimetype.startsWith("video/")) {
        return cb(null, true);
      }

      return cb(new Error("Only video files are allowed for video."));
    }

    if (file.fieldname === "thumbnail") {
      if (file.mimetype.startsWith("image/")) {
        return cb(null, true);
      }

      return cb(new Error("Only image files are allowed for thumbnail."));
    }

    cb(new Error("Unexpected file field."));
  },
});

export default videoUpload;
```

===============================================================================
FILE: server/models/Category.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: [true, "Category slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export const Category = mongoose.model("Category", categorySchema);
```

===============================================================================
FILE: server/models/Comment.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true, // Every comment must have an author
    },
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      // Optional: Used if the comment is on a standard video
    },
    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      // Optional: Used if the comment is on a short
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  },
);

export const Comment = mongoose.model("Comment", commentSchema);
```

===============================================================================
FILE: server/models/Feedback.js
===============================================================================

```js
import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    message: {
      type: String,
      required: [true, "Feedback message is required"],
      trim: true,
      minlength: 1,
      maxlength: 2000,
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "resolved"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
```

===============================================================================
FILE: server/models/History.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const historySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      default: null,
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// A user can have only one history entry for a particular video.
historySchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true, $ne: null },
    },
  },
);

// A user can have only one history entry for a particular short.
historySchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true, $ne: null },
    },
  },
);

export const History = mongoose.model("History", historySchema);
```

===============================================================================
FILE: server/models/Like.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const likeSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
    },
  },
  {
    timestamps: true,
  },
);

// Prevent the same user from liking the same video multiple times
likeSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent the same user from liking the same short multiple times
likeSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const Like = mongoose.model("Like", likeSchema);
```

===============================================================================
FILE: server/models/Notification.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const notificationSchema = new Schema(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    type: {
      type: String,
      enum: ["subscribe", "comment", "like"],
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      default: null,
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      default: null,
    },

    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

notificationSchema.index({
  recipient: 1,
  createdAt: -1,
});

export const Notification = mongoose.model("Notification", notificationSchema);
```

===============================================================================
FILE: server/models/Playlist.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Playlist name is required"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    shorts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Short",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Playlist = mongoose.model("Playlist", playlistSchema);

export default Playlist;
```

===============================================================================
FILE: server/models/Report.js
===============================================================================

```js
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    targetType: {
      type: String,
      enum: ["video", "short", "channel"],
      required: true,
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    targetTitle: {
      type: String,
      default: "",
    },

    reason: {
      type: String,
      enum: [
        "sexual_content",
        "violent_or_repulsive",
        "hateful_or_abusive",
        "harmful_or_dangerous",
        "spam_or_misleading",
        "copyright",
        "other",
      ],
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "reviewing", "resolved", "rejected"],
      default: "pending",
      index: true,
    },

    adminNote: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

reportSchema.index({
  reporter: 1,
  createdAt: -1,
});

reportSchema.index({
  targetType: 1,
  targetId: 1,
});

const Report = mongoose.model("Report", reportSchema);

export default Report;
```

===============================================================================
FILE: server/models/Short.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const shortSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    videoUrl: {
      type: String,
      required: [true, "Video URL is required"],
    },
    videoPublicId: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: [true, "Thumbnail URL is required"],
    },
    thumbnailPublicId: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    // Notice: duration is omitted here as per your schema design
  },
  {
    timestamps: true,
  },
);

export const Short = mongoose.model("Short", shortSchema);
```

===============================================================================
FILE: server/models/Subscription.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
  {
    subscriber: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    channel: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// One user can subscribe to a channel only once
subscriptionSchema.index({ subscriber: 1, channel: 1 }, { unique: true });

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
```

===============================================================================
FILE: server/models/User.js
===============================================================================

```js
import mongoose from "mongoose";

const SYSTEM_PROFILE_PATHS = new Set([
  "_id",
  "__v",
  "clerkId",
  "password",
  "authMethods",
  "name",
  "email",
  "emailVerified",
  "imageUrl",
  "role",
  "isBanned",
  "profilePic",
  "profilePicPublicId",
  "bannerImage",
  "bannerImagePublicId",
  "createdAt",
  "updatedAt",
]);

const humanize = (value) => value
  .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
  .replace(/[_-]+/g, " ")
  .replace(/^./, (letter) => letter.toUpperCase());

const inputTypeFor = (path, schemaType) => {
  if (schemaType.enumValues?.length) return "select";
  if (/phone|mobile/i.test(path)) return "tel";
  if (/date|birth/i.test(path)) return "date";
  if (schemaType.instance === "Number") return "number";
  if (schemaType.instance === "Boolean") return "checkbox";
  if (schemaType.instance === "Date") return "date";
  return schemaType.options.formType || "text";
};

const isEmpty = (value) => (
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "")
);

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
      trim: true,
    },

    authMethods: [
      {
        type: String,
        enum: ["traditional", "clerk"],
      },
    ],
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      profileRequired: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isBanned: {
      type: Boolean,
      default: false,
    },
    profilePic: {
      type: String,
      default: "",
    },
    profilePicPublicId: {
      type: String,
      default: "",
    },
    bannerImage: {
      type: String,
      default: "",
    },

    bannerImagePublicId: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

export const getProfileFieldDefinitions = () => {
  const fields = [];

  userSchema.eachPath((path, schemaType) => {
    if (SYSTEM_PROFILE_PATHS.has(path) || path.startsWith("_")) return;

    const required = Boolean(
      schemaType.options.profileRequired ||
      schemaType.options.required ||
      schemaType.isRequired
    );

    if (!required) return;

    fields.push({
      name: path,
      label: schemaType.options.label || humanize(path),
      type: inputTypeFor(path, schemaType),
      required: true,
      options: schemaType.enumValues || [],
    });
  });

  return fields;
};

export const getProfileStatus = (user) => {
  const profileFields = getProfileFieldDefinitions().map((field) => ({
    ...field,
    value: user.get(field.name) ?? "",
  }));

  const missingProfileFields = profileFields
    .filter((field) => isEmpty(field.value))
    .map((field) => field.name);

  return {
    profileComplete: missingProfileFields.length === 0,
    missingProfileFields,
    profileFields,
  };
};

const User = mongoose.model("User", userSchema);
export default User;
```

===============================================================================
FILE: server/models/Video.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const videoSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true, // Indexed for better search performance
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    videoUrl: {
      type: String, // Cloudinary or AWS S3 URL
      required: [true, "Video URL is required"],
    },
    videoPublicId: {
      type: String, // Required for deleting/updating the file on the cloud
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: [true, "Thumbnail URL is required"],
    },
    thumbnailPublicId: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User", // Assuming your user model is named "User"
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // Usually stored in seconds
      required: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

export const Video = mongoose.model("Video", videoSchema);
```

===============================================================================
FILE: server/models/WatchLater.js
===============================================================================

```js
import mongoose, { Schema } from "mongoose";

const watchLaterSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate videos in Watch Later
watchLaterSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent duplicate shorts in Watch Later
watchLaterSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const WatchLater = mongoose.model("WatchLater", watchLaterSchema);
```

===============================================================================
FILE: server/package.json
===============================================================================

```json
{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "dependencies": {
    "@clerk/express": "^2.1.58",
    "cloudinary": "^1.41.3",
    "cookie-parser": "^1.4.7",
    "cors": "^2.8.6",
    "dotenv": "^17.4.2",
    "express": "^5.2.1",
    "express-rate-limit": "^8.6.2",
    "helmet": "^8.3.0",
    "mongoose": "^9.9.3",
    "multer": "^2.2.0",
    "multer-storage-cloudinary": "^4.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```

===============================================================================
FILE: server/routes/adminRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import {
  getUsers,
  toggleBanUser,
  changeUserRole,
 
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", auth, getUsers);

router.put("/users/:id/ban", auth, toggleBanUser);
router.put("/users/:id/role", auth, changeUserRole);

export default router;
```

===============================================================================
FILE: server/routes/commentRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  createVideoComment,
  getVideoComments,
  createShortComment,
  getShortComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

const router = express.Router();

// Video comments
router.post("/videos/:videoId", auth, createVideoComment);
router.get("/videos/:videoId", getVideoComments);

// Short comments
router.post("/shorts/:shortId", auth, createShortComment);
router.get("/shorts/:shortId", getShortComments);

// Comment CRUD
router.put("/:id", auth, updateComment);
router.delete("/:id", auth, deleteComment);

export default router;
```

===============================================================================
FILE: server/routes/exploreRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import adminOnly from "../middleware/adminOnly.js";
import {
  getCategories,
  getCategoryContent,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/exploreController.js";

const router = express.Router();

// Public Explore endpoints
router.get("/categories", getCategories);
router.get("/categories/:slug", getCategoryContent);

// Category management
// Protect these with auth for now.
// Later these can additionally be restricted to admins.
router.post("/categories", auth,adminOnly, createCategory);
router.put("/categories/:id", auth,adminOnly, updateCategory);
router.delete("/categories/:id", auth,adminOnly, deleteCategory);

export default router;
```

===============================================================================
FILE: server/routes/feedbackRoutes.js
===============================================================================

```js
import express from "express";

import {
  createFeedback,
  getMyFeedback,
} from "../controllers/feedbackController.js";
import auth from "../middleware/auth.js";


const router = express.Router();

router.post("/", auth, createFeedback);

router.get("/my", auth, getMyFeedback);

export default router;
```

===============================================================================
FILE: server/routes/historyRoutes.js
===============================================================================

```js
import express from "express";

import {
  addVideoToHistory,
  addShortToHistory,
  getHistory,
  removeVideoFromHistory,
  removeShortFromHistory,
  clearHistory,
} from "../controllers/historyController.js";
import auth from "../middleware/auth.js";


const router = express.Router();

// Get current user's watch history
router.get("/", auth, getHistory);

// Add watched video
router.post("/videos/:videoId", auth, addVideoToHistory);

// Add watched short
router.post("/shorts/:shortId", auth, addShortToHistory);

// Remove one video
router.delete("/videos/:videoId", auth, removeVideoFromHistory);

// Remove one short
router.delete("/shorts/:shortId", auth, removeShortFromHistory);

// Clear entire history
router.delete("/", auth, clearHistory);

export default router;
```

===============================================================================
FILE: server/routes/likeRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  likeVideo,
  unlikeVideo,
  likeShort,
  unlikeShort,
  getVideoLikeStatus,
  getShortLikeStatus,
  getMyLikedVideos,
  getMyLikedShorts,
} from "../controllers/likeController.js";

const router = express.Router();

// Videos
// My liked content
router.get("/videos", auth, getMyLikedVideos);
router.get("/shorts", auth, getMyLikedShorts);

// Videos
router.post("/videos/:videoId", auth, likeVideo);
router.delete("/videos/:videoId", auth, unlikeVideo);
router.get("/videos/:videoId", auth, getVideoLikeStatus);

// Shorts
router.post("/shorts/:shortId", auth, likeShort);
router.delete("/shorts/:shortId", auth, unlikeShort);
router.get("/shorts/:shortId", auth, getShortLikeStatus);

export default router;
```

===============================================================================
FILE: server/routes/notificationRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  getNotifications,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearNotifications,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", auth, getNotifications);

router.get("/unread-count", auth, getUnreadNotificationCount);

router.put("/read-all", auth, markAllNotificationsAsRead);

router.put("/:id/read", auth, markNotificationAsRead);

router.delete("/:id", auth, deleteNotification);

router.delete("/", auth, clearNotifications);

export default router;
```

===============================================================================
FILE: server/routes/playlistRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  createPlaylist,
  getMyPlaylists,
  getPlaylist,
  updatePlaylist,
  deletePlaylist,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
  addShortToPlaylist,
  removeShortFromPlaylist,
} from "../controllers/playlistController.js";

const router = express.Router();

// Playlist CRUD
router.post("/", auth, createPlaylist);
router.get("/", auth, getMyPlaylists);
router.get("/:id", auth, getPlaylist);
router.put("/:id", auth, updatePlaylist);
router.delete("/:id", auth, deletePlaylist);

// Videos
router.post("/:id/videos/:videoId", auth, addVideoToPlaylist);
router.delete("/:id/videos/:videoId", auth, removeVideoFromPlaylist);

// Shorts
router.post("/:id/shorts/:shortId", auth, addShortToPlaylist);
router.delete("/:id/shorts/:shortId", auth, removeShortFromPlaylist);

export default router;
```

===============================================================================
FILE: server/routes/reportRoutes.js
===============================================================================

```js
import express from "express";

import auth from "../middleware/auth.js";

import {
  createReport,
  getMyReports,
  getMyReport,
} from "../controllers/reportController.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| User reports
|--------------------------------------------------------------------------
*/

router.post("/", auth, createReport);

router.get("/history", auth, getMyReports);

router.get("/:id", auth, getMyReport);

export default router;
```

===============================================================================
FILE: server/routes/searchRoutes.js
===============================================================================

```js
import express from "express";

import { searchContent } from "../controllers/searchController.js";

const router = express.Router();

router.get("/", searchContent);

export default router;
```

===============================================================================
FILE: server/routes/shortRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createShort,
  getShorts,
  getShort,
  updateShort,
  deleteShort,
} from "../controllers/shortController.js";

const router = express.Router();

// Public
router.get("/", getShorts);
router.get("/:id", getShort);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createShort,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateShort,
);

router.delete("/:id", auth, deleteShort);

export default router;
```

===============================================================================
FILE: server/routes/subscriptionRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  subscribe,
  unsubscribe,
  getSubscriptionStatus,
  getMySubscriptions,
  getChannelSubscribers,
} from "../controllers/subscriptionController.js";

const router = express.Router();

// My subscriptions
router.get("/", auth, getMySubscriptions);

// Subscribe / unsubscribe
router.post("/:channelId", auth, subscribe);
router.delete("/:channelId", auth, unsubscribe);

// Check whether I am subscribed to a channel
router.get("/:channelId/status", auth, getSubscriptionStatus);

// Get subscribers of a channel
router.get("/:channelId/subscribers", auth, getChannelSubscribers);

export default router;
```

===============================================================================
FILE: server/routes/userRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  logout,
  getMe,
  updateProfile,
  uploadProfilePic,
  uploadBannerImage,
} from "../controllers/userController.js";

import upload, { bannerUpload } from "../middleware/upload.js";

const router = express.Router();

router.post("/logout", logout);

router.get("/me", auth, getMe);

router.put("/profile", auth, updateProfile);

router.put("/profile-pic", auth, upload.single("profilePic"), uploadProfilePic);

router.put("/banner", auth, bannerUpload.single("banner"), uploadBannerImage);

export default router;
```

===============================================================================
FILE: server/routes/videoRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";
import videoUpload from "../middleware/videoUpload.js";

import {
  createVideo,
  getVideos,
  getVideo,
  updateVideo,
  deleteVideo,
} from "../controllers/videoController.js";

const router = express.Router();

// Public
router.get("/", getVideos);
router.get("/:id", getVideo);

// Authenticated
router.post(
  "/",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createVideo,
);

router.put(
  "/:id",
  auth,
  videoUpload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateVideo,
);

router.delete("/:id", auth, deleteVideo);

export default router;
```

===============================================================================
FILE: server/routes/viewRoutes.js
===============================================================================

```js
import express from "express";

import {
  incrementVideoView,
  incrementShortView,
} from "../controllers/viewController.js";

const router = express.Router();

router.post("/videos/:videoId", incrementVideoView);
router.post("/shorts/:shortId", incrementShortView);

export default router;
```

===============================================================================
FILE: server/routes/watchLaterRoutes.js
===============================================================================

```js
import express from "express";
import auth from "../middleware/auth.js";

import {
  addVideoToWatchLater,
  removeVideoFromWatchLater,
  addShortToWatchLater,
  removeShortFromWatchLater,
  getWatchLater,
} from "../controllers/watchLaterController.js";

const router = express.Router();

// Get current user's Watch Later
router.get("/", auth, getWatchLater);

// Videos
router.post("/videos/:videoId", auth, addVideoToWatchLater);
router.delete("/videos/:videoId", auth, removeVideoFromWatchLater);

// Shorts
router.post("/shorts/:shortId", auth, addShortToWatchLater);
router.delete("/shorts/:shortId", auth, removeShortFromWatchLater);

export default router;
```

===============================================================================
FILE: server/scripts/assignDefaultCategory.js
===============================================================================

```js
import mongoose from "mongoose";
import dotenv from "dotenv";

import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

dotenv.config();

const DEFAULT_CATEGORY = {
  name: "General",
  slug: "general",
  description: "General video content",
};

const assignDefaultCategory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    let category = await Category.findOne({
      slug: DEFAULT_CATEGORY.slug,
    });

    if (!category) {
      category = await Category.create(DEFAULT_CATEGORY);
      console.log(`Created category: ${category.name}`);
    } else {
      console.log(`Using existing category: ${category.name}`);
    }

    const videoResult = await Video.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    const shortResult = await Short.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    console.log(`Videos updated: ${videoResult.modifiedCount}`);

    console.log(`Shorts updated: ${shortResult.modifiedCount}`);

    console.log("Category migration completed.");
  } catch (err) {
    console.error("Category migration failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

assignDefaultCategory();
```

-------------------------------------------------------------------------------

Generated by ctx

Total Files: 114
