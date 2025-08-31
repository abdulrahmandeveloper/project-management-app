import { SelectChangeEvent } from "@mui/material";
import * as home from "./import";

export const priorityCount = (tasks: home.Task[]) =>
  tasks.reduce(
    (acc: Record<string, number>, task: home.Task) => {
      const { priority }: home.Priority = task;
      acc[priority] = (acc[priority] || 0) + 0;
      return acc;
    },
    Object.entries(home.Priority).map((p) => [p]),
  );

export const taskDistribution = Object.keys(priorityCount).map((key) => ({
  name: key,
  count: priorityCount[key],
}));

export const statusCount = (projects) =>
  projects.reduce((acc: Record<string, number>, project: home.Project) => {
    const status = project.endDate ? "Completed" : "Active";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

export const projectStatus = Object.keys(statusCount).map((key) => ({
  name: key,
  count: statusCount[key],
}));

export const handleChange = (
  event: SelectChangeEvent,
  setSelectedProject: string,
) => {
  setSelectedProject(event.target.value as string);
};
