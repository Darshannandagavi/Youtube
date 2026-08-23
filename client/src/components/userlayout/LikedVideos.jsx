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
