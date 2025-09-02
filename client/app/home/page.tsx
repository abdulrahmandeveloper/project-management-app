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
  const [selectedproject, setSelectedProject] = home.useState("");
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = home.useState(false);

  if (tasksLoading || isProjectsLoading) return <div>Loading..</div>;
  if (tasksError || !tasks || !projects) return <div>Error fetching data</div>;

  return (
    <div className="container h-full w-full bg-transparent p-8">
      <home.Header name="Project Management Dashboard" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-lg bg-white p-4 shadow">
          <h3 className="mb-4 text-lg font-semibold">
            Task Priority Distribution
          </h3>
          <home.ResponsiveContainer width="100%" height={350}>
            <home.BarChart data={home.taskDistribution(tasks)}>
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
              <home.FormControl fullWidth>
                <home.InputLabel id="select-label">
                  Select Project
                </home.InputLabel>
                <home.Select
                  labelId="select-label"
                  id="select"
                  value={selectedproject}
                  label="Age"
                  onChange={(event) =>
                    home.handleChange(event, setSelectedProject)
                  }
                >
                  <home.MenuItem value={10} className="text-black">
                    Ten
                  </home.MenuItem>
                </home.Select>
              </home.FormControl>
            </div>
          </div>

          <home.ResponsiveContainer width="100%" height={300}>
            <home.PieChart>
              <home.Pie
                dataKey="count"
                data={home.projectStatus(projects)}
                fill="#82ca9d"
                label
              >
                {home.projectStatus(projects).map((entry, index) => (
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
            <home.LineChart data={home.demo_tasks} width={400} height={400}>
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
        <div className="flex rounded-lg bg-white p-4 shadow md:col-span-2">
          <div style={{ height: 400, width: "100%" }}>
            {" "}
            <div className="flex justify-between p-4">
              {" "}
              <h3 className="mb-4 text-lg font-semibold">Your Tasks</h3>
              <home.AddNewTask
                setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                text="Add Task"
              ></home.AddNewTask>
            </div>
            <home.DataGrid
              rows={tasks}
              columns={home.column}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              sx={{ border: 0, height: 350 }}
            />
          </div>
          <div className="ml-10 rounded-lg bg-white shadow">
            <h3 className="p-4 text-lg font-semibold">ToDo's</h3>
            <home.TableContainer component={home.Paper}>
              <home.Table sx={{ minWidth: 400 }}>
                <home.TableHead>
                  <home.TableRow>
                    <home.TableCell width={120}>Project</home.TableCell>
                    <home.TableCell width={200}>Tasks</home.TableCell>
                    <home.TableCell>Due Date</home.TableCell>
                  </home.TableRow>
                </home.TableHead>
                <home.TableBody>
                  {home.todoTasks.map((row) => (
                    <home.TableRow
                      key={row.projects}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <home.TableCell component="th" scope="row">
                        {row.projects}
                      </home.TableCell>
                      <home.TableCell component="th" scope="row">
                        {row.tasks}
                      </home.TableCell>
                      <home.TableCell component="th" scope="row">
                        {row.dudate}
                      </home.TableCell>
                    </home.TableRow>
                  ))}
                </home.TableBody>
              </home.Table>
            </home.TableContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
