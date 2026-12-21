import { Activity, CheckSquare, FolderKanban, Users } from "lucide-react";
import useData from "../hooks/useData";
import StatCard from "../components/ui/StatCard";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import { taskStatuses } from "../data/constants";
import { formatDate } from "../utils/formatDate";

function Dashboard() {
  const { projects, tasks, clients } = useData();

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress",
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const recentProjects = [...projects]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const activities = [
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      message: `Project "${project.name}" was created`,
      date: project.createdAt,
    })),
    ...tasks.map((task) => ({
      id: `task-${task.id}`,
      message: `Task "${task.title}" was added`,
      date: task.createdAt,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const getClientName = (clientId) =>
    clients.find((client) => client.id === clientId)?.name ?? "Unknown client";

  return (
    <div className="space-y-6">
      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Statistics"
      >
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={FolderKanban}
        />
        <StatCard
          title="Active Projects"
          value={activeProjects}
          icon={Activity}
        />
        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          icon={CheckSquare}
        />
        <StatCard title="Total Clients" value={clients.length} icon={Users} />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-surface bg-card p-5 lg:col-span-2">
          <h2 className="text-base font-semibold">Recent Projects</h2>

          {recentProjects.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No projects yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-surface">
              {recentProjects.map((project) => (
                <li key={project.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-sm text-muted">
                        {getClientName(project.clientId)}
                      </p>
                    </div>
                    <StatusBadge label={project.status} />
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={project.progress} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-surface bg-card p-5">
          <h2 className="text-base font-semibold">Task Summary</h2>

          <ul className="mt-4 space-y-4">
            {taskStatuses.map((status) => {
              const count = tasks.filter(
                (task) => task.status === status,
              ).length;
              const percent =
                tasks.length === 0
                  ? 0
                  : Math.round((count / tasks.length) * 100);

              return (
                <li key={status}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{status}</span>
                    <span className="text-muted">{count}</span>
                  </div>
                  <ProgressBar value={percent} />
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-surface bg-card p-5">
        <h2 className="text-base font-semibold">Recent Activity</h2>

        <ul className="mt-4 space-y-4">
          {activities.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 text-sm"
            >
              <span>{item.message}</span>
              <span className="shrink-0 text-muted">
                {formatDate(item.date)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Dashboard;
