import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

function UserLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchValue, setSearchValue] = useState("");

  const [theme, setThemeState] = useState(
    () => localStorage.getItem("youtube-theme") || "system",
  );

  const setTheme = (value) => {
    setThemeState(value);
    localStorage.setItem("youtube-theme", value);

    const root = document.documentElement;

    if (value === "dark") {
      root.classList.add("dark");
      return;
    }

    if (value === "light") {
      root.classList.remove("dark");
      return;
    }

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    root.classList.toggle("dark", systemDark);
  };

  useEffect(() => {
    setTheme(theme);
  }, [theme]);

  const toggleDesktopSidebar = () => {
    setSidebarCollapsed((value) => !value);
  };

  const openMobileSidebar = () => {
    setMobileSidebarOpen(true);
  };

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        onMenuClick={() => {
          if (window.innerWidth < 1024) {
            openMobileSidebar();
          } else {
            toggleDesktopSidebar();
          }
        }}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        theme={theme}
        setTheme={setTheme}
      />

      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={closeMobileSidebar}
      />

      <main
        className={`min-h-screen pt-16 transition-[padding] duration-200 ${
          sidebarCollapsed ? "lg:pl-[76px]" : "lg:pl-[240px]"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;
