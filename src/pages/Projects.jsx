import { useState } from "react";
import { Plus } from "lucide-react";
import useData from "../hooks/useData";
import SearchInput from "../components/ui/SearchInput";
import FilterChips from "../components/ui/FilterChips";
import Modal from "../components/ui/Modal";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import { projectStatuses } from "../data/constants";

function Projects() {
  const { projects, setProjects, tasks, setTasks, clients } = useData();
  const [search, setSearch] = useState("");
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

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips
          label="Filter by status"
          options={statusOptions}
          value={statusFilter}
          onChange={setStatusFilter}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="sm:w-64">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search projects..."
            />
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-secondary"
          >
            <Plus size={16} />
            New project
          </button>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="card p-10 text-center text-sm text-muted">
          No projects match your search.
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
