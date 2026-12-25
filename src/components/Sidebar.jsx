import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  CheckSquare,
  Users,
  Settings,
  X,
} from "lucide-react";
import Logo from "./Logo";
import useData from "../hooks/useData";
import { getInitials } from "../utils/getInitials";

const navGroups = [
  {
    label: "Workspace",
    items: [
      { to: "/", label: "Dashboard", icon: LayoutDashboard },
      { to: "/projects", label: "Projects", icon: Folder },
      { to: "/tasks", label: "Tasks", icon: CheckSquare },
    ],
  },
  {
    label: "Manage",
    items: [
      { to: "/clients", label: "Clients", icon: Users },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

function Sidebar({ isOpen, onClose }) {
  const { profile } = useData();
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-white/[0.07] bg-sidebar transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between px-5">
          <Logo onClick={onClose} />
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted hover:bg-surface hover:text-text lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          className="flex-1 space-y-6 px-3 py-4"
          aria-label="Main navigation"
        >
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-label">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/15 text-text"
                          : "text-muted hover:bg-white/5 hover:text-text"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span
                            className="absolute -left-2 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-secondary to-primary shadow-[0_0_12px_rgba(167,139,250,0.7)]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          size={18}
                          className={isActive ? "text-secondary" : ""}
                        />
                        {label}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-sm font-semibold text-white">
              {getInitials(profile.name)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-muted">{profile.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
