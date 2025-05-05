import React from 'react'
import ReactDOM from 'react-dom';
import Header from '../Header';
import { X } from 'lucide-react';


type props ={
    children:React.ReactNode;
    isOpen: boolean;
    onClose: () => void;
    name:string;
}
const index = ({children,isOpen,onClose,name}:props) => {
    if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-500	  p-4'
    
    >
      <div className="w-full max-w-2xl rounded-lg bg-white p-4 shadow-lg">
        <Header 
        name={name}
        buttonComponent={
            <button className='flex h-7 w-7 items-center justify-center rounded-full bg-blue-800 text-white hover:bg-blue-600'
            onClick={onClose}
            >
                <X size={18}></X>
            </button>
        }
        isSmallText
        />
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default index
