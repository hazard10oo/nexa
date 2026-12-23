import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, Menu, Search, Settings } from "lucide-react";

const pageTitles = {
  "/": "Dashboard",
  "/projects": "Projects",
  "/tasks": "Tasks",
  "/clients": "Clients",
  "/settings": "Settings",
};

const isMac =
  typeof navigator !== "undefined" && /Mac/.test(navigator.userAgent);

function Header({ onMenuClick }) {
  const { pathname } = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const searchRef = useRef(null);

  const title = pageTitles[`/${pathname.split("/")[1]}`] ?? "Nexa";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-4 border-b border-white/[0.06] bg-bg/30 px-4 backdrop-blur sm:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-muted hover:bg-surface hover:text-text lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h1>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            ref={searchRef}
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="h-10 w-72 rounded-xl border border-white/[0.07] bg-white/[0.03] pl-10 pr-16 text-sm text-text placeholder:text-muted focus:border-secondary/50 focus:outline-none"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[11px] text-muted">
            {isMac ? "⌘K" : "Ctrl K"}
          </kbd>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-muted transition-colors hover:bg-white/[0.07] hover:text-text"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>

        <div className="relative">
          <button
            onClick={() => setIsProfileOpen((prev) => !prev)}
            className="rounded-full bg-[conic-gradient(from_180deg,#7C3AED,#C4B5FD,#7C3AED)] p-[2px]"
            aria-label="Open profile menu"
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bg text-sm font-semibold">
              M
            </span>
          </button>

          {isProfileOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-xl border border-white/[0.07] bg-card p-2 shadow-xl"
            >
              <div className="px-3 py-2">
                <p className="text-sm font-medium">Mohamed</p>
                <p className="text-xs text-muted">mohamed@nexa.app</p>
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
  );
}

export default Header;
