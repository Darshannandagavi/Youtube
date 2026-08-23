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
