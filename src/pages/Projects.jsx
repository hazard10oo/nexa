import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import useData from "../hooks/useData";
import SearchInput from "../components/ui/SearchInput";
import FilterDropdown from "../components/ui/FilterDropdown";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import Modal from "../components/ui/Modal";
import ProjectForm from "../components/ProjectForm";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import { projectStatuses } from "../data/constants";
import { formatDate } from "../utils/formatDate";

function Projects() {
  const { projects, setProjects, setTasks, clients } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const getClientName = (clientId) =>
    clients.find((client) => client.id === clientId)?.name ?? "Unknown client";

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-72">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search projects..."
          />
        </div>
        <FilterDropdown
          label="Filter by status"
          allLabel="All statuses"
          value={statusFilter}
          onChange={setStatusFilter}
          options={projectStatuses}
        />
        <p className="text-sm text-muted sm:ml-auto">
          {filteredProjects.length} of {projects.length} projects
        </p>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary"
        >
          <Plus size={16} />
          New Project
        </button>
      </div>

      <div className="rounded-xl border border-surface bg-card">
        {filteredProjects.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">
            No projects match your search.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-surface text-muted">
                  <th scope="col" className="px-5 py-3 font-medium">
                    Project
                  </th>
                  <th scope="col" className="px-5 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Client
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Due date
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-surface/40">
                    <td className="px-5 py-4">
                      <Link
                        to={`/projects/${project.id}`}
                        className="font-medium transition-colors hover:text-highlight"
                      >
                        {project.name}
                      </Link>
                      <p className="max-w-xs truncate text-muted">
                        {project.description}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {getClientName(project.clientId)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {formatDate(project.dueDate)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge label={project.status} />
                    </td>
                    <td className="w-48 px-5 py-4">
                      <ProgressBar value={project.progress} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingProject(project)}
                          className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-text"
                          aria-label={`Edit ${project.name}`}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setProjectToDelete(project)}
                          className="rounded-lg p-2 text-muted transition-colors hover:bg-red-500/15 hover:text-red-400"
                          aria-label={`Delete ${project.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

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
