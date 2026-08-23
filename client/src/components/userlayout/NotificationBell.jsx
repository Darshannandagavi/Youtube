import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Check,
  MessageCircle,
  ThumbsUp,
  UserPlus,
  MoreVertical,
  Trash2,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../../axiosConfig";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function formatNotificationDate(date) {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days}d`;
  }

  return new Date(date).toLocaleDateString();
}

function getNotificationIcon(type) {
  switch (type) {
    case "subscribe":
      return UserPlus;

    case "comment":
      return MessageCircle;

    case "like":
      return ThumbsUp;

    default:
      return Bell;
  }
}

function NotificationBell() {
  const navigate = useNavigate();

  const containerRef = useRef(null);

  const [open, setOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(false);

  const [actionLoading, setActionLoading] = useState(null);

  // ─────────────────────────────────────────────
  // LOAD UNREAD COUNT
  // ─────────────────────────────────────────────

  const loadUnreadCount = async () => {
    try {
      const { data } = await API.get("/notifications/unread-count");

      setUnreadCount(Number(data.unreadCount || 0));
    } catch (err) {
      console.error("Notification count error:", err);
    }
  };

  // ─────────────────────────────────────────────
  // LOAD NOTIFICATIONS
  // ─────────────────────────────────────────────

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const { data } = await API.get("/notifications");

      setNotifications(
        Array.isArray(data.notifications) ? data.notifications : [],
      );

      setUnreadCount(Number(data.unreadCount || 0));
    } catch (err) {
      console.error("Notifications error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────
  // INITIAL COUNT
  // ─────────────────────────────────────────────

  useEffect(() => {
    loadUnreadCount();

    const interval = setInterval(loadUnreadCount, 30000);

    return () => clearInterval(interval);
  }, []);

  // ─────────────────────────────────────────────
  // CLOSE WHEN CLICKING OUTSIDE
  // ─────────────────────────────────────────────

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ─────────────────────────────────────────────
  // TOGGLE
  // ─────────────────────────────────────────────

  const toggleNotifications = () => {
    const nextState = !open;

    setOpen(nextState);

    if (nextState) {
      loadNotifications();
    }
  };

  // ─────────────────────────────────────────────
  // MARK ONE READ
  // ─────────────────────────────────────────────

  const markAsRead = async (notification) => {
    if (notification.isRead) {
      return;
    }

    try {
      setActionLoading(notification._id);

      await API.put(`/notifications/${notification._id}/read`);

      setNotifications((current) =>
        current.map((item) =>
          item._id === notification._id
            ? {
                ...item,
                isRead: true,
              }
            : item,
        ),
      );

      setUnreadCount((current) => Math.max(0, current - 1));
    } catch (err) {
      console.error("Mark notification read error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // MARK ALL READ
  // ─────────────────────────────────────────────

  const markAllAsRead = async () => {
    if (unreadCount === 0) {
      return;
    }

    try {
      setActionLoading("all");

      await API.put("/notifications/read-all");

      setNotifications((current) =>
        current.map((item) => ({
          ...item,
          isRead: true,
        })),
      );

      setUnreadCount(0);
    } catch (err) {
      console.error("Mark all notifications read error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // DELETE ONE
  // ─────────────────────────────────────────────

  const deleteNotification = async (notificationId) => {
    try {
      setActionLoading(`delete-${notificationId}`);

      const notification = notifications.find(
        (item) => item._id === notificationId,
      );

      await API.delete(`/notifications/${notificationId}`);

      setNotifications((current) =>
        current.filter((item) => item._id !== notificationId),
      );

      if (notification && !notification.isRead) {
        setUnreadCount((current) => Math.max(0, current - 1));
      }
    } catch (err) {
      console.error("Delete notification error:", err);
    } finally {
      setActionLoading(null);
    }
  };

  // ─────────────────────────────────────────────
  // OPEN RELATED CONTENT
  // ─────────────────────────────────────────────

  const openNotification = async (notification) => {
    await markAsRead(notification);

    setOpen(false);

    if (notification.video?._id) {
      navigate(`/watch/${notification.video._id}`);

      return;
    }

    if (notification.short?._id) {
      navigate(`/shorts/${notification.short._id}`);

      return;
    }

    if (notification.type === "subscribe" && notification.sender?._id) {
      navigate(`/channel/${notification.sender._id}`);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Bell */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={toggleNotifications}
        className="relative rounded-full"
        aria-label="Notifications"
      >
        <Bell className="size-5" />

        {unreadCount > 0 && (
          <span className="absolute right-0.5 top-0.5 flex min-w-4.5 h-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-12 z-[100] w-[380px] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="font-semibold">Notifications</h2>

              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">
                  {unreadCount} unread
                </p>
              )}
            </div>

            {unreadCount > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                disabled={actionLoading === "all"}
                className="rounded-full text-xs"
              >
                {actionLoading === "all" ? (
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                ) : (
                  <CheckCheck className="mr-1.5 size-3.5" />
                )}
                Mark all as read
              </Button>
            )}
          </div>

          {/* Content */}
          <div className="max-h-[520px] overflow-y-auto">
            {loading ? (
              <div className="flex min-h-[220px] items-center justify-center">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
                  <Bell className="size-6 text-muted-foreground" />
                </div>

                <h3 className="font-semibold">No notifications</h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  Your notifications will appear here.
                </p>
              </div>
            ) : (
              <div>
                {notifications.map((notification) => {
                  const Icon = getNotificationIcon(notification.type);

                  const sender = notification.sender;

                  const isDeleting =
                    actionLoading === `delete-${notification._id}`;

                  return (
                    <div
                      key={notification._id}
                      className={`group relative flex gap-3 px-4 py-3 transition-colors hover:bg-muted ${
                        !notification.isRead ? "bg-muted/50" : ""
                      }`}
                    >
                      {/* Notification icon */}
                      <button
                        type="button"
                        onClick={() => openNotification(notification)}
                        className="shrink-0"
                      >
                        <Avatar className="size-10">
                          <AvatarImage
                            src={sender?.imageUrl || sender?.profilePic}
                            alt={sender?.name || "User"}
                          />

                          <AvatarFallback>
                            {(sender?.name || "U").charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </button>

                      {/* Text */}
                      <button
                        type="button"
                        onClick={() => openNotification(notification)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-start gap-2">
                          <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                          <p className="line-clamp-3 text-sm leading-5">
                            {notification.message}
                          </p>
                        </div>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatNotificationDate(notification.createdAt)}
                        </p>
                      </button>

                      {/* Unread dot */}
                      {!notification.isRead && (
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-blue-600" />
                      )}

                      {/* Menu */}
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();

                            setActionLoading(
                              actionLoading === `menu-${notification._id}`
                                ? null
                                : `menu-${notification._id}`,
                            );
                          }}
                          className="flex size-8 items-center justify-center rounded-full opacity-0 hover:bg-background group-hover:opacity-100"
                        >
                          <MoreVertical className="size-4" />
                        </button>

                        {actionLoading === `menu-${notification._id}` && (
                          <div className="absolute right-0 top-9 z-50 w-48 rounded-xl border border-border bg-popover p-1 shadow-lg">
                            {!notification.isRead && (
                              <button
                                type="button"
                                onClick={() => markAsRead(notification)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                              >
                                <Check className="size-4" />
                                Mark as read
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() =>
                                deleteNotification(notification._id)
                              }
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                            >
                              {isDeleting ? (
                                <Loader2 className="size-4 animate-spin" />
                              ) : (
                                <Trash2 className="size-4" />
                              )}
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
