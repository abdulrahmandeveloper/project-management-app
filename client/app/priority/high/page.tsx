import React from "react";
import ReusablePriorityPage from "../reusablePriorityPage/index";
import { Priority } from "@/state/api";

const page = () => {
  return <ReusablePriorityPage priority={Priority.High} />;
};

export default page;
