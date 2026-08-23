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
