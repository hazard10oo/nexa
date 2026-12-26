import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckSquare, Folder, Search, Users } from "lucide-react";
import useData from "../hooks/useData";

const isMac =
  typeof navigator !== "undefined" && /Mac/.test(navigator.userAgent);

function GlobalSearch({ fullWidth = false, onNavigate }) {
  const { projects, tasks, clients } = useData();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleMouseDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);

    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  const text = query.trim().toLowerCase();

  const results =
    text === ""
      ? []
      : [
          ...projects
            .filter((project) => project.name.toLowerCase().includes(text))
            .slice(0, 4)
            .map((project) => ({
              id: `project-${project.id}`,
              type: "Project",
              title: project.name,
              subtitle: project.status,
              to: `/projects/${project.id}`,
              icon: Folder,
            })),
          ...tasks
            .filter((task) => task.title.toLowerCase().includes(text))
            .slice(0, 4)
            .map((task) => ({
              id: `task-${task.id}`,
              type: "Task",
              title: task.title,
              subtitle:
                projects.find((project) => project.id === task.projectId)
                  ?.name ?? "",
              to: `/tasks?project=${task.projectId}`,
              icon: CheckSquare,
            })),
          ...clients
            .filter((client) =>
              [client.name, client.company].some((field) =>
                field?.toLowerCase().includes(text),
              ),
            )
            .slice(0, 4)
            .map((client) => ({
              id: `client-${client.id}`,
              type: "Client",
              title: client.name,
              subtitle: client.company,
              to: `/clients/${client.id}`,
              icon: Users,
            })),
        ];

  const handleSelect = (result) => {
    navigate(result.to);
    setQuery("");
    setIsOpen(false);
    inputRef.current?.blur();
    onNavigate?.();
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }

    if (event.key === "Enter" && results.length > 0) {
      handleSelect(results[0]);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleInputKeyDown}
        placeholder="Search..."
        aria-label="Search"
        autoComplete="off"
        autoFocus={fullWidth}
        className={`h-10 rounded-xl border border-white/[0.07] bg-white/[0.03] pl-10 pr-16 text-sm text-text placeholder:text-muted focus:border-secondary/50 focus:outline-none ${
          fullWidth ? "w-full" : "w-72"
        }`}
      />
      {query === "" && !fullWidth && (
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[11px] text-muted">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      )}

      {isOpen && text !== "" && (
        <div
          className={`absolute top-full z-30 mt-2 rounded-xl border border-white/[0.07] bg-card p-2 shadow-xl ${
            fullWidth ? "left-0 right-0" : "right-0 w-[360px]"
          }`}
        >
          {results.length === 0 ? (
            <p className="px-3 py-4 text-sm text-muted">
              No results for "{query.trim()}"
            </p>
          ) : (
            <ul>
              {results.map((result) => {
                const Icon = result.icon;

                return (
                  <li key={result.id}>
                    <button
                      onClick={() => handleSelect(result)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-highlight">
                        <Icon size={16} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {result.title}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {result.subtitle}
                        </span>
                      </span>
                      <span className="text-[11px] uppercase tracking-wide text-label">
                        {result.type}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default GlobalSearch;
