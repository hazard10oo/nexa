import { useState } from "react";
import { Link } from "react-router-dom";
import useData from "../hooks/useData";
import FilterChips from "../components/ui/FilterChips";
import FilterDropdown from "../components/ui/FilterDropdown";
import StatusBadge from "../components/ui/StatusBadge";
import { taskPriorities, taskStatuses } from "../data/constants";
import { formatShortDate } from "../utils/formatDate";

function Tasks() {
  const { tasks, setTasks, projects } = useData();
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");

  const today = new Date().toISOString().slice(0, 10);

  const getProjectName = (projectId) =>
    projects.find((project) => project.id === projectId)?.name ??
    "Unknown project";

  const handleStatusChange = (taskId, status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  };

  const statusOptions = [
    { value: "All", label: "All", count: tasks.length },
    ...taskStatuses.map((status) => ({
      value: status,
      label: status,
      count: tasks.filter((task) => task.status === status).length,
    })),
  ];

  const projectOptions = projects.map((project) => ({
    value: String(project.id),
    label: project.name,
  }));

  const filteredTasks = tasks
    .filter((task) => statusFilter === "All" || task.status === statusFilter)
    .filter(
      (task) => priorityFilter === "All" || task.priority === priorityFilter,
    )
    .filter(
      (task) =>
        projectFilter === "All" || String(task.projectId) === projectFilter,
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterChips
          label="Filter by status"
          options={statusOptions}
          value={statusFilter}
          onChange={setStatusFilter}
        />

        <div className="flex flex-wrap gap-3">
          <FilterDropdown
            label="Filter by priority"
            allLabel="All priorities"
            value={priorityFilter}
            onChange={setPriorityFilter}
            options={taskPriorities}
          />
          <FilterDropdown
            label="Filter by project"
            allLabel="All projects"
            value={projectFilter}
            onChange={setProjectFilter}
            options={projectOptions}
          />
        </div>
      </div>

      <div className="card">
        {filteredTasks.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">
            {tasks.length === 0
              ? "No tasks yet."
              : "No tasks match these filters."}
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {filteredTasks.map((task) => {
              const isCompleted = task.status === "Completed";
              const isOverdue = !isCompleted && task.dueDate < today;

              return (
                <li
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                >
                  <div className="min-w-0">
                    <p
                      className={`font-semibold ${
                        isCompleted ? "text-muted line-through" : ""
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      <Link
                        to={`/projects/${task.projectId}`}
                        className="transition-colors hover:text-highlight"
                      >
                        {getProjectName(task.projectId)}
                      </Link>
                      <span aria-hidden="true"> · </span>
                      <span className={isOverdue ? "text-red-400" : ""}>
                        {isOverdue ? "Overdue · " : ""}Due{" "}
                        {formatShortDate(task.dueDate)}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge label={task.priority} />
                    <select
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(task.id, event.target.value)
                      }
                      aria-label={`Status of ${task.title}`}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-text focus:border-secondary/50 focus:outline-none"
                    >
                      {taskStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Tasks;
