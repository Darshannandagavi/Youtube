import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  Download,
  Edit3,
  Flag,
  Loader2,
  MessageCircle,
  MoreHorizontal,
  Send,
  Share2,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import ReportDialog from "./ReportDialog";

function formatViews(views = 0) {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }

  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }

  return views.toString();
}

function formatDate(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

function formatDuration(seconds = 0) {
  if (!seconds || Number.isNaN(Number(seconds))) return "0:00";

  const totalSeconds = Math.floor(Number(seconds));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(
      secs,
    ).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function Watch() {
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [subscriberLoading, setSubscriberLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [openCommentMenu, setOpenCommentMenu] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [editingSubmitting, setEditingSubmitting] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const { user: sessionUser, loading: authLoading } = useAppAuth();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchMenuOpen, setWatchMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const [descriptionOpen, setDescriptionOpen] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!sessionUser) {
      navigate("/login", { replace: true });
      return;
    }

    if (!id) {
      setError("Video ID is missing.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadVideo = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await API.get(`/videos/${id}`);

        if (!cancelled) {
          setVideo(data);
        }

        try {
          await API.post(`/views/videos/${id}`);
        } catch (viewError) {
          console.error("Failed to increment video view:", viewError);
        }

        try {
          await API.post(`/history/videos/${id}`);
        } catch (historyError) {
          console.error("Failed to add video to history:", historyError);
        }
      } catch (err) {
        console.error("Failed to load video:", err);

        if (!cancelled) {
          setError(err.response?.data?.message || "Unable to load this video.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadVideo();

    return () => {
      cancelled = true;
    };
  }, [id, authLoading, sessionUser, navigate]);
  useEffect(() => {
    if (!video?.owner?._id) return;

    const loadSubscriberCount = async () => {
      setSubscriberLoading(true);

      try {
        const { data } = await API.get(
          `/subscriptions/${video.owner._id}/subscribers`,
        );

        setSubscriberCount(Number(data.total || 0));
      } catch (err) {
        console.error("Failed to load subscriber count:", err);
      } finally {
        setSubscriberLoading(false);
      }
    };

    loadSubscriberCount();
  }, [video?.owner?._id]);
  useEffect(() => {
    if (!id) return;

    const loadComments = async () => {
      setCommentsLoading(true);

      try {
        const { data } = await API.get(`/comments/videos/${id}`);

        setComments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load comments:", err);
        setComments([]);
      } finally {
        setCommentsLoading(false);
      }
    };

    loadComments();
  }, [id]);
  const handleAddComment = async (event) => {
    event.preventDefault();

    const content = commentText.trim();

    if (!content || commentSubmitting) return;

    setCommentSubmitting(true);

    try {
      const { data } = await API.post(`/comments/videos/${video._id}`, {
        content,
      });

      if (data.comment) {
        setComments((current) => [data.comment, ...current]);
      }

      setCommentText("");
    } catch (err) {
      console.error("Failed to add comment:", err);

      window.alert(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setCommentSubmitting(false);
    }
  };
  const startEditingComment = (comment) => {
    setEditingCommentId(comment._id);
    setEditingText(comment.content);
  };

  const cancelEditingComment = () => {
    setEditingCommentId(null);
    setEditingText("");
  };

  const handleUpdateComment = async (commentId) => {
    const content = editingText.trim();

    if (!content || editingSubmitting) return;

    setEditingSubmitting(true);

    try {
      const { data } = await API.put(`/comments/${commentId}`, {
        content,
      });

      if (data.comment) {
        setComments((current) =>
          current.map((comment) =>
            comment._id === commentId ? data.comment : comment,
          ),
        );
      }

      cancelEditingComment();
    } catch (err) {
      console.error("Failed to update comment:", err);

      window.alert(err.response?.data?.message || "Failed to update comment.");
    } finally {
      setEditingSubmitting(false);
    }
  };
  const handleDownload = async () => {
    if (!video?.videoUrl) return;

    try {
      const response = await fetch(video.videoUrl);

      if (!response.ok) {
        throw new Error("Failed to download video.");
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${video.title || "youtube-video"}.mp4`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);

      window.alert("Unable to download this video.");
    }

    setWatchMenuOpen(false);
  };

  const handleReportVideo = () => {
    setWatchMenuOpen(false);
    setReportOpen(true);
  };
  const handleDeleteComment = async (commentId) => {
    const confirmed = window.confirm("Delete this comment?");

    if (!confirmed) return;

    try {
      await API.delete(`/comments/${commentId}`);

      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );
    } catch (err) {
      console.error("Failed to delete comment:", err);

      window.alert(err.response?.data?.message || "Failed to delete comment.");
    }
  };

  useEffect(() => {
    if (!id || !sessionUser) return;

    const loadLikeStatus = async () => {
      try {
        const { data } = await API.get(`/likes/videos/${id}`);

        setLiked(Boolean(data.liked));
        setLikeCount(Number(data.likes || 0));
      } catch (err) {
        console.error("Failed to load like status:", err);
      }
    };

    loadLikeStatus();
  }, [id, sessionUser]);

  useEffect(() => {
    if (!video?.owner?._id || !sessionUser) return;

    const loadSubscriptionStatus = async () => {
      try {
        const { data } = await API.get(
          `/subscriptions/${video.owner._id}/status`,
        );

        setSubscribed(Boolean(data.subscribed));
      } catch (err) {
        console.error("Failed to load subscription status:", err);
      }
    };

    loadSubscriptionStatus();
  }, [video, sessionUser]);

  const handleLike = async () => {
    if (!sessionUser || !video) return;

    try {
      if (liked) {
        await API.delete(`/likes/videos/${video._id}`);

        setLiked(false);
        setLikeCount((current) => Math.max(0, current - 1));
      } else {
        await API.post(`/likes/videos/${video._id}`);

        setLiked(true);
        setLikeCount((current) => current + 1);
      }
    } catch (err) {
      console.error("Failed to update like:", err);
    }
  };

  const handleWatchLater = async () => {
    if (!video || saving) return;

    setSaving(true);

    try {
      await API.post(`/watch-later/videos/${video._id}`);
    } catch (err) {
      console.error("Failed to save video:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleSubscribe = async () => {
    if (!video?.owner?._id || subscribing) return;

    setSubscribing(true);

    try {
      if (subscribed) {
        await API.delete(`/subscriptions/${video.owner._id}`);

        setSubscribed(false);

        setSubscriberCount((current) => Math.max(0, current - 1));
      } else {
        await API.post(`/subscriptions/${video.owner._id}`);

        setSubscribed(true);

        setSubscriberCount((current) => current + 1);
      }
    } catch (err) {
      console.error("Failed to update subscription:", err);
    } finally {
      setSubscribing(false);
    }
  };

  const handleShare = async () => {
    try {
      const url = window.location.href;

      if (navigator.share) {
        await navigator.share({
          title: video?.title || "Video",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  if (error || !video) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
          <AlertCircle className="mb-4 h-10 w-10 text-muted-foreground" />

          <h1 className="text-xl font-semibold">
            {error || "Video not found"}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            The video may have been removed or the link is invalid.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Go home
          </button>
        </div>
      </main>
    );
  }

  const owner = video.owner || {};

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-5 md:px-6">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main content */}
          <section className="min-w-0">
            {/* Video player */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-sm">
              <video
                src={video.videoUrl}
                poster={video.thumbnailUrl}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>

            {/* Title */}
            <div className="mt-4">
              <h1 className="text-xl font-bold leading-tight md:text-2xl">
                {video.title}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>
                  {formatViews(video.views || video.viewCount || 0)} views
                </span>

                {video.createdAt && (
                  <>
                    <span>•</span>
                    <span>{formatDate(video.createdAt)}</span>
                  </>
                )}
              </div>
            </div>

            {/* Channel + actions */}
            <div className="mt-5 flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                {owner.imageUrl || owner.profilePic ? (
                  <img
                    src={owner.imageUrl || owner.profilePic}
                    alt={owner.name || "Channel"}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                    <UserRound className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}

                <div className="min-w-0">
                  <Link
                    to={`/channel/${owner._id}`}
                    className="block truncate font-semibold hover:underline"
                  >
                    {owner.name || "Unknown channel"}
                  </Link>

                  <p className="text-xs text-muted-foreground">
                    {subscriberLoading
                      ? "Loading subscribers..."
                      : `${subscriberCount.toLocaleString()} ${
                          subscriberCount === 1 ? "subscriber" : "subscribers"
                        }`}
                  </p>
                </div>

                {owner._id !== sessionUser?._id && (
                  <button
                    type="button"
                    onClick={handleSubscribe}
                    disabled={subscribing}
                    className={`ml-2 rounded-full px-4 py-2 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-60 ${
                      subscribed
                        ? "bg-muted text-foreground"
                        : "bg-foreground text-background"
                    }`}
                  >
                    {subscribing
                      ? "..."
                      : subscribed
                        ? "Subscribed"
                        : "Subscribe"}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex overflow-hidden rounded-full bg-muted">
                  <button
                    type="button"
                    onClick={handleLike}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                      liked
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <ThumbsUp
                      className="h-4 w-4"
                      fill={liked ? "currentColor" : "none"}
                    />

                    <span>{likeCount}</span>
                  </button>

                  <div className="w-px bg-border" />

                  <button
                    type="button"
                    className="px-4 py-2.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ThumbsDown className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </button>

                <button
                  type="button"
                  onClick={handleWatchLater}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
                >
                  <Bookmark className="h-4 w-4" />
                  {saving ? "Saving..." : "Save"}
                </button>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setWatchMenuOpen((current) => !current)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-accent"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </button>

                  {watchMenuOpen && (
                    <div className="absolute right-0 top-12 z-50 w-48 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </button>

                      <button
                        type="button"
                        onClick={handleReportVideo}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                      >
                        <Flag className="h-4 w-4" />
                        Report
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="mt-5 rounded-xl bg-muted/50 p-4">
              <div
                className={`whitespace-pre-wrap text-sm leading-6 ${
                  descriptionOpen ? "" : "line-clamp-3"
                }`}
              >
                {video.description || "No description provided."}
              </div>

              {video.description && video.description.length > 180 && (
                <button
                  type="button"
                  onClick={() => setDescriptionOpen((current) => !current)}
                  className="mt-2 text-sm font-semibold"
                >
                  {descriptionOpen ? "Show less" : "Show more"}
                </button>
              )}
            </section>

            {/* Comments placeholder */}
            <section className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />

                <h2 className="text-xl font-semibold">
                  {comments.length}{" "}
                  {comments.length === 1 ? "Comment" : "Comments"}
                </h2>
              </div>

              {/* Add comment */}
              <form onSubmit={handleAddComment} className="mt-6 flex gap-3">
                {sessionUser?.imageUrl || sessionUser?.profilePic ? (
                  <img
                    src={sessionUser.imageUrl || sessionUser.profilePic}
                    alt={sessionUser.name || "You"}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <UserRound className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder="Add a comment..."
                    className="w-full border-b border-border bg-transparent px-1 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                  />

                  {commentText.trim() && (
                    <div className="mt-3 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setCommentText("")}
                        className="rounded-full px-4 py-2 text-sm font-medium hover:bg-muted"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={commentSubmitting}
                        className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-50"
                      >
                        <Send className="h-4 w-4" />

                        {commentSubmitting ? "Commenting..." : "Comment"}
                      </button>
                    </div>
                  )}
                </div>
              </form>

              {/* Loading */}
              {commentsLoading && (
                <div className="mt-8 flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              )}

              {/* Empty state */}
              {!commentsLoading && comments.length === 0 && (
                <div className="py-12 text-center">
                  <MessageCircle className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />

                  <p className="text-sm text-muted-foreground">
                    No comments yet.
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Be the first to comment.
                  </p>
                </div>
              )}

              {/* Comments */}
              {!commentsLoading && comments.length > 0 && (
                <div className="mt-8 space-y-7">
                  {comments.map((comment) => {
                    const commentUser = comment.user || {};

                    const isOwner =
                      sessionUser?._id &&
                      commentUser?._id &&
                      sessionUser._id === commentUser._id;

                    const isEditing = editingCommentId === comment._id;

                    return (
                      <article key={comment._id} className="flex gap-3">
                        {commentUser.imageUrl || commentUser.profilePic ? (
                          <img
                            src={commentUser.imageUrl || commentUser.profilePic}
                            alt={commentUser.name || "User"}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                            <UserRound className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">
                              {commentUser.name || "Unknown user"}
                            </span>

                            <span className="text-xs text-muted-foreground">
                              {formatDate(comment.createdAt)}
                            </span>
                          </div>

                          {isEditing ? (
                            <div className="mt-2">
                              <input
                                value={editingText}
                                onChange={(event) =>
                                  setEditingText(event.target.value)
                                }
                                autoFocus
                                className="w-full border-b border-border bg-transparent px-1 py-2 text-sm outline-none focus:border-foreground"
                              />

                              <div className="mt-2 flex gap-2">
                                <button
                                  type="button"
                                  onClick={cancelEditingComment}
                                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium hover:bg-muted"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  Cancel
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateComment(comment._id)
                                  }
                                  disabled={
                                    editingSubmitting || !editingText.trim()
                                  }
                                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background disabled:opacity-50"
                                >
                                  {editingSubmitting ? "Saving..." : "Save"}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="mt-1 whitespace-pre-wrap text-sm leading-6">
                              {comment.content}
                            </p>
                          )}
                        </div>

                        {isOwner && (
                          <div className="relative mt-1 ml-auto">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenCommentMenu((current) =>
                                  current === comment._id ? null : comment._id,
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </button>

                            {openCommentMenu === comment._id && (
                              <div className="absolute right-0 top-9 z-50 w-36 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg">
                                <button
                                  type="button"
                                  onClick={() => {
                                    startEditingComment(comment);
                                    setOpenCommentMenu(null);
                                  }}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                                >
                                  <Edit3 className="h-4 w-4" />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenCommentMenu(null);
                                    handleDeleteComment(comment._id);
                                  }}
                                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </section>

          {/* Right side */}
          <aside className="hidden lg:block">
            <div className="sticky top-5 rounded-xl border border-border p-4">
              <h2 className="font-semibold">More videos</h2>

              <div className="mt-4 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                Recommended videos will appear here.
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        targetType="video"
        targetId={video._id}
        targetTitle={video.title}
      />
    </main>
  );
}

export default Watch;
