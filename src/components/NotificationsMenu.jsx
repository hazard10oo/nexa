import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, CircleAlert, Clock } from "lucide-react";
import useData from "../hooks/useData";
import { getAlerts } from "../utils/getAlerts";

function NotificationsMenu() {
  const { projects, tasks } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const alerts = getAlerts(projects, tasks);

  useEffect(() => {
    const handleMouseDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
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
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-muted transition-colors hover:bg-white/[0.07] hover:text-text"
        aria-label={
          alerts.length > 0
            ? `Notifications, ${alerts.length} alerts`
            : "Notifications"
        }
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Bell size={18} />
        {alerts.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-white">
            {alerts.length > 9 ? "9+" : alerts.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-30 mt-2 w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-white/[0.07] bg-card p-2 shadow-xl">
          <p className="px-3 py-2 text-sm font-semibold">Notifications</p>

          {alerts.length === 0 ? (
            <p className="px-3 pb-4 text-sm text-muted">
              You're all caught up.
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto">
              {alerts.map((alert) => (
                <li key={alert.id}>
                  <Link
                    to={alert.to}
                    onClick={() => setIsOpen(false)}
                    className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/5"
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        alert.level === "overdue"
                          ? "bg-red-500/15 text-red-400"
                          : "bg-amber-400/15 text-amber-300"
                      }`}
                    >
                      {alert.level === "overdue" ? (
                        <CircleAlert size={16} />
                      ) : (
                        <Clock size={16} />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {alert.title}
                      </span>
                      <span className="block text-xs text-muted">
                        {alert.message}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationsMenu;
