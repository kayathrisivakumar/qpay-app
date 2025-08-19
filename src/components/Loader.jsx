import React from "react";

const Loader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="loader"></div>
    <span className="ml-4 text-lg font-medium text-gray-600">Loading transactions</span>
  </div>
);

export default Loader;