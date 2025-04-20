"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LockIcon } from "lucide-react";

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
          <div className=""></div>
        </div>
        Sidebar
      </div>
    </div>
  );
};

export default index;
