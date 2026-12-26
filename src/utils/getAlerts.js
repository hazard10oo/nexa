import { getToday } from "./getToday";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function daysUntil(date, today) {
  const difference =
    new Date(`${date}T00:00:00`) - new Date(`${today}T00:00:00`);

  return Math.round(difference / DAY_IN_MS);
}

function plural(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

function describe(days, label) {
  if (days < 0) return `${label} overdue by ${plural(-days, "day")}`;
  if (days === 0) return `${label} due today`;
  return `${label} due in ${plural(days, "day")}`;
}

export function getAlerts(projects, tasks) {
  const today = getToday();
  const alerts = [];

  tasks.forEach((task) => {
    if (task.status === "Completed") return;

    const days = daysUntil(task.dueDate, today);

    if (days <= 3) {
      alerts.push({
        id: `task-${task.id}`,
        title: task.title,
        message: describe(days, "Task"),
        level: days < 0 ? "overdue" : "soon",
        days,
        to: `/tasks?project=${task.projectId}`,
      });
    }
  });

  projects.forEach((project) => {
    if (project.status === "Completed" || project.status === "On Hold") return;

    const days = daysUntil(project.dueDate, today);

    if (days <= 7) {
      alerts.push({
        id: `project-${project.id}`,
        title: project.name,
        message: describe(days, "Project"),
        level: days < 0 ? "overdue" : "soon",
        days,
        to: `/projects/${project.id}`,
      });
    }
  });

  return alerts.sort((a, b) => a.days - b.days);
}
