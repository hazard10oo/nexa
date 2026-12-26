import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Search, Settings, X } from "lucide-react";
import GlobalSearch from "./GlobalSearch";
import NotificationsMenu from "./NotificationsMenu";
import useData from "../hooks/useData";
import { getInitials } from "../utils/getInitials";

const pageTitles = {
  "/": "Dashboard",
  "/projects": "Projects",
  "/tasks": "Tasks",
  "/clients": "Clients",
  "/settings": "Settings",
};

function Header({ onMenuClick }) {
  const { pathname } = useLocation();
  const { profile } = useData();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const profileRef = useRef(null);

  const title = pageTitles[`/${pathname.split("/")[1]}`] ?? "Nexa";

  useEffect(() => {
    const handleMouseDown = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="sticky top-0 z-20 border-b border-white/[0.06] bg-bg/30 backdrop-blur">
      <header className="flex h-[72px] items-center gap-4 px-4 sm:px-8">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-muted hover:bg-surface hover:text-text lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h1>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">
            <GlobalSearch />
          </div>

          <button
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-muted transition-colors hover:bg-white/[0.07] hover:text-text sm:hidden"
            aria-label={isSearchOpen ? "Close search" : "Open search"}
            aria-expanded={isSearchOpen}
          >
            {isSearchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <NotificationsMenu />

          <div ref={profileRef} className="relative">
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="rounded-full bg-[conic-gradient(from_180deg,#7C3AED,#C4B5FD,#7C3AED)] p-[2px]"
              aria-label="Open profile menu"
              aria-expanded={isProfileOpen}
              aria-haspopup="menu"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bg text-sm font-semibold">
                {getInitials(profile.name)}
              </span>
            </button>

            {isProfileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-xl border border-white/[0.07] bg-card p-2 shadow-xl"
              >
                <div className="px-3 py-2">
                  <p className="truncate text-sm font-medium">{profile.name}</p>
                  <p className="truncate text-xs text-muted">{profile.email}</p>
                </div>
                <Link
                  to="/settings"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-text"
                >
                  <Settings size={16} />
                  Settings
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {isSearchOpen && (
        <div className="px-4 pb-3 sm:hidden">
          <GlobalSearch fullWidth onNavigate={() => setIsSearchOpen(false)} />
        </div>
      )}
    </div>
  );
}

export default Header;
