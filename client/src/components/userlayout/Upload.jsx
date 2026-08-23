import { useEffect, useState } from "react";
import {
  CheckCircle2,
  FileVideo,
  ImagePlus,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

const MAX_VIDEO_SIZE = 500 * 1024 * 1024;
const MAX_THUMBNAIL_SIZE = 10 * 1024 * 1024;

function Upload() {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAppAuth();

  const [mode, setMode] = useState("video");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [videoFile, setVideoFile] = useState(null);

  const [thumbnailFile, setThumbnailFile] = useState(null);

  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [categories, setCategories] = useState([]);

  const [loadingCategories, setLoadingCategories] = useState(true);

  const [uploading, setUploading] = useState(false);

  const [uploadProgress, setUploadProgress] = useState(0);

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", {
        replace: true,
      });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview("");
      return;
    }

    const url = URL.createObjectURL(thumbnailFile);

    setThumbnailPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [thumbnailFile]);

  const loadCategories = async () => {
    try {
      setLoadingCategories(true);
        
      const { data } = await API.get("/explore/categories");

      const items = Array.isArray(data) ? data : data.categories || [];

      setCategories(items);
    } catch (err) {
      console.error("Load categories error:", err);
    } finally {
      setLoadingCategories(false);
    }
  };

  const handleVideoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      setError("Video file must be smaller than 500 MB.");
      return;
    }

    setError("");
    setVideoFile(file);
  };

  const handleThumbnailChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > MAX_THUMBNAIL_SIZE) {
      setError("Thumbnail must be smaller than 10 MB.");
      return;
    }

    setError("");
    setThumbnailFile(file);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setVideoFile(null);
    setThumbnailFile(null);
    setThumbnailPreview("");
    setUploadProgress(0);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!videoFile) {
      setError("Please select a video.");
      return;
    }

    if (!thumbnailFile) {
      setError("Please select a thumbnail.");
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      const formData = new FormData();

      formData.append("title", title.trim());

      formData.append("description", description.trim());

      formData.append("category", category);

      formData.append("video", videoFile);

      formData.append("thumbnail", thumbnailFile);

      const endpoint = mode === "video" ? "/videos" : "/shorts";

      await API.post(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (progressEvent) => {
          if (!progressEvent.total) {
            return;
          }

          const progress = Math.round(
            (progressEvent.loaded / progressEvent.total) * 100,
          );

          setUploadProgress(progress);
        },
      });

      setUploadProgress(100);
      setSuccess(true);

      setTimeout(() => {
        resetForm();
        setSuccess(false);
      }, 2500);
    } catch (err) {
      console.error("Upload error:", err);

      setError(
        err.response?.data?.message ||
          `Failed to upload ${mode === "video" ? "video" : "Short"}.`,
      );
    } finally {
      setUploading(false);
    }
  };

  if (authLoading || !user) {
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
      <div className="mx-auto w-full max-w-[900px] px-4 py-8 md:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Upload</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Share your video or Short with your audience.
          </p>
        </div>

        {/* Video / Short selector */}
        <div className="mb-6 flex rounded-xl bg-muted p-1">
          <button
            type="button"
            disabled={uploading}
            onClick={() => setMode("video")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "video"
                ? "bg-background shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Upload video
          </button>

          <button
            type="button"
            disabled={uploading}
            onClick={() => setMode("short")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "short"
                ? "bg-background shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Upload Short
          </button>
        </div>

        {/* Success */}
        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm">
            <CheckCircle2 className="size-5 text-green-600" />

            <span>
              {mode === "video"
                ? "Video uploaded successfully."
                : "Short uploaded successfully."}
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            <span>{error}</span>

            <button type="button" onClick={() => setError("")}>
              <X className="size-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Video */}
          <section className="rounded-2xl border border-border p-5">
            <div className="mb-4">
              <h2 className="font-semibold">
                {mode === "video" ? "Video file" : "Short video"}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Select the video you want to upload.
              </p>
            </div>

            <label className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 text-center transition hover:bg-muted/60">
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoChange}
                disabled={uploading}
              />

              {videoFile ? (
                <>
                  <FileVideo className="mb-3 size-10" />

                  <p className="max-w-full truncate font-medium">
                    {videoFile.name}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </>
              ) : (
                <>
                  <UploadCloud className="mb-3 size-10 text-muted-foreground" />

                  <p className="font-medium">Select video</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    MP4, WebM, MOV and other video formats
                  </p>
                </>
              )}
            </label>
          </section>

          {/* Thumbnail */}
          <section className="rounded-2xl border border-border p-5">
            <div className="mb-4">
              <h2 className="font-semibold">Thumbnail</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Add a custom thumbnail for your
                {mode === "video" ? " video." : " Short."}
              </p>
            </div>

            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThumbnailChange}
                disabled={uploading}
              />

              {thumbnailPreview ? (
                <div className="relative aspect-video max-w-[500px] overflow-hidden rounded-xl border border-border">
                  <img
                    src={thumbnailPreview}
                    alt="Thumbnail preview"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition hover:bg-black/30">
                    <ImagePlus className="size-8 text-white opacity-0 transition group-hover:opacity-100" />
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[160px] max-w-[500px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30">
                  <ImagePlus className="mb-3 size-8 text-muted-foreground" />

                  <p className="font-medium">Choose thumbnail</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    JPG, PNG, WebP
                  </p>
                </div>
              )}
            </label>
          </section>

          {/* Details */}
          <section className="space-y-5 rounded-2xl border border-border p-5">
            <div>
              <h2 className="font-semibold">Details</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Tell viewers about your content.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>

              <Input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Add a title"
                maxLength={150}
                disabled={uploading}
              />

              <p className="text-right text-xs text-muted-foreground">
                {title.length}/150
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>

              <Textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Tell viewers about your video"
                rows={6}
                disabled={uploading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>

              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                disabled={uploading || loadingCategories}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">
                  {loadingCategories
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Progress */}
          {uploading && (
            <section className="rounded-2xl border border-border p-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium">Uploading...</span>

                <span>{uploadProgress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground transition-all duration-300"
                  style={{
                    width: `${uploadProgress}%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                Please don't close this page while your upload is in progress.
              </p>
            </section>
          )}

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              disabled={uploading}
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="rounded-full px-6"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadCloud className="mr-2 size-4" />
                  Upload {mode === "video" ? "video" : "Short"}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Upload;
