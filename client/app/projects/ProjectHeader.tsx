import Header from '@/(components)/Header';
import { Clock, FilterIcon, Grid3x3, Grid3X3, List, PlusSquare, Share2, Table } from 'lucide-react';
import React, { useState } from 'react'
import ModalNewProject from './ModalNewProject';


type props = {
activeTab:string;
setActiveTab: (tabName:string) => void;
}

const ProjectHeader = ({activeTab,setActiveTab}:props) => {
  const [isModalNewProjectopen,setIsModalNewProjectopen] = useState(false)


  return (
    <div className='px-4 xl:px-6'>
     <ModalNewProject 
      isOpen={isModalNewProjectopen}
      onClose={()=>setIsModalNewProjectopen(false)}
      />  
      <div className="pb-6 pt-6 lg:pb-4 lg:pt-8">
        <Header name='Product Design development' 
        buttonComponent={
          <button 
          className='flex items-center rounded-md bg-blue-800 px-3 py-2 text-white hover:bg-blue-500'
          onClick={()=>setIsModalNewProjectopen(true)}
          >
            <PlusSquare className='mr-2 h-5 w-5'></PlusSquare>
            New Board
          </button>
        }
        />
      </div>

      {/* tabs */}
      <div className="flex flex-wrap-reverse gap-2 border-y border-gray-200 pb-[8px] pt-2 md:items-center">
        <div className="flex flex-1 items-center gap-2 md:gap-4">
          <TabButton 
            name={'Board'}
            icon={<Grid3X3 className='h-5 w-5' />}
            activeTab={activeTab}
            setActiveTab={setActiveTab}            
            />
              <TabButton 
            name={'List'}
            icon={<List className='h-5 w-5' />}
            activeTab={activeTab}
            setActiveTab={setActiveTab}            
            />
              <TabButton 
            name={'Timeline'}
            icon={<Clock className='h-5 w-5' />}
            activeTab={activeTab}
            setActiveTab={setActiveTab}            
            />
              <TabButton 
            name={'Table'}
            icon={<Table className='h-5 w-5' />}
            activeTab={activeTab}
            setActiveTab={setActiveTab}            
            />
        </div>
        <div className="flex items-center gap-2">
          <button className="text-gray-500 hover:text-gray-600 ">
            <FilterIcon className='h-5 w-5'></FilterIcon>
          </button>
          <button className="text-gray-500 hover:text-gray-600 ">
            <Share2 className='h-5 w-5'></Share2>
          </button>
          <div className="relative">
            <input type="text" placeholder='Search task...'
             className="rounded-md border py-1 pl-10 pr-4 focus:outline-none " />
              <Grid3x3 className='absolute left-3 top-2 h-4 w-4 text-gray-400'></Grid3x3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectHeader

type TabButtonprops = {
  name:string;
  icon: React.ReactNode;
  activeTab: (tabName:string) => void;
  setActiveTab:string;
}

const TabButton = ({name,icon,activeTab,setActiveTab}
  :TabButtonprops) =>{
    const isActive = activeTab === name;

    return (
      <button className={`relative  flex items-center gap-2 px-1 py-2
         text-gray-500 after:absolute after:-bottom-[9px] after:left-0 after:h-[1px] after:w-full hover:text-blue-600 sm:px-2 lg:px-4 ${
          isActive ? 'text-blue-600 after:bg-blue-600 ' : ''
         }`}
         onClick={()=>setActiveTab(name)}
         >
            {icon}
            {name}
         </button>
    )
}