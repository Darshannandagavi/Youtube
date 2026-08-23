import {
  ChevronDown,
  ChevronRight,
  Clock3,
  Gamepad2,
  History,
  Home,
  Library,
  ListVideo,
  Menu,
  Music2,
  Newspaper,
  Play,
  PlaySquare,
  ShoppingBag,
  ThumbsUp,
  Tv,
  User,
  Users,
  Video,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import API from "../../axiosConfig";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

import { Separator } from "../ui/separator";

const DEFAULT_CATEGORIES = [
  {
    name: "Shopping",
    icon: ShoppingBag,
  },
  {
    name: "Music",
    icon: Music2,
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

function Sidebar({
  collapsed = false,
  setCollapsed,
  mobileOpen = false,
  onMobileClose,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [subscriptions, setSubscriptions] = useState([]);
  const [showAllSubscriptions, setShowAllSubscriptions] = useState(false);

  const [loadingSubscriptions, setLoadingSubscriptions] = useState(true);

  const loadSubscriptions = async () => {
    try {
      setLoadingSubscriptions(true);

      const { data } = await API.get("/subscriptions");

      setSubscriptions(
        Array.isArray(data?.subscriptions) ? data.subscriptions : [],
      );
    } catch (error) {
      console.error("Sidebar subscriptions error:", error);

      setSubscriptions([]);
    } finally {
      setLoadingSubscriptions(false);
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const go = (path) => {
    navigate(path);

    if (onMobileClose) {
      onMobileClose();
    }
  };

  const isActive = (path) => {
    if (path === "/home") {
      return location.pathname === "/" || location.pathname === "/home";
    }

    return location.pathname === path;
  };

  const visibleSubscriptions = showAllSubscriptions
    ? subscriptions
    : subscriptions.slice(0, 5);

  const mainItems = [
    {
      label: "Home",
      icon: Home,
      path: "/home",
    },
    {
      label: "Shorts",
      icon: PlaySquare,
      path: "/shorts",
    },
    {
      label: "Subscriptions",
      icon: Users,
      path: "/subscriptions",
    },
  ];

  const youItems = [
    {
      label: "You",
      icon: User,
      path: "/you",
    },
    {
      label: "History",
      icon: History,
      path: "/history",
    },
    {
      label: "Playlists",
      icon: ListVideo,
      path: "/playlists",
    },
    {
      label: "Watch later",
      icon: Clock3,
      path: "/watch-later",
    },
    {
      label: "Liked videos",
      icon: ThumbsUp,
      path: "/liked",
    },
  ];

  const renderMainItem = (item) => {
    const Icon = item.icon;

    const active = isActive(item.path);

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => go(item.path)}
        className={`flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted ${
          collapsed ? "justify-center px-0" : "gap-5"
        } ${active ? "bg-muted font-medium" : ""}`}
      >
        <Icon className="size-5 shrink-0" />

        {!collapsed && <span>{item.label}</span>}
      </button>
    );
  };

  const renderYouItem = (item) => {
    const Icon = item.icon;

    const active = isActive(item.path);

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => go(item.path)}
        className={`flex w-full items-center gap-5 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted ${
          active ? "bg-muted font-medium" : ""
        }`}
      >
        <Icon className="size-5 shrink-0" />

        <span>{item.label}</span>
      </button>
    );
  };

  const renderSubscriptions = () => {
    if (loadingSubscriptions) {
      return (
        <div className="space-y-3 px-3 py-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="size-7 animate-pulse rounded-full bg-muted" />

              <div className="h-3 w-28 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      );
    }

    if (!subscriptions.length) {
      return (
        <button
          type="button"
          onClick={() => go("/subscriptions")}
          className="w-full rounded-lg px-3 py-2 text-left text-xs leading-5 text-muted-foreground hover:bg-muted"
        >
          You haven't subscribed to any channels yet.
        </button>
      );
    }

    return (
      <div className="space-y-1">
        {visibleSubscriptions.map((subscription) => {
          const channel = subscription?.channel;

          if (!channel?._id) {
            return null;
          }

          return (
            <button
              key={subscription._id}
              type="button"
              onClick={() => go("/subscriptions")}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
              title={channel.name}
            >
              <Avatar className="size-7 shrink-0">
                <AvatarImage
                  src={channel.imageUrl || channel.profilePic}
                  alt={channel.name}
                />

                <AvatarFallback>
                  {(channel.name || "C").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <span className="min-w-0 flex-1 truncate">{channel.name}</span>
            </button>
          );
        })}

        {subscriptions.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAllSubscriptions((value) => !value)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            {showAllSubscriptions ? (
              <ChevronDown className="size-5" />
            ) : (
              <ChevronRight className="size-5" />
            )}

            {showAllSubscriptions
              ? "Show less"
              : `Show ${subscriptions.length - 5} more`}
          </button>
        )}
      </div>
    );
  };

  const desktopSidebar = (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-40 hidden overflow-y-auto border-r border-border bg-background px-2 py-3 lg:block ${
        collapsed ? "w-[76px]" : "w-[240px]"
      }`}
    >
      <div className="space-y-1">{mainItems.map(renderMainItem)}</div>

      {!collapsed && (
        <>
          {/* SUBSCRIPTIONS */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">Subscriptions</div>

          {renderSubscriptions()}

          {/* YOU */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">You</div>

          <div className="space-y-1">{youItems.map(renderYouItem)}</div>

          {/* EXPLORE */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">Explore</div>

          <div className="space-y-1">
            {DEFAULT_CATEGORIES.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    go(
                      `/explore/${category.name
                        .toLowerCase()
                        .replaceAll(" ", "-")}`,
                    )
                  }
                  className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                >
                  <Icon className="size-5 shrink-0" />

                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          {/* MORE */}
          <Separator className="my-3" />

          <div className="px-3 pb-2 text-sm font-semibold">
            More from YouTube
          </div>

          <div className="space-y-1 text-sm">
            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              <Play className="size-5 fill-current text-red-600" />
              YouTube Premium
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              <Music2 className="size-5 text-red-600" />
              YouTube Music
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-5 rounded-lg px-3 py-2.5 hover:bg-muted"
            >
              <Play className="size-5 fill-current text-red-600" />
              YouTube Kids
            </button>
          </div>

          <Separator className="my-3" />

          <div className="px-3 text-xs leading-5 text-muted-foreground">
            About · Press · Copyright · Contact us
            <br />
            Creators · Advertise · Developers
            <br />
            Terms · Privacy · Policy & Safety
          </div>
        </>
      )}

      {/* COLLAPSE */}
      <div className="mt-4">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? (
            <ChevronRight className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </div>
    </aside>
  );

  const mobileSidebar = (
    <div
      className={`fixed inset-0 z-[60] lg:hidden ${
        mobileOpen ? "block" : "pointer-events-none hidden"
      }`}
    >
      {/* BACKDROP */}
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onMobileClose}
        aria-label="Close menu"
      />

      {/* DRAWER */}
      <aside className="relative h-full w-[280px] overflow-y-auto bg-background p-3 shadow-xl">
        <div className="mb-4 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onMobileClose}
          >
            <X className="size-5" />
          </Button>

          <button
            type="button"
            onClick={() => go("/home")}
            className="flex items-center gap-1.5"
          >
            <span className="relative flex h-7 w-10 items-center justify-center rounded-[9px] bg-[#ff0000]">
              <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
            </span>

            <span className="text-xl font-bold">YouTube</span>
          </button>
        </div>

        {/* MAIN */}
        <div className="space-y-1">
          {mainItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.path)}
                className={`flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm hover:bg-muted ${
                  isActive(item.path) ? "bg-muted font-medium" : ""
                }`}
              >
                <Icon className="size-5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* SUBSCRIPTIONS */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">Subscriptions</div>

        {renderSubscriptions()}

        {/* YOU */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">You</div>

        <div className="space-y-1">{youItems.map(renderYouItem)}</div>

        {/* EXPLORE */}
        <Separator className="my-3" />

        <div className="px-3 pb-2 text-sm font-semibold">Explore</div>

        <div className="space-y-1">
          {DEFAULT_CATEGORIES.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  go(
                    `/explore/${category.name
                      .toLowerCase()
                      .replaceAll(" ", "-")}`,
                  )
                }
                className="flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
              >
                <Icon className="size-5" />

                {category.name}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );

  return (
    <>
      {desktopSidebar}
      {mobileSidebar}
    </>
  );
}

export default Sidebar;
