import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Monitor,
  Moon,
  Palette,
  Settings as SettingsIcon,
  Sun,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAppAuth } from "../auth/AppAuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

const THEME_KEY = "youtube-theme";

function Settings() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAppAuth();

  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "system";

    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const applyTheme = (selectedTheme) => {
      const root = document.documentElement;

      root.classList.remove("light", "dark");

      if (selectedTheme === "system") {
        const prefersDark = window.matchMedia(
          "(prefers-color-scheme: dark)",
        ).matches;

        root.classList.add(prefersDark ? "dark" : "light");

        return;
      }

      root.classList.add(selectedTheme);
    };

    applyTheme(theme);

    localStorage.setItem("youtube-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [authLoading, user, navigate]);

  if (authLoading || !user) {
    return (
      <main className="min-h-screen bg-background">
        <div className="flex min-h-[70vh] items-center justify-center">
          <SettingsIcon className="size-7 animate-pulse text-muted-foreground" />
        </div>
      </main>
    );
  }

  const themeOptions = [
    {
      id: "system",
      label: "Use device theme",
      description: "Automatically match your device's appearance.",
      icon: Monitor,
    },
    {
      id: "light",
      label: "Light theme",
      description: "Use a light appearance.",
      icon: Sun,
    },
    {
      id: "dark",
      label: "Dark theme",
      description: "Use a dark appearance.",
      icon: Moon,
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1000px] px-4 py-6 md:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="size-5" />
          </Button>

          <div>
            <h1 className="text-2xl font-semibold">Settings</h1>

            <p className="text-sm text-muted-foreground">
              Manage your YouTube preferences
            </p>
          </div>
        </div>

        {/* Account */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <UserRound className="size-5" />

            <h2 className="text-lg font-semibold">Account</h2>
          </div>

          <div className="rounded-xl border border-border p-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-14">
                <AvatarImage
                  src={user.imageUrl || user.profilePic}
                  alt={user.name || "User"}
                />

                <AvatarFallback>
                  {(user.name || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h3 className="font-semibold">{user.name || "User"}</h3>

                <p className="truncate text-sm text-muted-foreground">
                  {user.email || ""}
                </p>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Appearance */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <Palette className="size-5" />

            <div>
              <h2 className="text-lg font-semibold">Appearance</h2>

              <p className="text-sm text-muted-foreground">
                Customize how YouTube looks on this device.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const selected = theme === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? "border-foreground/30 bg-muted"
                      : "border-border hover:bg-muted/60"
                  }`}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{option.label}</p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </div>

                  {selected && (
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="size-4" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Notifications */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <Bell className="size-5" />

            <div>
              <h2 className="text-lg font-semibold">Notifications</h2>

              <p className="text-sm text-muted-foreground">
                Notification preferences will be available here.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left opacity-60"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <Bell className="size-5" />
            </div>

            <div className="flex-1">
              <p className="font-medium">Notification settings</p>

              <p className="text-sm text-muted-foreground">Coming soon</p>
            </div>

            <ChevronRight className="size-5 text-muted-foreground" />
          </button>
        </section>
      </div>
    </main>
  );
}

export default Settings;
