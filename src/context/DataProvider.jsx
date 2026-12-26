import { useEffect, useState } from "react";
import { DataContext } from "./DataContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { fetchClients } from "../services/api";
import { defaultProfile, seedProjects, seedTasks } from "../data/seed";

function DataProvider({ children }) {
  const [projects, setProjects] = useLocalStorage(
    "nexa-projects",
    seedProjects,
  );
  const [tasks, setTasks] = useLocalStorage("nexa-tasks", seedTasks);
  const [profile, setProfile] = useLocalStorage("nexa-profile", defaultProfile);
  const [clients, setClients] = useLocalStorage("nexa-clients-v2", []);
  const [clientsFetched, setClientsFetched] = useLocalStorage(
    "nexa-clients-fetched",
    false,
  );
  const [clientsError, setClientsError] = useState(null);
  const [fetchAttempt, setFetchAttempt] = useState(0);

  useEffect(() => {
    if (clientsFetched) return;

    let ignore = false;

    async function loadClients() {
      try {
        const apiClients = await fetchClients();
        if (ignore) return;

        setClients(apiClients);
        setClientsFetched(true);
      } catch {
        if (!ignore) {
          setClientsError(
            "Could not load clients. Check your connection and try again.",
          );
        }
      }
    }

    loadClients();

    return () => {
      ignore = true;
    };
  }, [clientsFetched, fetchAttempt, setClients, setClientsFetched]);

  const clientsLoading = !clientsFetched && !clientsError;

  const reloadClients = () => {
    setClientsError(null);
    setFetchAttempt((prev) => prev + 1);
  };

  const resetData = () => {
    setProjects(seedProjects);
    setTasks(seedTasks);
    setClients([]);
    setClientsError(null);
    setClientsFetched(false);
  };

  return (
    <DataContext.Provider
      value={{
        projects,
        setProjects,
        tasks,
        setTasks,
        clients,
        setClients,
        profile,
        setProfile,
        clientsLoading,
        clientsError,
        reloadClients,
        resetData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export default DataProvider;
