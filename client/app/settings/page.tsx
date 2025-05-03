'use client'

import Header from '@/(components)/Header';
import React from 'react'

const page = () => {
    const userSettings = {
        username: 'Taman',
        email: 'taman2gmail.com',
        teamname:'development team',
        roleteam:'developer'
    }

    const laybelStyle = 'block text-sm font-medium';
    const textstyles = 
    'mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2';



  return (
    <div className='p-8'>
      <Header name='Settings' />
      <div className="space-y-4">
        <div>
            <label className={laybelStyle}>Username:</label>
            <div className={textstyles}>{userSettings.username}</div>
        </div>
        <div>
            <label className={laybelStyle}>E-mail:</label>
            <div className={textstyles}>{userSettings.email}</div>
        </div>
        <div>
            <label className={laybelStyle}>Team name:</label>
            <div className={textstyles}>{userSettings.teamname}</div>
        </div>
        <div>
            <label className={laybelStyle}>Role of team:</label>
            <div className={textstyles}>{userSettings.roleteam}</div>
        </div>
      </div>
    </div>
  )
}

export default page
