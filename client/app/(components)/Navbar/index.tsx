"use client";

import React from "react";
import { MenuIcon, Moon, Search, Settings, Sun } from "lucide-react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux";
import { setIsDarkMode, setIsSidebarCollapsed } from "@/state";

const index = () => {
    const dispatch = useAppDispatch();
    const isSidebarCollapsed = useAppSelector((state) => state.global.isSidebarCollapsed);
    const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

    return (
        <div className="sticky top-0 z-40 bg-white ">
            <div className="flex items-center justify-between mx-5 my-3">
                {/* SearchBar */}
                <div className="flex items-center gap-8">
                    {!isSidebarCollapsed ? null : (
                        <button
                            onClick={() => dispatch(setIsSidebarCollapsed(!isSidebarCollapsed))}
                        >
                            <MenuIcon className="h-8 w-8 cursor-pointer"></MenuIcon>
                        </button>
                    )}
                    <div className="relative flex h-min w-[200px]">
                        <Search className="absolute top-1/2 left-[4px] mr-2 h-5 w-5 -translate-y-1/2 transform cursor-pointer" />
                        <input
                            className="w-full rounded border-none bg-gray-200 p-2 pl-8 placeholder-gray-500 focus:border-transparent focus:outline-none "
                            type="search"
                            placeholder="Search..."
                        />
                    </div>
                </div>
                {/* icons */}
                <div className="flex items-center">
                    <button
                        onClick={() => dispatch(setIsDarkMode(!isDarkMode))}
                        className={isDarkMode ? `h-min w-min rounded p-2 ` : 'h-min w-min rounded p-2'}
                    >
                        {isDarkMode ? (
                            <Sun className="h-6 w-6 cursor-pointer"></Sun>
                        ) : (
                            <Moon className="h-6 w-6 cursor-pointer"></Moon>
                        )}
                    </button>
                    <Link
                        href="/settings"
                        className="h-min w-min rounded p-2 hover:bg-gray-200"
                    >
                        <Settings className="h-6 w-6 cursor-pointer"></Settings>
                    </Link>
                    <div className="mr-5 ml-2 hidden min-h-[2em] w-[0.1rem] bg-gray-200 md:inline-block"></div>
                </div>
            </div>
        </div>
    );
};

export default index;
