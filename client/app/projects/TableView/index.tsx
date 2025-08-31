import AddNewTask from "@/(components)/AddNewTask";
import Header from "@/(components)/Header";
import { useAppSelector } from "@/redux";
import { useGetTasksQuery } from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import { dataGridClassNames } from "lib/utils";
import React from "react";
import { columns } from "./constants";

type props = {
  id: string;
  setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

const TableView = ({ id, setIsModalNewTaskOpen }: props) => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  const {
    data: tasks,
    error,
    isLoading,
  } = useGetTasksQuery({ projectId: Number(id) });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>An error occured while bringing the tasks!</div>;
  console.log("Table loading: ", tasks);

  console.log("data grid: ", dataGridClassNames);
  console.log("Tasks data for DataGrid:", tasks); // <--- Add this line

  return (
    <div className="h-[540px] w-full px-4 pb-8 xl:px-6">
      <div className="pt-5">
        <Header
          name="Table"
          buttonComponent={
            <AddNewTask
              setIsModalNewTaskOpen={setIsModalNewTaskOpen}
              text="Add Task"
            ></AddNewTask>
          }
          isSmallText
        />
      </div>
      <DataGrid
        rows={tasks || []}
        columns={columns}
        className={dataGridClassNames}
      />
    </div>
  );
};

export default TableView;
