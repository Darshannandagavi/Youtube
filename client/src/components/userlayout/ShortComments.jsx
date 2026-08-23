import { useEffect, useState } from "react";
import { Loader2, MoreVertical, Send, Trash2, Pencil, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../axiosConfig";
import { useAppAuth } from "../auth/AppAuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

function ShortComments() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAppAuth();

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    loadComments();
  }, [id]);

  const loadComments = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await API.get(`/comments/shorts/${id}`);

      const items = Array.isArray(data) ? data : data.comments || [];

      setComments(items);
    } catch (err) {
      console.error("Get short comments error:", err);

      setError(err.response?.data?.message || "Failed to load comments.");
    } finally {
      setLoading(false);
    }
  };

  const getUserId = (value) => {
    if (!value) return null;

    if (typeof value === "string") {
      return value;
    }

    return value._id || value.id || null;
  };

  const isOwner = (comment) => {
    const commentUser = comment.user || comment.owner || comment.author;

    return getUserId(commentUser) === getUserId(user);
  };

  const getCommentUser = (comment) =>
    comment.user || comment.owner || comment.author || {};

  const addComment = async (event) => {
    event.preventDefault();

    if (!text.trim() || submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const { data } = await API.post(`/comments/shorts/${id}`, {
        content: text.trim(),
      });

      const newComment = data.comment || data;

      setComments((current) => [newComment, ...current]);

      setText("");
    } catch (err) {
      console.error("Add short comment error:", err);

      setError(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const startEditing = (comment) => {
    setEditingId(comment._id);

    setEditingText(comment.content || comment.text || "");

    setOpenMenu(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = async (commentId) => {
    if (!editingText.trim()) {
      return;
    }

    try {
      setSubmitting(true);

      const { data } = await API.put(`/comments/${commentId}`, {
        content: editingText.trim(),
      });

      const updated = data.comment || data;

      setComments((current) =>
        current.map((comment) =>
          comment._id === commentId
            ? {
                ...comment,
                ...updated,
                content: updated.content || editingText.trim(),
              }
            : comment,
        ),
      );

      cancelEditing();
    } catch (err) {
      console.error("Edit short comment error:", err);

      setError(err.response?.data?.message || "Failed to edit comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      setSubmitting(true);

      await API.delete(`/comments/${commentId}`);

      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );

      setOpenMenu(null);
    } catch (err) {
      console.error("Delete short comment error:", err);

      setError(err.response?.data?.message || "Failed to delete comment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/60">
      <div className="flex h-full w-full max-w-[500px] flex-col bg-background text-foreground shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-semibold">Comments</h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/shorts/${id}`)}
            className="rounded-full"
          >
            <X className="size-5" />
          </Button>
        </div>

        {/* Error */}
        {error && (
          <div className="border-b border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Comments */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <Loader2 className="size-7 animate-spin text-muted-foreground" />
            </div>
          ) : comments.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <h3 className="font-semibold">No comments yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Be the first to comment.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {comments.map((comment) => {
                const commentUser = getCommentUser(comment);

                const userName = commentUser.name || "User";

                const content = comment.content || comment.text || "";

                const isEditing = editingId === comment._id;

                return (
                  <div key={comment._id} className="group flex gap-3">
                    <Avatar className="size-9 shrink-0">
                      <AvatarImage
                        src={commentUser.imageUrl || commentUser.profilePic}
                        alt={userName}
                      />

                      <AvatarFallback>
                        {userName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold">{userName}</p>

                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {comment.createdAt
                              ? new Date(comment.createdAt).toLocaleDateString()
                              : ""}
                          </p>
                        </div>

                        {/* Only owner sees menu */}
                        {isOwner(comment) && (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenMenu(
                                  openMenu === comment._id ? null : comment._id,
                                )
                              }
                              className="flex size-8 items-center justify-center rounded-full opacity-0 hover:bg-muted group-hover:opacity-100"
                            >
                              <MoreVertical className="size-4" />
                            </button>

                            {openMenu === comment._id && (
                              <div className="absolute right-0 top-9 z-20 w-40 rounded-xl border border-border bg-popover p-1 shadow-lg">
                                <button
                                  type="button"
                                  onClick={() => startEditing(comment)}
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                                >
                                  <Pencil className="size-4" />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  disabled={submitting}
                                  onClick={() => deleteComment(comment._id)}
                                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted"
                                >
                                  <Trash2 className="size-4" />
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="mt-2 flex gap-2">
                          <Input
                            value={editingText}
                            onChange={(event) =>
                              setEditingText(event.target.value)
                            }
                            autoFocus
                          />

                          <Button
                            size="sm"
                            onClick={() => saveEdit(comment._id)}
                            disabled={submitting}
                          >
                            Save
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={cancelEditing}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-5">
                          {content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Input */}
        {user && (
          <form
            onSubmit={addComment}
            className="border-t border-border bg-background p-4"
          >
            <div className="flex items-center gap-3">
              <Avatar className="size-9 shrink-0">
                <AvatarImage src={user.imageUrl || user.profilePic} />

                <AvatarFallback>
                  {(user.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="relative flex-1">
                <Input
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder="Add a comment..."
                  disabled={submitting}
                  className="pr-10 rounded-full"
                />

                <button
                  type="submit"
                  disabled={!text.trim() || submitting}
                  className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-muted disabled:opacity-40"
                >
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ShortComments;
