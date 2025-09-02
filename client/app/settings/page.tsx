"use client";

import Header from "@/(components)/Header";
import React from "react";
import { laybelStyle, textstyles, userSettings } from "./constants";
import Rightbar from "@/(components)/Rightbar";

const page = () => {
  return (
    <div className="p-8">
      <Header name="Settings" />
      <div className="grid h-full w-full grid-cols-2">
        <div className="grid-cols-2 items-start justify-start space-y-4">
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
        <Rightbar></Rightbar>
      </div>
    </div>
  );
};

export default page;
