import { useState } from "react";
import useData from "../hooks/useData";
import FormInput from "../components/ui/FormInput";
import StatusBadge from "../components/ui/StatusBadge";
import { getInitials } from "../utils/getInitials";

function Settings() {
  const { profile, setProfile } = useData();
  const [values, setValues] = useState({
    name: profile.name,
    email: profile.email,
  });
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  const hasChanges =
    values.name.trim() !== profile.name ||
    values.email.trim() !== profile.email;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setIsSaved(false);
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
    setIsSaved(true);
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

          <div className="flex items-center justify-end gap-4 pt-2">
            {isSaved && (
              <p role="status" className="text-sm text-emerald-300">
                Profile updated
              </p>
            )}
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
    </div>
  );
}

export default Settings;
