"use client"

import Header from '@/(components)/Header';
import { useGetUsersQuery } from '@/state/api'
import { DataGrid, GridColDef, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton } from '@mui/x-data-grid';
import React from 'react'
import Image from 'next/image'
import { dataGridClassNames } from 'lib/utils';


const customToolbar = () => (
    <GridToolbarContainer  className='toolbar flex gap-2'>
        <GridToolbarFilterButton></GridToolbarFilterButton>
        <GridToolbarExport></GridToolbarExport>
    </GridToolbarContainer>
)

const columns: GridColDef[] = [
    {field: 'userId', headerName: 'ID', width:100},
    {field: 'username', headerName: 'Username', width:150},
    {field: 'profilePictureUrl', headerName: 'Profie picture', width:100,
        renderCell: (params) => (
            <div className="flex h-full w-full items-center justify-center">
                <div className="h-9 w-9">
                    <Image
                    src={`/${params.value}`}
                    alt={params.row.username}
                    width={100}
                    height={50}
                    className='h-full rounded-full object-cover'
                    />
                </div>
            </div>
        )
    },

]

const page = () => {
    const {data: users , isLoading , isError } =useGetUsersQuery();


    if(isLoading) return <div>Loading...</div>;
    if (isError || !users ) return <div>Error, fetching users...</div>;


  return (
    <div className='flex w-full flex-col p-8'>
      <Header name='Users'/>
      <div style={{height: 650 , width: '100%'}}>
        <DataGrid 
        rows={users || []}
        columns={columns}
        getRowId={(row)=> row.userId}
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

export default page
