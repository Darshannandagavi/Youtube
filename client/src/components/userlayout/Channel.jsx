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
