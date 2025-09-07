"use client";

import Header from "@/(components)/Header";
import React, { useState } from "react";
import { laybelStyle, textstyles, userSettings } from "./constants";
import Rightbar from "@/(components)/Rightbar";
import { Button } from "@mui/material";
import { GridCloseIcon } from "@mui/x-data-grid";

const page = () => {
  const [isopen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="p-8">
      <Header name="Settings" />
      <div className="m-5 h-full">
        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={laybelStyle}>Username:</label>
            <input className={textstyles} value={userSettings.username} />
          </div>
          <div>
            <label className={laybelStyle}>E-mail:</label>
            <input
              type="text"
              className={textstyles}
              value={userSettings.email}
            />
          </div>
          <div>
            <label className={laybelStyle}>Team name:</label>
            <input
              type="text"
              className={textstyles}
              value={userSettings.teamname}
            />
          </div>
          <div>
            <label className={laybelStyle}>Role of team:</label>
            <input
              type="text"
              className={textstyles}
              value={userSettings.roleteam}
            />
          </div>
        </div>
      </div>
      <div className="">
        <div className="fixed top-3 right-0 z-50 flex p-0">
          <Button onClick={() => setIsOpen(!isopen)}>
            <GridCloseIcon fontSize="medium" color="secondary" />
          </Button>
        </div>
        <Rightbar
          className="fixed top-16 right-0 z-50 flex h-screen w-64 transform justify-end border-[1px] border-white border-t-gray-200 bg-white shadow-xl transition-transform"
          isopen={isopen}
          setIsOpen={setIsOpen}
        ></Rightbar>
      </div>
    </div>
  );
};

export default page;
