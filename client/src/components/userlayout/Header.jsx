import {
  EllipsisVertical,
  Flag,
  LogOut,
  Menu,
  Mic,
  Moon,
  Search,
  Settings,
  Sun,
  UploadCloud,
  User,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAppAuth } from "../auth/AppAuthProvider";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { Button } from "../ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

function YouTubeLogo() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/home")}
      className="flex shrink-0 items-center gap-1.5"
      aria-label="Home"
    >
      <span className="relative flex h-7 w-10 items-center justify-center rounded-[9px] bg-[#ff0000]">
        <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
      </span>

      <span className="text-xl font-bold tracking-[-0.7px]">YouTube</span>

      <span className="-mt-4 text-[9px] text-muted-foreground">IN</span>
    </button>
  );
}

function Header({ onMenuClick, searchValue, setSearchValue, theme, setTheme }) {
  const navigate = useNavigate();

  const { user, logout } = useAppAuth();

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) {
      navigate("/search");
      return;
    }

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <TooltipProvider>
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-3 border-b border-border bg-background px-4">
        {/* MENU */}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full"
          onClick={onMenuClick}
        >
          <Menu className="size-6" />
        </Button>

        {/* LOGO */}
        <YouTubeLogo />

        {/* SEARCH */}
        <div className="mx-auto hidden w-full max-w-[650px] items-center md:flex">
          <form className="flex w-full" onSubmit={handleSearch}>
            <div className="flex h-10 flex-1 items-center rounded-l-full border border-border bg-background px-4">
              <Search className="mr-3 size-5 text-muted-foreground" />

              <input
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />

              {searchValue && (
                <button
                  type="button"
                  onClick={() => setSearchValue("")}
                  className="rounded-full p-1 hover:bg-muted"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <Button
              type="submit"
              variant="outline"
              className="h-10 w-16 rounded-l-none rounded-r-full border-l-0"
            >
              <Search className="size-5" />
            </Button>
          </form>

          <Tooltip>
            <TooltipTrigger
              type="button"
              className="ml-3 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Mic className="size-5" />
            </TooltipTrigger>

            <TooltipContent>Search with your voice</TooltipContent>
          </Tooltip>
        </div>

        {/* RIGHT SIDE */}
        <div className="ml-auto flex items-center gap-1">
          {/* MOBILE SEARCH */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => {
              if (searchValue.trim()) {
                navigate(`/search?q=${encodeURIComponent(searchValue.trim())}`);
              } else {
                navigate("/search");
              }
            }}
          >
            <Search className="size-5" />
          </Button>

          {/* CREATE */}
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => navigate("/upload")}
          >
            <UploadCloud className="mr-2 size-5" />

            <span className="hidden sm:inline">Create</span>
          </Button>

          {/* MORE MENU */}
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <EllipsisVertical className="size-5" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-64">
              {/* APPEARANCE */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  {theme === "dark" ? (
                    <Moon className="mr-2 size-4" />
                  ) : (
                    <Sun className="mr-2 size-4" />
                  )}
                  Appearance
                </DropdownMenuSubTrigger>

                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    <Sun className="mr-2 size-4" />
                    Light theme
                    {theme === "light" && " ✓"}
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <Moon className="mr-2 size-4" />
                    Dark theme
                    {theme === "dark" && " ✓"}
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    <Settings className="mr-2 size-4" />
                    Use device theme
                    {theme === "system" && " ✓"}
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuItem onClick={() => navigate("/settings")}>
                <Settings className="mr-2 size-4" />
                Settings
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/report-history")}>
                <Flag className="mr-2 size-4" />
                Report history
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/help")}>
                Help
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => navigate("/feedback")}>
                Send feedback
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* USER */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="ml-1 rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring">
                <Avatar className="size-9">
                  <AvatarImage
                    src={user.imageUrl || user.profilePic}
                    alt={user.name || "User"}
                  />

                  <AvatarFallback>
                    {(user.name || "U").charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-72">
                {/* USER INFO */}
                <div className="flex items-center gap-3 px-3 py-3">
                  <Avatar className="size-10">
                    <AvatarImage src={user.imageUrl || user.profilePic} />

                    <AvatarFallback>
                      {(user.name || "U").charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <p className="truncate font-medium">{user.name}</p>

                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>

                <DropdownMenuSeparator />

                {/* PROFILE */}
                <DropdownMenuItem onClick={() => navigate("/profile")}>
                  <User className="mr-2 size-4" />
                  Your profile
                </DropdownMenuItem>

                {/* SETTINGS */}
                <DropdownMenuItem onClick={() => navigate("/settings")}>
                  <Settings className="mr-2 size-4" />
                  Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                {/* LOGOUT */}
                <DropdownMenuItem
                  onClick={logout}
                  className="text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
                >
                  <LogOut className="mr-2 size-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => navigate("/login")}
            >
              <User className="mr-2 size-4" />
              Sign in
            </Button>
          )}
        </div>
      </header>
    </TooltipProvider>
  );
}

export default Header;
