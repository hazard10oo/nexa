import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckSquare } from "lucide-react";
import useData from "../hooks/useData";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import EmptyState from "../components/ui/EmptyState";
import { formatDate } from "../utils/formatDate";

function ProjectDetails() {
  const { id } = useParams();
  const { projects, tasks, clients } = useData();

  const project = projects.find((item) => item.id === Number(id));

  if (!project) {
    return (
      <div className="card p-8 text-center">
        <p className="text-muted">This project was not found.</p>
        <Link
          to="/projects"
          className="mt-4 inline-block text-sm font-semibold text-secondary transition-colors hover:text-highlight"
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
      value: client ? (
        <Link
          to={`/clients/${client.id}`}
          className="transition-colors hover:text-highlight"
        >
          {client.name} - {client.company}
        </Link>
      ) : (
        "Unknown client"
      ),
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

      <section className="card p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">{project.name}</h2>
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
              <dd className="mt-1 text-sm font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <p className="mb-2 text-xs text-muted">Progress</p>
          <ProgressBar value={project.progress} />
        </div>
      </section>

      <section className="card p-7">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Tasks ({projectTasks.length})</h2>
          <Link
            to={`/tasks?project=${project.id}`}
            className="text-sm font-semibold text-secondary transition-colors hover:text-highlight"
          >
            Manage tasks
          </Link>
        </div>

        {projectTasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="No tasks yet"
            message="Tasks you add to this project will show up here."
          />
        ) : (
          <ul className="mt-5 divide-y divide-white/[0.06]">
            {projectTasks.map((task) => (
              <li
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      task.status === "Completed"
                        ? "text-muted line-through"
                        : ""
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted">
                    Due {formatDate(task.dueDate)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge label={task.priority} />
                  <StatusBadge label={task.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ProjectDetails;
