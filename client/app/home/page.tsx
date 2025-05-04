'use client'

import Header from '@/(components)/Header'
import { Priority, Project, Status, Task, useGetProjectsQuery, useGetTasksQuery } from '@/state/api'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { dataGridClassNames } from 'lib/utils'
import React from 'react'
import {CartesianGrid,
    Tooltip,
    ResponsiveContainer, BarChart, XAxis, YAxis,
    Legend,
    Bar,
    PieChart,
    Pie,
    Cell} from 'recharts'

const taskColumn : GridColDef[] = [
    {field:"title", headerName:"Title", width:200},
    {field:"status", headerName:"Status", width:200},
    {field:"priority", headerName:"Priority", width:200},
    {field:"dueDate", headerName:"Due Date", width:200}
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const HomePage = () => {
    const {
        data:tasks,
        isLoading:tasksLoading,
        isError: tasksError,
    } = useGetTasksQuery({projectId: parseInt('1')})

    const {data:projects , isLoading:isProjectLoading} 
    = useGetProjectsQuery();

    if (tasksLoading || isProjectLoading ) return <div>Loading...</div>
    if (tasksError || !tasks || !projects) return <div>Error fetching data!</div>

    const priorityCount = tasks.reduce(
        (acc: Record<string,number>,task:Task) => {
            const {priority} = task;
            acc[priority as Priority] = (acc[priority as Priority] || 0) +1;
            return acc
        },
        {},
    );

    const taskDistribution = Object.keys(priorityCount).map((key)=>(
        {
            name:key,
            count: priorityCount
        }
    ));

    const statusCount = projects.reduce(
        (acc: Record<string,number>,project:Project) => {
            const status = project.endDate ? "Completed" : "Active";
            acc[status] = (acc[status] || 0) +1;
            return acc
        },
        {},
    );

    const projectStatus = Object.keys(statusCount).map((key)=>(
        {
            name:key,
            count: statusCount[key]
        }
    ));

    const chartColors = {
        bar: "#8884d8",
        barGrid: "#E0E0E0",
        pieFill: "#82ca9d",
        text: "#000000",
      }

    return (
    <div className='container h-full w-[100%] bg-gray-100 bg-transparent p-8'>
      <Header name='ProjectManagement Dashboard'/>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-white p-4 shadow">
                <h3 className="mb-4 text-lg font-semibold">
                    Task Priority Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={taskDistribution}> 
                        <CartesianGrid 
                        strokeDasharray="3 3"
                        stroke={chartColors.barGrid}
                        >

                        </CartesianGrid>
                        <XAxis dataKey="name" stroke={chartColors.text}></XAxis>
                        <YAxis stroke={chartColors.text}></YAxis>
                        <Tooltip contentStyle={{
                            width: 'min-content',
                            height:'min-content'
                        }}></Tooltip>
                        <Legend />
                        <Bar dataKey="count" fill={chartColors.bar}/>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="rounded-lg bg-white p-4 shadow">
                <h3 className="mb-4 text-lg font-semibold">
                    Project Status Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart> 
                        <Pie dataKey="count" data={projectStatus} fill='#82ca9d' label>
                            {projectStatus.map((entry,index)=> (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}></Cell>
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{
                            width: 'min-content',
                            height:'min-content'
                        }}></Tooltip>
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="rounded-lg bg-white p-4 shadow md:col-span-2">
                <h3 className="mb-4 text-lg font-semibold">
                    Your Tasks
                </h3>
                <div className="" style={{height:450,width:'100%'}}>
                    <DataGrid 
                    rows={tasks}
                    columns={taskColumn}
                    checkboxSelection
                    loading={tasksLoading}
                    getRowClassName={()=> "data-grid-row"}
                    getCellClassName={() => "data-grid-cell"}
                    className={dataGridClassNames}
                    />
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
