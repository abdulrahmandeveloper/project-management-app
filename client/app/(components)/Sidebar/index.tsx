"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  Briefcase,
  ChevronDown,
  ChevronUp,
  HomeIcon,
  Layers3,
  LockIcon,
  Search,
  Settings,
  ShieldAlert,
  User,
  Users,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux";
import { setIsSidebarCollapsed } from "@/state";
import { useGetProjectsQuery } from "@/state/api";
import SidebarLink from "./SidebarLink";

const Index = () => {
  const [showProjects, setShowProjects] = useState(true);
  const [showPriority, setShowPriority] = useState(true);
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );
  const { data: projects, isLoading, isError, error } = useGetProjectsQuery();

  const sidebarClassnames = `fixed flex flex-col h-[100%] shadow-xl transition-all duration-300 h-full z-40  bg-white ${isSidebarCollapsed ? "w-0 hidden" : "w-64"}`;
  const contentWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <div className={sidebarClassnames}>
      <div className="mb-10 flex h-[100%] w-full flex-col justify-start">
        <div className="sticky top-0 z-50 bg-white">
          <div className="flex min-h-[56px] w-64 items-center justify-between px-6 pt-3">
            <div className="text-xl font-bold text-gray-800">INFERNOLIST</div>
            {isSidebarCollapsed ? null : (
              <button
                className="cursor-pointer py-3"
                onClick={() => {
                  dispatch(setIsSidebarCollapsed(!isSidebarCollapsed));
                }}
              >
                <X className="h-6 w-6 cursor-pointer text-gray-800 hover:text-gray-500"></X>
              </button>
            )}
          </div>
          <div className="flex items-center gap-0 border-y-[1.5px] border-gray-200 px-8 py-4">
            <Image src="/logo.png" alt="logo" width={40} height={40}></Image>
            <div className="">
              <h3 className="text-md ml-4 font-bold tracking-wide">
                Taman&apos;s Team
              </h3>
              <div className="mt-1 ml-5 flex items-start gap-2">
                <LockIcon className="mt-[0.1rem] h-3 w-3 text-gray-500"></LockIcon>
                <p className="text-xs text-gray-500">Private</p>
              </div>
            </div>
          </div>
        </div>

        <div ref={contentWrapperRef} className="flex-1 overflow-y-auto pb-20">
          <nav className="z-10 w-full">
            <SidebarLink icon={HomeIcon} label="Home" href="/" />
            <SidebarLink icon={Briefcase} label="Timeline" href="/timeline" />
            <SidebarLink icon={Search} label="Search" href="/search" />
            <SidebarLink icon={Settings} label="Settings" href="/settings" />
            <SidebarLink icon={User} label="Users" href="/users" />
            <SidebarLink icon={Users} label="Teams" href="/teams" />
          </nav>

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

          {showProjects &&
            projects?.map((project) => (
              <SidebarLink
                key={project.id}
                icon={Briefcase}
                label={project.name}
                href={`/projects/${project.id}`}
              />
            ))}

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
              <SidebarLink
                icon={AlertOctagon}
                label="Low"
                href="/priority/low"
              />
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
