import React from 'react'

type props ={
    name: string;
    buttonComponent?:React.ReactNode;
    isSmallText?: boolean;
}

const index = ({name,buttonComponent,isSmallText = false}:props) => {
  return (
    <div className='mb-5 flex w-full items-center justify-between'>
      <h1 className={`${isSmallText ? 'text-lg' : 'text-2xl'} font-semibold`}>
        {name}
      </h1>
      {buttonComponent}
    </div>
  )
}

export default index
