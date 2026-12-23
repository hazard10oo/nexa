import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useData from "../hooks/useData";
import Avatar from "../components/ui/Avatar";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressBar from "../components/ui/ProgressBar";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import { formatShortDate } from "../utils/formatDate";

function ClientDetails() {
  const { id } = useParams();
  const { clients, projects, clientsLoading, clientsError, reloadClients } =
    useData();

  if (clientsLoading) {
    return <LoadingState message="Loading client..." />;
  }

  if (clientsError) {
    return <ErrorState message={clientsError} onRetry={reloadClients} />;
  }

  const client = clients.find((item) => item.id === Number(id));

  if (!client) {
    return (
      <div className="card p-8 text-center">
        <p className="text-muted">This client was not found.</p>
        <Link
          to="/clients"
          className="mt-4 inline-block text-sm font-semibold text-secondary hover:text-highlight"
        >
          Back to clients
        </Link>
      </div>
    );
  }

  const clientProjects = projects.filter(
    (project) => project.clientId === client.id,
  );

  const details = [
    { label: "Email", value: client.email },
    { label: "Company", value: client.company },
  ];

  return (
    <div className="space-y-6">
      <Link
        to="/clients"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft size={16} />
        Back to clients
      </Link>

      <section className="card p-7">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar
            name={client.name}
            image={client.image}
            size="h-16 w-16"
            textSize="text-xl"
          />
          <div>
            <h2 className="text-2xl font-bold">{client.name}</h2>
            <div className="mt-2">
              <StatusBadge label={client.source === "api" ? "API" : "Local"} />
            </div>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-muted">{item.label}</dt>
              <dd className="mt-1 break-all text-sm font-semibold">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card p-7">
        <h2 className="text-xl font-bold">
          Projects ({clientProjects.length})
        </h2>

        {clientProjects.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            This client has no projects yet.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-white/[0.06]">
            {clientProjects.map((project) => (
              <li key={project.id} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-lg font-semibold transition-colors hover:text-highlight"
                    >
                      {project.name}
                    </Link>
                    <p className="text-sm text-muted">
                      Due {formatShortDate(project.dueDate)}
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
    </div>
  );
}

export default ClientDetails;
