'use client'

import { useAppSelector } from '@/redux';
import { useGetProjectsQuery } from '@/state/api';
import React, { useMemo, useState } from 'react'
import {DisplayOption, Gantt, ViewMode} from 'gantt-task-react'
import  'gantt-task-react/dist/index.css'
import Header from '@/(components)/Header';



type TaskType = "task" | 'milestone' | 'project';

const Timeline = () => {

    const isDarkMode = useAppSelector((state)=> state.global.isDarkMode);

     const {data: projects , error  ,isLoading} = 
        useGetProjectsQuery();
    
    

    const [displayOptions, setDisplayOptions] = useState<DisplayOption>({
        viewMode:ViewMode.Month,
        locale: 'en-US'
    });

    const ganttTasks = useMemo(()=>{
        return (
            projects?.map((project)=>({
                start: new Date(project.startDate as string),
                end:new Date(project.endDate as string),
                name: project.name,
                id: `Project-${project.id}`,
                type: "project" as TaskType,
                progress: 50,
                isDisabled:false
            }))
        )
    },[projects])


    const handleViewmodeChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setDisplayOptions((prev) =>({
            ...prev,
            viewMode: event.target.value as viewMode,
        }));
    };

    if(isLoading) return <div>Loading...</div>
    if (error) return <div>An error occured while loading the projects!</div>
    
  return (
    <div className='mx-full p-8'>
      <header className="mb-4 flex items-center justify-between">
        <Header name='Projects Timeline'/>
        <div className="relative inline-block w-64">
            <select name="" id="" 
            className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none"
            value={displayOptions.viewMode}
            onChange={handleViewmodeChange}
            >
                <option value={ViewMode.Day}>Day</option>
                <option value={ViewMode.Week}>Week</option>
                <option value={ViewMode.Month}>Month</option>

            </select>
        </div>
      </header>

      <div className="overflow-hidden rounded-md bg-white shadow"> 
        <div className="timeline">
            <Gantt
            tasks={ganttTasks}
            {...displayOptions}
            columnWidth={displayOptions.viewMode === ViewMode.Month ? 150 : 100}
            listCellWidth='100px'
            projectBackgroundColor={isDarkMode ? '#101214' : '#1f2937'}
            projectProgressSelectedColor={isDarkMode ? '##000': '#9ba1a6'}
            projectProgressColor={isDarkMode ? '#1f2937' : '#aeb8c2'}
           />
        </div>
      </div>
    </div>
  )
}

export default Timeline
