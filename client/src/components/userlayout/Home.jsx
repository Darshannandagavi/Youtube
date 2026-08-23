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
