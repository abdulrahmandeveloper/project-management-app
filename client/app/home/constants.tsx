import { SelectChangeEvent } from "@mui/material";
import * as home from "./import";

export const priorityCount = (tasks: home.Task[]) => {
  console.log("priorityCount: ", tasks);
  return tasks.reduce((acc: Record<string, number>, task: home.Task) => {
    const { priority } = task;
    acc[priority] = (acc[priority] || 0) + 1;
    return acc;
  }, {});
};

export const taskDistribution = (tasks: home.Task[]) => {
  console.log("taskDistribution: ", tasks);
  return Object.keys(priorityCount(tasks)).map((key) => ({
    name: key,
    count: priorityCount(tasks)[key],
  }));
};

export const statusCount = (projects) =>
  projects.reduce((acc: Record<string, number>, project: home.Project) => {
    const status = project.endDate ? "Completed" : "Active";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

export const projectStatus = (projects) =>
  Object.keys(statusCount(projects)).map((key) => ({
    name: key,
    count: statusCount(projects)[key],
  }));

export const handleChange = (
  event: SelectChangeEvent,
  setSelectedProject: string,
) => {
  setSelectedProject(event.target.value as string);
};

export const demo_tasks = [
  { month: "Jan", tasks: 3 },
  { month: "Feb", tasks: 5 },
  { month: "Mar", tasks: 4 },
  { month: "Apr", tasks: 7 },
  { month: "May", tasks: 6 },
  { month: "Jun", tasks: 5 },
  { month: "Jul", tasks: 4 },
  { month: "Aug", tasks: 1 },
];

export const todoTasks = [
  { projects: "Apollo", tasks: ["hello,", " world"], dudate: 7 },
  { projects: "Beacon", tasks: ["hello,", " istar"], dudate: 4 },
  { projects: "Echo", tasks: ["hello,", " project"], dudate: 8 },
  { projects: "India", tasks: ["hello,", " management"], dudate: 2 },
];
