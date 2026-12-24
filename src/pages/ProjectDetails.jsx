import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useData from "../hooks/useData";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import { formatDate } from "../utils/formatDate";

function ProjectDetails() {
  const { id } = useParams();
  const { projects, tasks, clients } = useData();

  const project = projects.find((item) => item.id === Number(id));

  if (!project) {
    return (
      <div className="rounded-xl border border-surface bg-card p-8 text-center">
        <p className="text-muted">This project was not found.</p>
        <Link
          to="/projects"
          className="mt-4 inline-block text-sm font-medium text-highlight hover:underline"
        >
          Back to projects
        </Link>
      </div>
    );
  }

  const client = clients.find((item) => item.id === project.clientId);
  const projectTasks = tasks.filter((task) => task.projectId === project.id);

  const details = [
    {
      label: "Client",
      value: client ? `${client.name} - ${client.company}` : "Unknown client",
    },
    { label: "Start date", value: formatDate(project.startDate) },
    { label: "Due date", value: formatDate(project.dueDate) },
  ];

  return (
    <div className="space-y-6">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      <section className="rounded-xl border border-surface bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              {project.description || "No description."}
            </p>
          </div>
          <StatusBadge label={project.status} />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-muted">{item.label}</dt>
              <dd className="mt-1 text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <p className="mb-2 text-xs text-muted">Progress</p>
          <ProgressBar value={project.progress} />
        </div>
      </section>

      <section className="rounded-xl border border-surface bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">
            Tasks ({projectTasks.length})
          </h2>
          <Link
            to={`/tasks?project=${project.id}`}
            className="text-sm font-semibold text-secondary transition-colors hover:text-highlight"
          >
            Manage tasks
          </Link>
        </div>

        {projectTasks.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No tasks for this project yet.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-surface">
            {projectTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium">{task.title}</p>
                  <p className="text-xs text-muted">
                    Due {formatDate(task.dueDate)}
                  </p>
                </div>
                <StatusBadge label={task.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProjectDetails;
