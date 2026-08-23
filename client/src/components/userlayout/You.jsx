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
