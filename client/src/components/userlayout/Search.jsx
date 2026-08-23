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
