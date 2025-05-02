import { User } from '@/state/api'
import Image from 'next/image'
import React from 'react'

type props ={
user:User
}

const index = ({user}:props) => {
  return (
    <div className='flex items-center rounded border p-4 shadow'>
      {user.profilePictureUrl && (
        <Image 
        src={`/p1.jpeg`}
        alt='profile picture'
        width={32}
        height={32}
        className='rounded-full'
        />
      )}

      <div>
        <h3>Username: {user.username}</h3>
        <p>E-mail: {user.email}</p>
      </div>

    </div>
  )
}

export default index
