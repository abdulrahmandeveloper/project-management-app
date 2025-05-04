"use client"

import Header from '@/(components)/Header';
import { useGetteamsQuery } from '@/state/api'
import { DataGrid, GridColDef, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton } from '@mui/x-data-grid';
import React from 'react'
import { dataGridClassNames } from 'lib/utils';


const customToolbar = () => (
    <GridToolbarContainer  className='toolbar flex gap-2'>
        <GridToolbarFilterButton></GridToolbarFilterButton>
        <GridToolbarExport></GridToolbarExport>
    </GridToolbarContainer>
)

const columns: GridColDef[] = [
    {field: 'id', headerName: 'Team ID', width:200},
    {field: 'teamName', headerName: 'Team Name', width:250},
    {field: 'productownerUsername', headerName: 'Produc owner', width:200},
    {field: 'projectManagerUsername', headerName: 'Project manager', width:200},

]

const page = () => {
    const {data: teams , isLoading , isError, error } =useGetteamsQuery();


    console.log('Teams page error is: ',error)
    if(isLoading) return <div>Loading...</div>;
    if (isError || !teams ) return <div>Error, fetching teams...</div>;


  return (
    <div className='flex w-full flex-col p-8'>
      <Header name='Teams'/>
      <div style={{height: 650 , width: '100%'}}>
        <DataGrid 
        rows={teams || []}
        columns={columns}
        pagination
        slots={{
            toolbar: customToolbar
        }}
        className={dataGridClassNames}
        />

      </div>
    </div>
  )
}

export default page;
