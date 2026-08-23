import { useEffect, useState } from "react";
import { Loader2, Play, Search } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const formatViews = (views = 0) => {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
};

function Explore() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadCategory = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get(
          `/explore/categories/${encodeURIComponent(slug)}`,
        );

        setCategory(data.category || null);

        setVideos(Array.isArray(data.videos) ? data.videos : []);

        setShorts(Array.isArray(data.shorts) ? data.shorts : []);
      } catch (err) {
        console.error("Explore category error:", err);

        setError(err.response?.data?.message || "Failed to load category.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadCategory();
    }
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Search className="mx-auto mb-4 size-10 text-muted-foreground" />

          <h1 className="text-xl font-semibold">Category unavailable</h1>

          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-8">
        <h1 className="text-2xl font-bold capitalize">
          {category?.name || slug}
        </h1>

        {/* Videos */}

        {videos.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-5 text-xl font-semibold">Videos</h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {videos.map((video) => {
                const owner = video.owner || {};

                return (
                  <article key={video._id} className="group">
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
                    </button>

                    <div className="mt-3 flex gap-3">
                      <Avatar className="size-9 shrink-0">
                        <AvatarImage src={owner.imageUrl || owner.profilePic} />

                        <AvatarFallback>
                          {(owner.name || "U").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate(`/watch/${video._id}`)}
                          className="line-clamp-2 text-left text-sm font-semibold"
                        >
                          {video.title}
                        </button>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {owner.name || "Unknown channel"}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {formatViews(video.views)} views
                        </p>
                      </div>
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

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {shorts.map((short) => (
                <button
                  key={short._id}
                  type="button"
                  onClick={() => navigate(`/shorts/${short._id}`)}
                  className="group text-left"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl">
                    <img
                      src={short.thumbnailUrl}
                      alt={short.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
                      loading="lazy"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-12">
                      <p className="line-clamp-2 text-sm font-semibold text-white">
                        {short.title}
                      </p>

                      <p className="text-xs text-white/80">
                        {formatViews(short.views)} views
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {videos.length === 0 && shorts.length === 0 && (
          <div className="flex min-h-[50vh] items-center justify-center text-center">
            <div>
              <h2 className="text-xl font-semibold">No content yet</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                There are no videos or Shorts in this category.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Explore;
