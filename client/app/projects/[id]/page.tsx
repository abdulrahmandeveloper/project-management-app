"use client"

import React, { useState } from 'react';
import ProjectHeader from '../ProjectHeader';
import BoardView from '../BoardView';
import ListView from '../ListView';
import Timeline from '../Timeline';
import TableView from '../TableView';
import ModalNewTask from '@/(components)/ModaNewTask'
type props = {

    params: {id:string}

}
const Page = ({params}:props) => {
    const {id} = params;
    const [activeTab, setActiveTab] = useState("Board");
    const [isModalNewTaskOpen, setIsModalNewTaskOpen ] = useState(false);


  return (
    <div>
      <ModalNewTask 
      isOpen={isModalNewTaskOpen}
      onClose={()=>setIsModalNewTaskOpen(false)}
      id={id}
      /> 
      <ProjectHeader activeTab={activeTab} setActiveTab={setActiveTab}/>
     {activeTab === "Board" && (
        <BoardView id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
      {activeTab === "List" && (
        <ListView id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
      {activeTab === "Timeline" && (
        <Timeline id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
      {activeTab === "Table" && (
        <TableView id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
    </div>
  )
}

export default Page
