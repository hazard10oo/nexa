import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <p className="text-5xl font-bold text-secondary">404</p>
      <h2 className="mt-4 text-xl font-bold">Page not found</h2>
      <p className="mt-2 max-w-sm text-sm text-muted">
        The page you are looking for does not exist or was moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-secondary"
      >
        Back to dashboard
      </Link>
    </div>
  );
}

export default NotFound;
