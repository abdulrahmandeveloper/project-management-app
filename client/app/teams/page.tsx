"use client";

import Header from "@/(components)/Header";
import { useGetteamsQuery } from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import React from "react";
import { dataGridClassNames } from "lib/utils";
import { columns, customToolbar } from "./constants";

const page = () => {
  const { data: teams, isLoading, isError, error } = useGetteamsQuery();

  console.log("Teams page error is: ", error);
  if (isLoading) return <div>Loading...</div>;
  if (isError || !teams) return <div>Error, fetching teams...</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Teams" />
      <div style={{ height: 650, width: "100%" }}>
        <DataGrid
          rows={teams || []}
          columns={columns}
          pagination
          slots={{
            toolbar: customToolbar,
          }}
          className={dataGridClassNames}
        />
      </div>
    </div>
  );
};

export default page;
