import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckSquare, Pencil, Plus, Trash2 } from "lucide-react";
import useData from "../hooks/useData";
import useToast from "../hooks/useToast";
import FilterChips from "../components/ui/FilterChips";
import FilterDropdown from "../components/ui/FilterDropdown";
import StatusBadge from "../components/ui/StatusBadge";
import Modal from "../components/ui/Modal";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import EmptyState from "../components/ui/EmptyState";
import TaskForm from "../components/TaskForm";
import { taskPriorities, taskStatuses } from "../data/constants";
import { formatShortDate } from "../utils/formatDate";
import { getToday } from "../utils/getToday";

function Tasks() {
  const { tasks, setTasks, projects } = useData();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const projectFilter = searchParams.get("project") ?? "All";
  const today = getToday();

  const handleProjectFilterChange = (value) => {
    setSearchParams(value === "All" ? {} : { project: value });
  };

  const getProjectName = (projectId) =>
    projects.find((project) => project.id === projectId)?.name ??
    "Unknown project";

  const handleStatusChange = (taskId, status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  };

  const handleAddTask = (formValues) => {
    const nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

    const newTask = {
      ...formValues,
      id: nextId,
      createdAt: getToday(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setStatusFilter("All");
    setPriorityFilter("All");
    handleProjectFilterChange("All");
    setIsFormOpen(false);
    showToast("Task created");
  };

  const handleEditTask = (formValues) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTask.id ? { ...task, ...formValues } : task,
      ),
    );
    setEditingTask(null);
    showToast("Task updated");
  };

  const handleDeleteTask = () => {
    setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
    showToast("Task deleted");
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

        <div className="flex flex-wrap items-center gap-3">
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
            onChange={handleProjectFilterChange}
            options={projectOptions}
          />
          <button
            onClick={() => setIsFormOpen(true)}
            disabled={projects.length === 0}
            title={projects.length === 0 ? "Create a project first" : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-primary px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary"
          >
            <Plus size={15} />
            New task
          </button>
        </div>
      </div>

      <div className="card">
        {filteredTasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title={
              tasks.length === 0
                ? "No tasks yet"
                : "No tasks match these filters"
            }
            message={
              tasks.length === 0
                ? "Add a task to one of your projects to get started."
                : "Try changing or clearing the filters."
            }
          />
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
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingTask(task)}
                        className="rounded-lg p-2 text-muted transition-colors hover:bg-white/10 hover:text-text"
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => setTaskToDelete(task)}
                        className="rounded-lg p-2 text-muted transition-colors hover:bg-red-500/15 hover:text-red-400"
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {isFormOpen && (
        <Modal title="New Task" onClose={() => setIsFormOpen(false)}>
          <TaskForm
            projects={projects}
            submitLabel="Create task"
            onSubmit={handleAddTask}
            onCancel={() => setIsFormOpen(false)}
          />
        </Modal>
      )}

      {editingTask && (
        <Modal title="Edit Task" onClose={() => setEditingTask(null)}>
          <TaskForm
            projects={projects}
            initialValues={editingTask}
            submitLabel="Save changes"
            onSubmit={handleEditTask}
            onCancel={() => setEditingTask(null)}
          />
        </Modal>
      )}

      {taskToDelete && (
        <ConfirmationDialog
          title="Delete task"
          message={`Are you sure you want to delete "${taskToDelete.title}"? This cannot be undone.`}
          onConfirm={handleDeleteTask}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default Tasks;
