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
