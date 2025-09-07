import { Button } from "@mui/material";
import { GridCloseIcon } from "@mui/x-data-grid";
import React from "react";

const index = ({
  className,
  isopen,
  setIsOpen,
}: {
  className: string;
  isopen: boolean;
  setIsOpen: boolean;
}) => {
  return (
    <div
      className={`${className} ${isopen === true ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="m-2">
        <Button onClick={() => setIsOpen(!isopen)}>
          <GridCloseIcon fontSize="medium" color="secondary" />
        </Button>
      </div>
    </div>
  );
};

export default index;
