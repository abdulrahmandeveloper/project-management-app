While in the below code, I can't see the home link without any errors, without any errors.
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HomeIcon, Icon, Link, LockIcon, LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux";
import Home from "@/page";

// for the sidebarclassnames valiable :dark:bg-black
// dark:bg-black for third div.
// dark:text-white for INFERNOLIST div.
// dark:border-gray-700 for logo div.
// dark:text-gray-200 for h3.
// dark:text-gray-400 for lockicon.
const index = () => {
  const [showProjects, setShowProjects] = useState(true);
  const [showPriority, setShowPriority] = useState(true);

  const sidebarclassnames =
    "fixed flex flex-col h-[100%] justify-between shadow-xl transition-all duration-300 h-full z-40 overflow-y-auto bg-white w-64";
  return (
    <div className={sidebarclassnames}>
      <div className="flex h-[100%] w-full flex-col justify-start">
        {/* Top logo */}
        <div className="flex h-[100%] w-full flex-col justify-start">
          <div className="z-50 flex min-h-[56px] w-64 items-center justify-between bg-white px-6 pt-3">
            <div className="text-xl font-bold text-gray-800">INFERNOLIST</div>
          </div>
          {/* Team */}
          <div className="flex items-center gap-0 border-y-[1.5px] border-gray-200 px-8 py-4">
            <Image src="/logo.png" alt="logo" width={40} height={40}></Image>
            <div className="">
              <h3 className="text-md font-bold tracking-wide ml-4">Taman's Team</h3>
              <div className="mt-1 flex items-start gap-2 ml-5">
                  <LockIcon className='mt-[0.1rem] h-3 w-3 text-gray-500 '></LockIcon>
                  <p className='text-xs text-gray-500'>Private</p>
              </div>
            </div>
          </div>
          {/* Navbar links */}
          <div className="z-10 w-full">
            he
            <SidebarLink icon={HomeIcon} label="Home" href="/"></SidebarLink>
          </div>
        </div>
        Sidebar
      </div>
    </div>
  );
};

export default index;


interface sidebarLinkProps {
  href:string,
  icon:LucideIcon,
  iscollapse?:boolean,
  label: string
}


const SidebarLink=({
  href,
  icon,
 // iscollapse,
  label 
}:sidebarLinkProps)=>{
const pathname = usePathname()
const isactive = pathname === href || 
(pathname==='/'&& href==='/dashboard')
const screenwidth = window.innerWidth


const dispatch = useAppDispatch();
const isSidebarCollapsed = useAppSelector((state)=>state.global.isSidebarCollapsed)

return (
  <Link href={href} className="w-full">
    <div 
    className={ `flex relative cursor-pointer items-center gap-3 transition-colors hover:bg-gray-100 
    ${isactive ? 'bg-gray-100 text-white':''}` }
    >
      {isactive&&(
        <div className="absolute left-0 top-0 h-[100%] w-[5px] bg-blue-200"></div>
      )}
      <Icon 
      className="h-6 w-6 text-gray-800">
        <span className={`font-medium text-gray-800`}>{label}</span>
       </Icon>
    </div>
  </Link>
)
}