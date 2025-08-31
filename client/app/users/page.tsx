"use client";

import Header from "@/(components)/Header";
import { useGetUsersQuery } from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import React from "react";
import { dataGridClassNames } from "lib/utils";
import { columns, customToolbar } from "./constants";

const page = () => {
  const { data: users, isLoading, isError } = useGetUsersQuery();

  if (isLoading) return <div>Loading...</div>;
  if (isError || !users) return <div>Error, fetching users...</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Users" />
      <div style={{ height: 650, width: "100%" }}>
        <DataGrid
          rows={users || []}
          columns={columns}
          getRowId={(row) => row.userId}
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
