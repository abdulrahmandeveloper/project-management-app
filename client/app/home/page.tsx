"use client";

import * as home from "@/home/import";

const HomePage = () => {
  const {
    data: tasks,
    isLoading: tasksLoading,
    isError: tasksError,
  } = home.useGetTasksQuery({ projectId: parseInt("1") });
  const { data: projects, isLoading: isProjectsLoading } =
    home.useGetProjectsQuery();

  if (tasksLoading || isProjectsLoading) return <div>Loading..</div>;
  if (tasksError || !tasks || !projects) return <div>Error fetching data</div>;

  const priorityCount = tasks.reduce(
    (acc: Record<string, number>, task: home.Task) => {
      const { priority } = task;
      acc[priority as home.Priority] =
        (acc[priority as home.Priority] || 0) + 1;
      return acc;
    },
    {},
  );

  const taskDistribution = Object.keys(priorityCount).map((key) => ({
    name: key,
    count: priorityCount[key],
  }));

  const statusCount = projects.reduce(
    (acc: Record<string, number>, project: home.Project) => {
      const status = project.endDate ? "Completed" : "Active";
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    },
    {},
  );

  const projectStatus = Object.keys(statusCount).map((key) => ({
    name: key,
    count: statusCount[key],
  }));

  return (
    <div className="container h-full w-[100%] bg-gray-100 bg-transparent p-8">
      <home.Header name="Project Management Dashboard" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Task Priority Distribution
          </h3>
          <home.ResponsiveContainer width="100%" height={300}>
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
          <h3 className="mb-4 text-lg font-semibold">Project Status</h3>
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
        <div className="rounded-lg bg-white p-4 shadow md:col-span-2">
          <h3 className="mb-4 text-lg font-semibold">Your Tasks</h3>
          <div style={{ height: 400, width: "100%" }}>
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
        </div>
      </div>
    </div>
  );
};

export default HomePage;
