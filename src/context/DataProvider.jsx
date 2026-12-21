import { DataContext } from "./DataContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { seedClients, seedProjects, seedTasks } from "../data/seed";

function DataProvider({ children }) {
  const [projects, setProjects] = useLocalStorage(
    "nexa-projects",
    seedProjects,
  );
  const [tasks, setTasks] = useLocalStorage("nexa-tasks", seedTasks);
  const [clients, setClients] = useLocalStorage("nexa-clients", seedClients);

  return (
    <DataContext.Provider
      value={{ projects, setProjects, tasks, setTasks, clients, setClients }}
    >
      {children}
    </DataContext.Provider>
  );
}

export default DataProvider;
