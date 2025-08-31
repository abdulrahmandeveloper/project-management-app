import React from "react";

const index = ({ setIsModalNewTaskOpen, text }) => {
  return (
    <button
      className="mr-3 rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
      onClick={() => setIsModalNewTaskOpen(true)}
    >
      {text}
    </button>
  );
};

export default index;
