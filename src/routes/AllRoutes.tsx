import React from "react";
import { Route, Routes } from "react-router-dom";
import UserRoutes from "./UserRoutes";

function AllRoutes() {
  return (
    <div>
      <Routes>
        {/* user routes */}
        <Route path="/*" element={<UserRoutes />} />

        {/* error page */}
        <Route path="*" element={<div>error</div>} />
      </Routes>
    </div>
  );
}

export default AllRoutes;
