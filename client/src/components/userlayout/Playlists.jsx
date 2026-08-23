import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  ListVideo,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";

function Playlists() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    const loadPlaylists = async () => {
      try {
        const { data } = await API.get("/playlists");

        setPlaylists(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Get playlists error:", err);

        setError(err.response?.data?.message || "Failed to load playlists.");
      } finally {
        setLoading(false);
      }
    };

    loadPlaylists();
  }, [authLoading, user, navigate]);

  const createPlaylist = async (event) => {
    event.preventDefault();

    if (!name.trim() || creating) return;

    setCreating(true);

    try {
      const { data } = await API.post("/playlists", {
        name: name.trim(),
        description: description.trim(),
      });

      if (data.playlist) {
        setPlaylists((current) => [data.playlist, ...current]);
      }

      setName("");
      setDescription("");
      setShowCreate(false);
    } catch (err) {
      console.error("Create playlist error:", err);

      window.alert(err.response?.data?.message || "Failed to create playlist.");
    } finally {
      setCreating(false);
    }
  };

  const deletePlaylist = async (playlistId) => {
    const confirmed = window.confirm("Delete this playlist?");

    if (!confirmed) return;

    try {
      await API.delete(`/playlists/${playlistId}`);

      setPlaylists((current) =>
        current.filter((playlist) => playlist._id !== playlistId),
      );

      setOpenMenu(null);
    } catch (err) {
      console.error("Delete playlist error:", err);

      window.alert(err.response?.data?.message || "Failed to delete playlist.");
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

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-8 md:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <ListVideo className="size-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Playlists</h1>

              <p className="text-sm text-muted-foreground">Your playlists</p>
            </div>
          </div>

          <Button onClick={() => setShowCreate(true)} className="rounded-full">
            <Plus className="mr-2 size-4" />
            Create playlist
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Create form */}
        {showCreate && (
          <div className="mb-8 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 text-lg font-semibold">Create playlist</h2>

            <form onSubmit={createPlaylist} className="space-y-4">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Playlist name"
                autoFocus
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-foreground"
              />

              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Description (optional)"
                rows={3}
                className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-foreground"
              />

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setShowCreate(false);
                    setName("");
                    setDescription("");
                  }}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={creating || !name.trim()}>
                  {creating ? "Creating..." : "Create"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Empty */}
        {playlists.length === 0 && !showCreate && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <ListVideo className="mb-5 size-14 text-muted-foreground" />

            <h2 className="text-xl font-semibold">No playlists yet</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Create playlists to organize videos and Shorts you want to watch.
            </p>

            <Button
              className="mt-5 rounded-full"
              onClick={() => setShowCreate(true)}
            >
              <Plus className="mr-2 size-4" />
              Create playlist
            </Button>
          </div>
        )}

        {/* Playlist cards */}
        {playlists.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {playlists.map((playlist) => (
              <article key={playlist._id} className="group relative">
                <button
                  type="button"
                  onClick={() => navigate(`/playlists/${playlist._id}`)}
                  className="block w-full text-left"
                >
                  {/* Playlist thumbnail */}
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ListVideo className="size-14 text-muted-foreground transition-transform group-hover:scale-110" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                      <div className="flex items-center gap-2 text-sm font-medium text-white">
                        <ListVideo className="size-4" />
                        {playlist.videos?.length || 0} videos
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-3 line-clamp-2 text-base font-semibold">
                    {playlist.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {playlist.description || "No description"}
                  </p>
                </button>

                {/* Menu */}
                <div className="absolute right-1 top-1">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((current) =>
                        current === playlist._id ? null : playlist._id,
                      )
                    }
                    className="flex size-9 items-center justify-center rounded-full bg-background/90 opacity-0 shadow-sm transition-opacity hover:bg-muted group-hover:opacity-100"
                  >
                    <EllipsisVertical className="size-4" />
                  </button>

                  {openMenu === playlist._id && (
                    <div className="absolute right-0 top-10 z-30 w-44 rounded-xl border border-border bg-popover p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => deletePlaylist(playlist._id)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-muted"
                      >
                        <Trash2 className="size-4" />
                        Delete playlist
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Playlists;
