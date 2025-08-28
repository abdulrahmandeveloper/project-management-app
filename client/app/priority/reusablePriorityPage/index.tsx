"use client";

import { Priority, Task, useGetTasksByUserQuery } from "@/state/api";
import React, { useState } from "react";
import ModalNewTask from "@/(components)/ModaNewTask";
import Header from "@/(components)/Header";
import TaskCard from "@/(components)/TaskCard";
import { DataGrid } from "@mui/x-data-grid";
import { dataGridClassNames } from "lib/utils";
import { columns } from "@/(interfaces)/reusable-priority-page.interface";

type props = {
  priority: Priority;
};

const index = ({ priority }: props) => {
  const [view, setView] = useState("list");
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);

  const userId = 1;
  const {
    data: tasks,
    isLoading,
    isError: isTasksError,
  } = useGetTasksByUserQuery(userId, {
    skip: userId === null,
  });

  const filteredTasks = tasks?.filter(
    (task: Task) => task.priority === priority,
  );

  if (isLoading) return <div>Loading...</div>;
  if (isTasksError || !tasks) return <div>Error, fetching tasks!</div>;

  if (tasks.length === 0) return <div>No tasks To show?</div>;

  console.log("lists:", filteredTasks);
  return (
    <div className="m-5 p-4">
      <ModalNewTask
        isOpen={isModalNewTaskOpen}
        onClose={() => setIsModalNewTaskOpen(false)}
      />
      <Header
        name={`${priority} Priorities`}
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
      ) : filteredTasks?.length === 0 ? (
        <div>
          No tasks to show for this priority! Manage new tasks to see them here.
        </div>
      ) : view === "list" ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredTasks?.map((task: Task) => {
            console.log("tasks: ", task);
            return <TaskCard key={task.id} task={task} />;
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
  );
};

export default index;
