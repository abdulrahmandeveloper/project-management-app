"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, AlertOctagon, AlertTriangle, Briefcase, ChevronDown, ChevronUp, HomeIcon, Layers3, LockIcon, LucideIcon, Search, Settings, ShieldAlert, User, 
  Users, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux";
//import Home from "@/page";
import Link from "next/link";
import { setIsSidebarCollapsed } from "@/state";
import { useGetProjectsQuery } from "@/state/api";

// for the sidebarclassnames valiable :dark:bg-black
// dark:bg-black for third div.
// dark:text-white for INFERNOLIST div.
// dark:border-gray-700 for logo div.
// dark:text-gray-200 for h3.
// dark:text-gray-400 for lockicon.


const Index = () => {
  const [showProjects, setShowProjects] = useState(true);
  const [showPriority, setShowPriority] = useState(true);

  const {data:projects,isLoading,isError, error  } = useGetProjectsQuery()
  console.log("projects ",projects);
  console.log("loading ",isLoading);
  console.log("iserror ",isError);
  console.log("error: ",error);



  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector((state)=>state.global.isSidebarCollapsed)
  
  const sidebarclassnames =
` fixed flex flex-col h-[100%] justify-between shadow-xl transition-all duration-300 h-full z-40 overflow-y-auto bg-white ${isSidebarCollapsed  ? 'w-0 hidden':'w-64'}`;





  return (
    <div className={sidebarclassnames}>
      <div className="flex h-[100%] w-full flex-col justify-start">
        {/* Top logo */}
        <div className="flex h-[100%] w-full flex-col justify-start">
          <div className="z-50 flex min-h-[56px] w-64 items-center justify-between bg-white px-6 pt-3">
            <div className="text-xl font-bold text-gray-800">INFERNOLIST</div>
            {isSidebarCollapsed?null: 
            <button className="py-3 cursor-pointer" 
            onClick={()=>{
              dispatch(setIsSidebarCollapsed(!isSidebarCollapsed))
              }}>
                  <X className="h-6 w-6 text-gray-800 hover:text-gray-500 cursor-pointer"></X>
              </button>
            }
          </div>
          {/* Team */}
          <div className="flex items-center gap-0 border-y-[1.5px] border-gray-200 px-8 py-4">
            <Image src="/logo.png" alt="logo" width={40} height={40}></Image>
            <div className="">
              <h3 className="text-md font-bold tracking-wide ml-4">Taman&apos;s Team</h3>
              <div className="mt-1 flex items-start gap-2 ml-5">
                  <LockIcon className='mt-[0.1rem] h-3 w-3 text-gray-500 '></LockIcon>
                  <p className='text-xs text-gray-500'>Private</p>
              </div>
            </div>
          </div>
          {/* Navbar links */}
          <nav className="z-10 w-full">
          <SidebarLink icon={HomeIcon} label="Home" href="/"></SidebarLink>
          <SidebarLink icon={Briefcase} label="Timeline" href="/timeline" />
          <SidebarLink icon={Search} label="Search" href="/search" />
          <SidebarLink icon={Settings} label="Settings" href="/settings" />
          <SidebarLink icon={User} label="Users" href="/users" />
          <SidebarLink icon={Users} label="Teams" href="/teams" />
          </nav>

          {/* PROJECTS LINKS */}
        <button
          onClick={() => setShowProjects((prev) => !prev)}
          className="flex w-full items-center justify-between px-8 py-3 text-gray-500"
        >
          <span className="">Projects</span>
          {showProjects ? (
            <ChevronUp className="h-5 w-5 cursor-pointer" />
          ) : (
            <ChevronDown className="h-5 w-5 cursor-pointer" />
          )}
        </button>

        {/* project list  */}
          {showProjects && projects?.map((project)=>(
            <SidebarLink 
              key={project.id}
              icon={Briefcase}
              label={project.name}
              href={`/projects/${project.id}`}
            />
          ))}


         {/* PRIORITIES LINKS */}
         <button
          onClick={() => setShowPriority((prev) => !prev)}
          className="flex w-full items-center justify-between px-8 py-3 text-gray-500"
        >
          <span className="">Priority</span>
          {showPriority ? (
            <ChevronUp className="h-5 w-5 cursor-pointer" />
          ) : (
            <ChevronDown className="h-5 w-5 cursor-pointer" />
          )}
        </button>
        {showPriority && (
          <>
            <SidebarLink
              icon={AlertCircle}
              label="Urgent"
              href="/priority/urgent"
            />
            <SidebarLink
              icon={ShieldAlert}
              label="High"
              href="/priority/high"
            />
            <SidebarLink
              icon={AlertTriangle}
              label="Medium"
              href="/priority/medium"
            />
            <SidebarLink icon={AlertOctagon} label="Low" href="/priority/low" />
            <SidebarLink
              icon={Layers3}
              label="Backlog"
              href="/priority/backlog"
            />
          </>
        )}

        </div>
      </div>
    </div>
  );
};

export default Index;


interface sidebarLinkProps {
  href:string,
  icon:LucideIcon,
  iscollapse?:boolean,
  label: string
}


const SidebarLink=({
  href,
  icon:Icon,
 // iscollapse,
  label 
}:sidebarLinkProps)=>{
const pathname = usePathname()
const isactive = pathname === href || (pathname==='/'&& href==='/dashboard');
//const screenwidth = window.innerWidth
//console.log('is active boolean: ',isactive)


return (
  <Link href={href} className="w-full">
    <div 
    className={ `flex relative cursor-pointer items-center gap-3 transition-colors hover:bg-gray-200 
    ${isactive ? 'bg-gray-200 text-white ':''} justify-start px-8 py-3` }
    >
      {isactive && (
          <div className="absolute left-0 top-0 h-[100%] w-[7.5px] bg-blue-500" />
        )}
      <Icon 
      className="h-6 w-6 text-gray-800">
       </Icon>
       <span className={`font-medium text-gray-800`}>{label}</span>
    </div>
  </Link>
)
}