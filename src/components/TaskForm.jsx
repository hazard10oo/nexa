import { useState } from "react";
import FormInput from "./ui/FormInput";
import { taskPriorities, taskStatuses } from "../data/constants";

const emptyForm = {
  title: "",
  projectId: "",
  priority: "Medium",
  status: "To Do",
  dueDate: "",
};

function TaskForm({
  projects,
  initialValues = emptyForm,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const projectOptions = [
    { value: "", label: "Select a project" },
    ...projects.map((project) => ({ value: project.id, label: project.name })),
  ];

  const priorityOptions = taskPriorities.map((priority) => ({
    value: priority,
    label: priority,
  }));

  const statusOptions = taskStatuses.map((status) => ({
    value: status,
    label: status,
  }));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!values.title.trim()) {
      newErrors.title = "Task title is required";
    }
    if (!values.projectId) {
      newErrors.projectId = "Please select a project";
    }
    if (!values.dueDate) {
      newErrors.dueDate = "Due date is required";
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
      title: values.title.trim(),
      projectId: Number(values.projectId),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormInput
        label="Task title"
        id="task-title"
        name="title"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
        placeholder="e.g. Design the login page"
      />

      <FormInput
        label="Project"
        id="task-project"
        type="select"
        name="projectId"
        value={values.projectId}
        onChange={handleChange}
        options={projectOptions}
        error={errors.projectId}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Priority"
          id="task-priority"
          type="select"
          name="priority"
          value={values.priority}
          onChange={handleChange}
          options={priorityOptions}
        />
        <FormInput
          label="Status"
          id="task-status"
          type="select"
          name="status"
          value={values.status}
          onChange={handleChange}
          options={statusOptions}
        />
      </div>

      <FormInput
        label="Due date"
        id="task-due"
        type="date"
        name="dueDate"
        value={values.dueDate}
        onChange={handleChange}
        error={errors.dueDate}
      />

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

export default TaskForm;
