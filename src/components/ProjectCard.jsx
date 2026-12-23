import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import StatusBadge from "./ui/StatusBadge";
import ProgressBar from "./ui/ProgressBar";
import { formatShortDate } from "../utils/formatDate";

function ProjectCard({
  project,
  clientName,
  taskTotal,
  taskDone,
  onEdit,
  onDelete,
}) {
  return (
    <article className="card group relative flex flex-col p-6 transition duration-200 hover:-translate-y-0.5 hover:border-secondary/30">
      <div className="flex items-start justify-between gap-3">
        <StatusBadge label={project.status} />

        <div className="relative z-10 -mr-2 -mt-1 flex gap-1 transition-opacity lg:opacity-0 lg:focus-within:opacity-100 lg:group-hover:opacity-100">
          <button
            onClick={onEdit}
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-white/10 hover:text-text"
            aria-label={`Edit ${project.name}`}
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={onDelete}
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/15 hover:text-red-400"
            aria-label={`Delete ${project.name}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <h3 className="mt-4 text-xl font-bold">
        <Link
          to={`/projects/${project.id}`}
          className="after:absolute after:inset-0"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-muted">{clientName}</p>

      <div className="mb-5 mt-5">
        <ProgressBar value={project.progress} />
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4 text-sm text-muted">
        <span className="tabular-nums">
          {taskDone} / {taskTotal} tasks
        </span>
        <span>Due {formatShortDate(project.dueDate)}</span>
      </div>
    </article>
  );
}

export default ProjectCard;
