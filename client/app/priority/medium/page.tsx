import React from 'react'
import ReusablePriorityPage from '../reusablePriorityPage'
import { Priority } from '@/state/api'

const page = () => {
  return (
    <ReusablePriorityPage priority={Priority.Medium}/>
  )
}

export default page
