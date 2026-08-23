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
