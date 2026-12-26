import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import useData from "../hooks/useData";
import useToast from "../hooks/useToast";
import FormInput from "../components/ui/FormInput";
import StatusBadge from "../components/ui/StatusBadge";
import ConfirmationDialog from "../components/ui/ConfirmationDialog";
import { getInitials } from "../utils/getInitials";

function Settings() {
  const { profile, setProfile, projects, tasks, clients, resetData } =
    useData();
  const { showToast } = useToast();
  const [values, setValues] = useState({
    name: profile.name,
    email: profile.email,
  });
  const [errors, setErrors] = useState({});
  const [isResetOpen, setIsResetOpen] = useState(false);

  const hasChanges =
    values.name.trim() !== profile.name ||
    values.email.trim() !== profile.email;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setProfile((prev) => ({
      ...prev,
      name: values.name.trim(),
      email: values.email.trim(),
    }));
    showToast("Profile updated");
  };

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      profile,
      projects,
      tasks,
      clients,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexa-data.json";
    link.click();
    URL.revokeObjectURL(url);

    showToast("Data exported");
  };

  const handleReset = () => {
    resetData();
    setIsResetOpen(false);
    showToast("Demo data restored");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <section className="card p-7">
        <h2 className="text-xl font-bold">Profile</h2>
        <p className="mt-1 text-sm text-muted">
          This information appears in the sidebar and the header.
        </p>

        <div className="mt-6 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-lg font-semibold text-white">
            {getInitials(profile.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold">{profile.name}</p>
            <div className="mt-1">
              <StatusBadge label={profile.role} />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <FormInput
            label="Full name"
            id="profile-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
          />

          <FormInput
            label="Email"
            id="profile-email"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
          />

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={!hasChanges}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary"
            >
              Save changes
            </button>
          </div>
        </form>
      </section>

      <section className="card p-7">
        <h2 className="text-xl font-bold">Data</h2>
        <p className="mt-1 text-sm text-muted">
          Clients are loaded once from the DummyJSON API. Everything you add or
          edit is saved only in this browser, not on a server.
        </p>

        <ul className="mt-6 divide-y divide-white/[0.06]">
          <li className="flex flex-wrap items-center justify-between gap-4 pb-5">
            <div>
              <p className="font-semibold">Export data</p>
              <p className="text-sm text-muted">
                Download projects, tasks, clients and profile as a JSON file.
              </p>
            </div>
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-1.5 text-sm font-medium transition-colors hover:bg-white/5"
            >
              <Download size={15} />
              Export
            </button>
          </li>

          <li className="flex flex-wrap items-center justify-between gap-4 pt-5">
            <div>
              <p className="font-semibold">Reset demo data</p>
              <p className="text-sm text-muted">
                Restore the demo projects and tasks and reload clients from the
                API. Your profile is kept.
              </p>
            </div>
            <button
              onClick={() => setIsResetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 px-4 py-1.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </li>
        </ul>
      </section>

      {isResetOpen && (
        <ConfirmationDialog
          title="Reset demo data"
          message="This replaces all your projects, tasks and clients with the original demo data. This cannot be undone."
          confirmLabel="Reset"
          onConfirm={handleReset}
          onCancel={() => setIsResetOpen(false)}
        />
      )}
    </div>
  );
}

export default Settings;
