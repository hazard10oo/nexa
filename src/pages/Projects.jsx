import { useState } from "react";
import { Plus } from "lucide-react";
import useData from "../hooks/useData";
import FilterChips from "../components/ui/FilterChips";
import Modal from "../components/ui/Modal";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import { projectStatuses } from "../data/constants";

function Projects() {
  const { projects, setProjects, tasks, setTasks, clients } = useData();
  const [statusFilter, setStatusFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const getClientName = (clientId) =>
    clients.find((client) => client.id === clientId)?.name ?? "Unknown client";

  const getTaskCounts = (projectId) => {
    const projectTasks = tasks.filter((task) => task.projectId === projectId);

    return {
      total: projectTasks.length,
      done: projectTasks.filter((task) => task.status === "Completed").length,
    };
  };

  const handleAddProject = (formValues) => {
    const nextId = Math.max(0, ...projects.map((project) => project.id)) + 1;

    const newProject = {
      ...formValues,
      id: nextId,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setProjects((prev) => [newProject, ...prev]);
    setIsFormOpen(false);
  };

  const handleEditProject = (formValues) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === editingProject.id
          ? { ...project, ...formValues }
          : project,
      ),
    );
    setEditingProject(null);
  };

  const handleDeleteProject = () => {
    setProjects((prev) =>
      prev.filter((project) => project.id !== projectToDelete.id),
    );
    setTasks((prev) =>
      prev.filter((task) => task.projectId !== projectToDelete.id),
    );
    setProjectToDelete(null);
  };

  const statusOptions = [
    { value: "All", label: "All", count: projects.length },
    ...projectStatuses.map((status) => ({
      value: status,
      label: status,
      count: projects.filter((project) => project.status === status).length,
    })),
  ];

  const filteredProjects =
    statusFilter === "All"
      ? projects
      : projects.filter((project) => project.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterChips
          label="Filter by status"
          options={statusOptions}
          value={statusFilter}
          onChange={setStatusFilter}
        />

        <button
          onClick={() => setIsFormOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-primary px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-secondary"
        >
          <Plus size={15} />
          New project
        </button>
      </div>
      {filteredProjects.length === 0 ? (
        <div className="card p-10 text-center text-sm text-muted">
          {projects.length === 0
            ? "No projects yet. Create your first one."
            : "No projects with this status."}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const { total, done } = getTaskCounts(project.id);

            return (
              <ProjectCard
                key={project.id}
                project={project}
                clientName={getClientName(project.clientId)}
                taskTotal={total}
                taskDone={done}
                onEdit={() => setEditingProject(project)}
                onDelete={() => setProjectToDelete(project)}
              />
            );
          })}
        </div>
      )}

      {isFormOpen && (
        <Modal title="New Project" onClose={() => setIsFormOpen(false)}>
          <ProjectForm
            clients={clients}
            submitLabel="Create project"
            onSubmit={handleAddProject}
            onCancel={() => setIsFormOpen(false)}
          />
        </Modal>
      )}

      {editingProject && (
        <Modal title="Edit Project" onClose={() => setEditingProject(null)}>
          <ProjectForm
            clients={clients}
            initialValues={editingProject}
            submitLabel="Save changes"
            onSubmit={handleEditProject}
            onCancel={() => setEditingProject(null)}
          />
        </Modal>
      )}

      {projectToDelete && (
        <ConfirmationDialog
          title="Delete project"
          message={`Are you sure you want to delete "${projectToDelete.name}"? Its tasks will be deleted too. This cannot be undone.`}
          onConfirm={handleDeleteProject}
          onCancel={() => setProjectToDelete(null)}
        />
      )}
    </div>
  );
}

export default Projects;
