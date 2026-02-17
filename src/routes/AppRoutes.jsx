import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminLayout from "../components/layout/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";
import Projects from "../pages/Projects";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Public */}
      <Route path="/projects" element={<Projects />} />

      {/* Protected Admin */}
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<Projects />} />
        <Route path="settings" element={<Settings />} />
      </Route>

    </Routes>
  );
};

export default AppRoutes;
