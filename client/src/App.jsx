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
