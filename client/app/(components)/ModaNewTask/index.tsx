import Modal from '@/(components)/Modal';
import {  Priority, Status, useCreateTaskMutation } from '@/state/api';
import React, { useState } from 'react'
import { formatISO } from 'date-fns';


type props ={
isOpen:boolean;
onClose: ()=> void;
id?:string | null
}

const index = ({isOpen,onClose,id = null}:props) => {
    const [createTask , {isLoading}] = useCreateTaskMutation();
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const [status,setStatus] = useState<Status>(Status.ToDo)
    const [priority,setPriority] = useState<Priority>(Priority.Backlog)
    const [tags,setTags] = useState("")
    const [startDate,setStartDate] = useState("")
    const [dueDate,setDueDate] = useState("")
    const [authorUserId,setAuthorUserId] = useState("")
    const [assignedUserId,setAssignedUserId] = useState("")
    const [projectId, setProjectId] = useState('')

    const handleSubmit = async () =>{
        if (!title || !authorUserId || !(id !== null || projectId)) return;

        const formattedStartDate = formatISO(new Date(startDate),{
          representation: 'complete'
        })
        const formattedDueDate = formatISO(new Date(dueDate),{
          representation: 'complete'
        })


        await createProject({
            title,
            description,
            status,
            priority,
            tags,
            startDate:formattedStartDate,
            dueDate:formattedDueDate,
            authorUserId: parseInt(authorUserId),
            assignedUserId :parseInt(assignedUserId),
            projectId : id !== null ? Number(id) : Number(projectId)
        })
    };

    const isFormValid = () => {
        return title && authorUserId && !(id !== null || projectId);
    }

    const inputStyle = "w-full rounded border border-gray-300 p-2 shadow-sm"

    const selectStyle ='mb-4 block w-full rounded border border-gray-300 px-3 py-2 '


  return (
    <div className="">
      <Modal isOpen={isOpen} onClose={onClose} name='Create new Task'>
      <form className='mt-4 space-y-6' 
      onSubmit={(e)=> {
        e.preventDefault();
        handleSubmit();}}
        >
          <input type='text' className={inputStyle} placeholder='Title' 
          value={title} onChange={(e)=>setTitle(e.target.value)}
          />
          <textarea  className={inputStyle} placeholder='Description' 
          value={description} onChange={(e)=>setDescription(e.target.value)}
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-2">
            <select className={selectStyle}
            value={status}
            onChange={(e)=>setStatus(Status[e.target.value as keyof typeof Status])}
            >
                <option value='' className='font-bold' >Select Status</option>
                <option value={Status.ToDo}>To Do</option>
                <option value={Status.WorkInProgress}>Work in Progress</option>
                <option value={Status.UnderReview}>Under Review</option>
                <option value={Status.Completed}>Completed</option>


            </select>
            <select className={selectStyle}
            value={priority}
            onChange={(e)=>setPriority(Priority[e.target.value as keyof typeof Priority])}
            >
                <option value=''>Select priority</option>
                <option value={Priority.Urgent}>Urgent</option>
                <option value={Priority.High}>High</option>
                <option value={Priority.Medium}>Medium</option>
                <option value={Priority.Low}>Low</option>
                <option value={Priority.Backlog}>Backlog</option>
            </select>
          </div>

          <input type='text' className={inputStyle} placeholder='Tags (Comma seperated)' 
          value={tags} onChange={(e)=>setTitle(e.target.value)}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-2">
              <input type='date' className={inputStyle}  
              value={startDate} onChange={(e)=>setStartDate(e.target.value)}
              />
              <input type='date' className={inputStyle} 
              value={dueDate} onChange={(e)=>setDueDate(e.target.value)}
              />
               <input type='text' className={inputStyle} placeholder='Author User ID'
              value={authorUserId} onChange={(e)=>setAuthorUserId(e.target.value)}
              /> 
              <input type='date' className={inputStyle} placeholder='Assigned User ID'
              value={assignedUserId} onChange={(e)=>setAssignedUserId(e.target.value)}
              />
          </div>
              {id === null && (
                 <input type='text' className={inputStyle} placeholder='Project ID'
                 value={projectId} onChange={(e)=>setProjectId(e.target.value)}
                 />
              )}
              <button 
                className={`mt-4 flex w-full justify-center rounded-md border border-transparent
                 bg-blue-800 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600
                focus-offset-2 ${!isFormValid() || isLoading ? "cursor-not-allowed opacity-50" : ''}`}
               type='submit'
                disabled={!isFormValid() || isLoading}
              >
              {isLoading ? 'Creating...':'Create Task'}
               </button>
          
         
      </form>
    </Modal>
    </div>
  )
}

export default index


