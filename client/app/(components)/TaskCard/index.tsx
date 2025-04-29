import { Task } from '@/state/api'
import React from 'react'
import { FormatDateOptions } from 'date-fns'
import Image from 'next/image'
import { format } from 'path'


type props = {
    task: Task
}
const index = ({task}:props) => {
  return (
    <div className='mb-3 rounded bg-white p-4 shadow '>
      {task.attachments && task.attachments.length > 0 && (
        <div>
            <strong>Attachments</strong>
            <div className="flex flex-wrap">
                {task.attachments  && task.attachments.length > 0 && (
                    <Image 
                    src={`/${task.attachments[0].fileURL}`}
                    alt={task.attachments[0].fileName}
                    width={400}
                    height={200}
                    className='rounded-md'
                    />

                )}
                <p>ID: </p> {task.id}
                <p>Title: </p> {task.title}
                <p>Description: </p> {task.description || "No description was found?"}
                <p>Status: </p> {task.status}
                <p>Priority: </p> {task.priority}
                <p>Tags: </p> {task.tags || "No tags?"}
                <p>Start Date: </p> {task.startDate ? format(new Date(task.startDate),"P") : "Not seted."}
                <p>Due Date: </p> {task.dueDate ? format(new Date(task.dueDate),"P") : "Not seted."}
                <p>Author: </p> {task.author? task.author.username : "Unknown"}
                <p>Assignee: </p> {task.assignee ? task.assignee.username : " Un assigneed."}

            </div>
        </div>
      )}
    </div>
  )
}

export default index
