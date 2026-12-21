import { useState } from "react";
import FormInput from "./ui/FormInput";
import { projectStatuses } from "../data/constants";

const emptyForm = {
  name: "",
  description: "",
  clientId: "",
  startDate: "",
  dueDate: "",
  status: "Planning",
  progress: 0,
};

function ProjectForm({
  clients,
  initialValues = emptyForm,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const clientOptions = [
    { value: "", label: "Select a client" },
    ...clients.map((client) => ({ value: client.id, label: client.name })),
  ];

  const statusOptions = projectStatuses.map((status) => ({
    value: status,
    label: status,
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Project name is required";
    }
    if (!values.clientId) {
      newErrors.clientId = "Please select a client";
    }
    if (!values.startDate) {
      newErrors.startDate = "Start date is required";
    }
    if (!values.dueDate) {
      newErrors.dueDate = "Due date is required";
    } else if (values.startDate && values.dueDate < values.startDate) {
      newErrors.dueDate = "Due date must be after the start date";
    }

    const progress = Number(values.progress);
    if (values.progress === "" || progress < 0 || progress > 100) {
      newErrors.progress = "Progress must be a number between 0 and 100";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit({
      ...values,
      name: values.name.trim(),
      description: values.description.trim(),
      clientId: Number(values.clientId),
      progress: Number(values.progress),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormInput
        label="Project name"
        id="project-name"
        name="name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="e.g. Website Redesign"
      />

      <FormInput
        label="Description"
        id="project-description"
        type="textarea"
        name="description"
        value={values.description}
        onChange={handleChange}
        placeholder="What is this project about?"
      />

      <FormInput
        label="Client"
        id="project-client"
        type="select"
        name="clientId"
        value={values.clientId}
        onChange={handleChange}
        options={clientOptions}
        error={errors.clientId}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Start date"
          id="project-start"
          type="date"
          name="startDate"
          value={values.startDate}
          onChange={handleChange}
          error={errors.startDate}
        />
        <FormInput
          label="Due date"
          id="project-due"
          type="date"
          name="dueDate"
          value={values.dueDate}
          onChange={handleChange}
          error={errors.dueDate}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Status"
          id="project-status"
          type="select"
          name="status"
          value={values.status}
          onChange={handleChange}
          options={statusOptions}
        />
        <FormInput
          label="Progress (%)"
          id="project-progress"
          type="number"
          name="progress"
          min="0"
          max="100"
          value={values.progress}
          onChange={handleChange}
          error={errors.progress}
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-text"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
