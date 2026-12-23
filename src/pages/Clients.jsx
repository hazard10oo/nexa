import { useState } from "react";
import useData from "../hooks/useData";
import FilterChips from "../components/ui/FilterChips";
import StatusBadge from "../components/ui/StatusBadge";
import Avatar from "../components/ui/Avatar";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";

function Clients() {
  const { clients, clientsLoading, clientsError, reloadClients } = useData();
  const [sourceFilter, setSourceFilter] = useState("All");

  if (clientsLoading) {
    return <LoadingState message="Loading clients..." />;
  }

  if (clientsError) {
    return <ErrorState message={clientsError} onRetry={reloadClients} />;
  }

  const sourceOptions = [
    { value: "All", label: "All", count: clients.length },
    {
      value: "api",
      label: "API",
      count: clients.filter((client) => client.source === "api").length,
    },
    {
      value: "local",
      label: "Local",
      count: clients.filter((client) => client.source === "local").length,
    },
  ];

  const filteredClients =
    sourceFilter === "All"
      ? clients
      : clients.filter((client) => client.source === sourceFilter);

  return (
    <div className="space-y-6">
      <FilterChips
        label="Filter by source"
        options={sourceOptions}
        value={sourceFilter}
        onChange={setSourceFilter}
      />

      <div className="card">
        {filteredClients.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">
            No clients in this group yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] text-muted">
                  <th scope="col" className="px-6 py-4 font-medium">
                    Client
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Company
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-white/[0.03]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={client.name} image={client.image} />
                        <div>
                          <p className="font-semibold">{client.name}</p>
                          <p className="text-muted">{client.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">{client.company}</td>
                    <td className="px-6 py-4">
                      <StatusBadge
                        label={client.source === "api" ? "API" : "Local"}
                      />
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

export default Clients;
