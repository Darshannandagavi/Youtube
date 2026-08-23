import { useEffect, useState } from "react";
import { Loader2, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";

function formatViews(views = 0) {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }

  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }

  return String(views);
}

function ShortsFeed() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const loadShorts = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get("/shorts");

        const items = Array.isArray(data) ? data : data?.shorts || [];

        setShorts(items);
      } catch (err) {
        console.error("Shorts feed error:", err);

        setError(err.response?.data?.message || "Failed to load Shorts.");
      } finally {
        setLoading(false);
      }
    };

    loadShorts();
  }, [authLoading, user]);

  if (authLoading || loading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <Play className="mb-4 size-12 text-muted-foreground" />

        <h1 className="text-xl font-semibold">Could not load Shorts</h1>

        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
      </main>
    );
  }

  if (!shorts.length) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <Play className="mb-4 size-12 text-muted-foreground" />

        <h1 className="text-xl font-semibold">No Shorts yet</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Upload a Short to see it here.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background px-4 py-6 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex items-center gap-2">
          <Play className="size-6 fill-current" />

          <h1 className="text-2xl font-bold">Shorts</h1>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {shorts.map((short) => {
            const owner = short.owner || {};

            return (
              <button
                key={short._id}
                type="button"
                onClick={() => navigate(`/shorts/${short._id}`)}
                className="group min-w-0 text-left"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-muted">
                  {short.thumbnailUrl ? (
                    <img
                      src={short.thumbnailUrl}
                      alt={short.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={short.videoUrl}
                      muted
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="line-clamp-2 text-sm font-semibold text-white">
                      {short.title}
                    </p>
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-sm font-semibold">
                  {short.title}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {owner.name || "Unknown channel"}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatViews(short.views)} views
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default ShortsFeed;
