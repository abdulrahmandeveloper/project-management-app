"use client";

import * as home from "@/home/import";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useState } from "react";
import {
  handleChange,
  priorityCount,
  projectStatus,
  statusCount,
  taskDistribution,
} from "./constants";
import AddNewTask from "@/(components)/AddNewTask";

const HomePage = () => {
  const {
    data: tasks,
    isLoading: tasksLoading,
    isError: tasksError,
  } = home.useGetTasksQuery({ projectId: parseInt("1") });
  const { data: projects, isLoading: isProjectsLoading } =
    home.useGetProjectsQuery();
  const [selectedproject, setSelectedProject] = useState("");
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);

  if (tasksLoading || isProjectsLoading) return <div>Loading..</div>;
  if (tasksError || !tasks || !projects) return <div>Error fetching data</div>;

  priorityCount(tasks);
  statusCount(projects);

  const demo_tasks = [
    { month: "Jan", tasks: 3 },
    { month: "Feb", tasks: 5 },
    { month: "Mar", tasks: 4 },
    { month: "Apr", tasks: 7 },
    { month: "May", tasks: 6 },
    { month: "Jun", tasks: 5 },
    { month: "Jul", tasks: 4 },
    { month: "Aug", tasks: 1 },
  ];
  return (
    <div className="container h-full w-[100%] bg-transparent p-8">
      <home.Header name="Project Management Dashboard" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-lg bg-white p-4 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Task Priority Distribution
          </h3>
          <home.ResponsiveContainer width="100%" height={350}>
            <home.BarChart data={taskDistribution}>
              <home.CartesianGrid
                strokeDasharray="3 3"
                stroke={home.chartColors.barGrid}
              />
              <home.XAxis dataKey="name" stroke={home.chartColors.text} />
              <home.YAxis stroke={home.chartColors.text} />
              <home.Tooltip
                contentStyle={{
                  width: "min-content",
                  height: "min-content",
                }}
              />
              <home.Legend />
              <home.Bar dataKey="count" fill={home.chartColors.bar} />
            </home.BarChart>
          </home.ResponsiveContainer>
        </div>
        <div className="rounded-lg bg-white p-4 shadow">
          <div className="mb-4 flex grid-cols-2 items-center justify-between">
            <h3 className="grid-cols-1 text-lg font-semibold">
              Project Status
            </h3>{" "}
            <div className="w-[40%] grid-cols-1">
              <FormControl fullWidth>
                <InputLabel id="select-label">Select Project</InputLabel>
                <Select
                  labelId="select-label"
                  id="select"
                  value={selectedproject}
                  label="Age"
                  onChange={() => handleChange(event, setSelectedProject)}
                >
                  <MenuItem value={10} className="text-black">
                    Ten
                  </MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>

          <home.ResponsiveContainer width="100%" height={300}>
            <home.PieChart>
              <home.Pie
                dataKey="count"
                data={projectStatus}
                fill="#82ca9d"
                label
              >
                {projectStatus.map((entry, index) => (
                  <home.Cell
                    key={`cell-${index}`}
                    fill={home.COLORS[index % home.COLORS.length]}
                  />
                ))}
              </home.Pie>
              <home.Tooltip />
              <home.Legend />
            </home.PieChart>
          </home.ResponsiveContainer>
        </div>
        <div className="rounded-lg bg-white p-4 shadow">
          <h3 className="my-4 text-lg font-semibold">
            Tasks done Distribution
          </h3>
          <div className="mb-4">
            {" "}
            <home.LineChart data={demo_tasks} width={400} height={400}>
              <home.CartesianGrid strokeDasharray={"3 3"}></home.CartesianGrid>
              <home.XAxis dataKey={"month"}></home.XAxis>
              <home.YAxis></home.YAxis>
              <home.Tooltip></home.Tooltip>
              <home.Legend></home.Legend>
              <home.Line
                type={"basis"}
                dataKey={"tasks"}
                stroke="#8884d8"
                strokeWidth={"3"}
              ></home.Line>
            </home.LineChart>
          </div>
        </div>
        <div className="flex rounded-lg bg-white p-4 pb-12 shadow md:col-span-2">
          <div style={{ height: 400, width: "100%" }}>
            {" "}
            <div className="flex justify-between p-4">
              {" "}
              <h3 className="mb-4 text-lg font-semibold">Your Tasks</h3>
              <AddNewTask
                setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                text="Add Task"
              ></AddNewTask>
            </div>
            <home.DataGrid
              rows={tasks}
              columns={home.column}
              checkboxSelection
              loading={tasksLoading}
              getRowClassName={() => "data-grid-row"}
              getCellClassName={() => "data-grid-cell"}
              className={home.dataGridClassNames}
            />
          </div>
          <div className="ml-10 flex rounded-lg bg-white p-4 pb-12 shadow">
            <h3 className="mb-4 text-lg font-semibold">ToDo's</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
