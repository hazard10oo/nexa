import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Search, Bell, ChevronDown, Settings } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/projects": "Projects",
  "/tasks": "Tasks",
  "/clients": "Clients",
  "/settings": "Settings",
};

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  const { pathname } = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const title = pageTitles[pathname] ?? "Nexa";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-surface bg-bg/80 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-muted hover:bg-surface hover:text-text lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <h1 className="text-lg font-semibold">{title}</h1>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <div className="relative hidden sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="w-64 rounded-lg border border-surface bg-card py-2 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </div>

        <button
          className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-text"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="relative">
          <button
            onClick={() => setIsProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-surface"
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              M
            </div>
            <ChevronDown size={16} className="text-muted" />
          </button>

          {isProfileOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-xl border border-surface bg-card p-2 shadow-xl"
            >
              <div className="px-3 py-2">
                <p className="text-sm font-medium">Mohamed</p>
                <p className="text-xs text-muted">mohamed@nexa.app</p>
              </div>
              <Link
                to="/settings"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface hover:text-text"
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
