import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl transition";

  const activeClass = "bg-emerald-500 text-white";
  const inactiveClass = "hover:bg-white/10 text-white/70";

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#111] border-r border-white/10 p-6 flex flex-col justify-between">

      {/* Top Section */}
      <div>
        <h1 className="text-2xl font-bold mb-10 tracking-wide text-white">
          Admin Panel
        </h1>

        <nav className="space-y-3">

          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/projects"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <Folder size={18} />
            Projects
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            <Settings size={18} />
            Settings
          </NavLink>

        </nav>
      </div>

      {/* Bottom Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 hover:bg-red-500 transition text-red-400 hover:text-white"
      >
        <LogOut size={18} />
        Logout
      </button>

    </aside>
  );
};

export default Sidebar;
