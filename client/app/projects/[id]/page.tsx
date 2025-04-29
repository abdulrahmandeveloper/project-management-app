"use client"

import React, { useState } from 'react';
import ProjectHeader from '../ProjectHeader';
import BoardView from '../BoardView';
import ListView from '../ListView';


type props = {

    params: {id:string}

}
const page = ({params}:props) => {
    const {id} = params;
    const [activeTab, setActiveTab] = useState("Board");
    const [isModalNewTaskOpen, setIsModalNewTaskOpen ] = useState(false);


  return (
    <div>
      {/* modal new task */}
      <ProjectHeader activeTab={activeTab} setActiveTab={setActiveTab}/>
     {activeTab === "Board" && (
        <BoardView id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
      {activeTab === "List" && (
        <ListView id={id} setIsModalNewTaskOpen={setIsModalNewTaskOpen} />
      )}
      
    </div>
  )
}

export default page
