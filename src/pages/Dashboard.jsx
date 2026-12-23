import { Link } from "react-router-dom";
import { Activity, CheckSquare, Folder, Users } from "lucide-react";
import useData from "../hooks/useData";
import StatCard from "../components/ui/StatCard";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import DonutChart from "../components/ui/DonutChart";
import { taskStatusColors, taskStatuses } from "../data/constants";
import { formatDate } from "../utils/formatDate";
import { countCreatedSince } from "../utils/countCreatedSince";

function Dashboard() {
  const { projects, tasks, clients } = useData();

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress",
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;
  const newProjectsThisWeek = countCreatedSince(projects, 7);

  const recentProjects = [...projects]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);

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
  const taskSegments = taskStatuses.map((status) => {
    const count = tasks.filter((task) => task.status === status).length;

    return {
      label: status,
      value: count,
      color: taskStatusColors[status],
      percent:
        tasks.length === 0 ? 0 : Math.round((count / tasks.length) * 100),
    };
  });

  return (
    <div className="space-y-5">
      <section
        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Statistics"
      >
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={Folder}
          delta={newProjectsThisWeek}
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

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card p-7 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Projects</h2>
            <Link
              to="/projects"
              className="text-sm font-semibold text-secondary transition-colors hover:text-highlight"
            >
              View all
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <p className="mt-5 text-sm text-muted">No projects yet.</p>
          ) : (
            <ul className="mt-5 divide-y divide-white/[0.06]">
              {recentProjects.map((project) => (
                <li key={project.id} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold">{project.name}</p>
                      <p className="text-sm text-muted">
                        {getClientName(project.clientId)}
                      </p>
                    </div>
                    <StatusBadge label={project.status} />
                  </div>
                  <div className="mt-4">
                    <ProgressBar value={project.progress} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-7">
          <h2 className="text-xl font-bold">Task Summary</h2>

          <div className="mt-6">
            <DonutChart
              segments={taskSegments}
              total={tasks.length}
              label="Total tasks"
            />
          </div>

          <ul className="mt-6 space-y-3">
            {taskSegments.map((segment) => (
              <li
                key={segment.label}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-[4px]"
                    style={{ backgroundColor: segment.color }}
                    aria-hidden="true"
                  />
                  {segment.label}
                </span>
                <span className="tabular-nums text-muted">
                  {segment.value} · {segment.percent}%
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card p-7">
        <h2 className="text-xl font-bold">Recent Activity</h2>

        <ul className="mt-5 space-y-4">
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
