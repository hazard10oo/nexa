import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Trash2, Users } from "lucide-react";
import useData from "../hooks/useData";
import useToast from "../hooks/useToast";
import FilterChips from "../components/ui/FilterChips";
import StatusBadge from "../components/ui/StatusBadge";
import Avatar from "../components/ui/Avatar";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import ClientForm from "../components/ClientForm";

function Clients() {
  const {
    clients,
    setClients,
    projects,
    clientsLoading,
    clientsError,
    reloadClients,
  } = useData();
  const { showToast } = useToast();
  const [sourceFilter, setSourceFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [clientToDelete, setClientToDelete] = useState(null);

  if (clientsLoading) {
    return <LoadingState message="Loading clients..." />;
  }

  if (clientsError) {
    return <ErrorState message={clientsError} onRetry={reloadClients} />;
  }

  const handleAddClient = (formValues) => {
    const nextId = Math.max(0, ...clients.map((client) => client.id)) + 1;

    const newClient = {
      ...formValues,
      id: nextId,
      image: "",
      source: "local",
    };

    setClients((prev) => [newClient, ...prev]);
    setSourceFilter("All");
    setIsFormOpen(false);
    showToast("Client added");
  };

  const handleEditClient = (formValues) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === editingClient.id ? { ...client, ...formValues } : client,
      ),
    );
    setEditingClient(null);
    showToast("Client updated");
  };

  const clientProjectCount = clientToDelete
    ? projects.filter((project) => project.clientId === clientToDelete.id)
        .length
    : 0;

  const handleDeleteClient = () => {
    setClients((prev) =>
      prev.filter((client) => client.id !== clientToDelete.id),
    );
    setClientToDelete(null);
    showToast("Client deleted");
  };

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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterChips
          label="Filter by source"
          options={sourceOptions}
          value={sourceFilter}
          onChange={setSourceFilter}
        />

        <button
          onClick={() => setIsFormOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-primary px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-secondary"
        >
          <Plus size={15} />
          New client
        </button>
      </div>

      <div className="card">
        {filteredClients.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No clients in this group"
            message="Try another filter or add a new client."
          />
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
                  <th scope="col" className="px-6 py-4">
                    <span className="sr-only">Actions</span>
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
                          <Link
                            to={`/clients/${client.id}`}
                            className="font-semibold transition-colors hover:text-highlight"
                          >
                            {client.name}
                          </Link>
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
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingClient(client)}
                          className="rounded-lg p-2 text-muted transition-colors hover:bg-white/10 hover:text-text"
                          aria-label={`Edit ${client.name}`}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setClientToDelete(client)}
                          className="rounded-lg p-2 text-muted transition-colors hover:bg-red-500/15 hover:text-red-400"
                          aria-label={`Delete ${client.name}`}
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
        <Modal title="New Client" onClose={() => setIsFormOpen(false)}>
          <ClientForm
            submitLabel="Add client"
            onSubmit={handleAddClient}
            onCancel={() => setIsFormOpen(false)}
          />
        </Modal>
      )}

      {editingClient && (
        <Modal title="Edit Client" onClose={() => setEditingClient(null)}>
          <ClientForm
            initialValues={editingClient}
            submitLabel="Save changes"
            onSubmit={handleEditClient}
            onCancel={() => setEditingClient(null)}
          />
        </Modal>
      )}

      {clientToDelete && clientProjectCount > 0 && (
        <ConfirmationDialog
          title="Can't delete this client"
          message={`${clientToDelete.name} has ${clientProjectCount} ${
            clientProjectCount === 1 ? "project" : "projects"
          }. Delete or reassign those projects first.`}
          cancelLabel="Got it"
          onCancel={() => setClientToDelete(null)}
        />
      )}

      {clientToDelete && clientProjectCount === 0 && (
        <ConfirmationDialog
          title="Delete client"
          message={`Are you sure you want to delete "${clientToDelete.name}"? This cannot be undone.`}
          onConfirm={handleDeleteClient}
          onCancel={() => setClientToDelete(null)}
        />
      )}
    </div>
  );
}

export default Clients;
