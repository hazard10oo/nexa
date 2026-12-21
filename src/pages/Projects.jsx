import { useState } from "react";
import useData from "../hooks/useData";
import SearchInput from "../components/ui/SearchInput";
import FilterDropdown from "../components/ui/FilterDropdown";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import { projectStatuses } from "../data/constants";
import { formatDate } from "../utils/formatDate";

function Projects() {
  const { projects, clients } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const getClientName = (clientId) =>
    clients.find((client) => client.id === clientId)?.name ?? "Unknown client";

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
                      <p className="font-medium">{project.name}</p>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Projects;
