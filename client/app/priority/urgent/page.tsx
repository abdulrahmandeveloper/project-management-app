import React from 'react'
import ReusablePriorityPage from '../reusablePriorityPage'
import { Priority } from '@/state/api'
import { error } from 'console'

const page = () => {
  console.log('error: ',error)
  return (
    <ReusablePriorityPage priority={Priority.Urgent}/>
  )
}

export default page
