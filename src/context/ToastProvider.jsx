import { useCallback, useRef, useState } from "react";
import { CircleCheck, CircleX, X } from "lucide-react";
import { ToastContext } from "./ToastContext";

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success") => {
      const id = nextId.current++;

      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), 4000);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div
        className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-card p-4 shadow-xl ${
              toast.type === "error"
                ? "border-red-500/30"
                : "border-emerald-400/30"
            }`}
          >
            {toast.type === "error" ? (
              <CircleX size={18} className="mt-0.5 shrink-0 text-red-400" />
            ) : (
              <CircleCheck
                size={18}
                className="mt-0.5 shrink-0 text-emerald-300"
              />
            )}
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              onClick={() => dismiss(toast.id)}
              className="rounded-md p-0.5 text-muted transition-colors hover:text-text"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
