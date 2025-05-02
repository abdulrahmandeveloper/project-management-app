import { Project } from '@/state/api'
import React from 'react'


type props = {
    project : Project
}
const index = ({project}:props) => {
  return (
    <div className='rounded border p-4 shadow'>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p>Started date: {project.startDate}</p>
      <p>End date: {project.endDate}</p>
    </div>
  )
}

export default index
