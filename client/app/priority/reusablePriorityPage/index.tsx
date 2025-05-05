'use client'

import { Priority, Task, useGetTasksByUserQuery } from '@/state/api'
import React, { useState } from 'react'
import ModalNewTask from '@/(components)/ModaNewTask'
import Header from '@/(components)/Header'
import TaskCard from '@/(components)/TaskCard'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { dataGridClassNames } from 'lib/utils'


type props = {
    priority: Priority
}


const columns: GridColDef[] = [
  {
    field: "title",
    headerName: "Title",
    width: 100,
  },
  {
    field: "description",
    headerName: "Description",
    width: 200,
  },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    renderCell: (params) => (
      <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
        {params.value}
      </span>
    ),
  },
  {
    field: "priority",
    headerName: "Priority",
    width: 75,
  },
  {
    field: "tags",
    headerName: "Tags",
    width: 130,
  },
  {
    field: "startDate",
    headerName: "Start Date",
    width: 130,
  },
  {
    field: "dueDate",
    headerName: "Due Date",
    width: 130,
  },
  {
    field: "author",
    headerName: "Author",
    width: 150,
    renderCell: (params) => params.value.username || "Unknown",
  },
  {
    field: "assignee",
    headerName: "Assignee",
    width: 150,
    renderCell: (params) => params.value.username || "Unassigned",
  },
];

const hello = {
    id:1,
    title:'string'
}


const index = ({priority}:props) => {

    const [view,setView] = useState('list')
    const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false)

    const userId = 1;
    const {data: tasks,isLoading,isError:isTasksError} = useGetTasksByUserQuery(userId,{
        skip: userId === null
    });


    const filteredTasks = tasks?.filter((task:Task) => task.priority === priority);

    if (isLoading) return <div>Loading...</div>
    if (isTasksError || !tasks ) return <div>Error, fetching tasks!</div>

    if ( tasks.length === 0) return <div>No tasks To show?</div>
    

    console.log('lists:', filteredTasks)
  return (
    <div className='m-5 p-4'>
      <ModalNewTask isOpen={isModalNewTaskOpen}
       onClose={()=>setIsModalNewTaskOpen(false)}/>
       <Header 
       name='Priorities'
       buttonComponent={
        <button
            className="mr-3 rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
            onClick={() => setIsModalNewTaskOpen(true)}
          >
            Add Task
          </button>
       }
       />
       <div className="mb-4 flex justify-start">
       <button
          className={`px-4 py-2 ${
            view === "list" ? "bg-gray-300" : "bg-white"
          } rounded-l`}
          onClick={() => setView("list")}
        >
          List
        </button>
        <button
          className={`px-4 py-2 ${
            view === "table" ? "bg-gray-300" : "bg-white"
          } rounded-l`}
          onClick={() => setView("table")}
        >
          Table
        </button>
       </div>
       {isLoading ? (
        <div>Loading tasks...</div>
      ): filteredTasks?.length === 0 ? (
        <div>No tasks to show for this priority! Manage new tasks to see them here.</div>
        ) : view === "list" ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredTasks?.map((task: Task) => {
            console.log('tasks: ',task)     
            return  <TaskCard key={task.id} task={task} />
          })}
        </div>
      ) : (
        view === "table" &&
        filteredTasks && (
          <div className="z-0 w-full">
            <DataGrid
              rows={filteredTasks}
              columns={columns}
              checkboxSelection
              getRowId={(row) => row.id}
              className={dataGridClassNames}
            />
          </div>
        )
      )}
    </div>
  )
}

export default index
