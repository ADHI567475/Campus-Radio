import {
  Radio,
  LayoutDashboard,
  Mic2,
  Music4,
  ListMusic,
  Newspaper,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const items = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/admin",
  },
  {
    icon: Mic2,
    label: "Live Radio",
    path: "/admin/live",
  },
  {
    icon: Music4,
    label: "Songs",
    path: "/admin/songs",
  },
  {
    icon: ListMusic,
    label: "Playlists",
    path: "/admin/playlists",
  },
  {
    icon: Newspaper,
    label: "Campus Desk",
    path: "/admin/campus-desk",
  },
  {
    icon: Users,
    label: "Users",
    path: "/admin/users",
  },
  {
    icon: Settings,
    label: "Settings",
    path: "/admin/settings",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-white/10 bg-[#09090B]/90 p-6 backdrop-blur-xl">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">

        <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 p-3 shadow-lg">
          <Radio className="text-white" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            Admin Studio
          </h2>

          <p className="text-sm text-zinc-400">
            Campus Radio
          </p>
        </div>

      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg"
                    : "text-zinc-400 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon
                size={19}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              <span className="font-medium">
                {item.label}
              </span>
            </NavLink>
          );
        })}

      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-6 flex items-center gap-3 rounded-xl border border-red-500/20 px-4 py-3 text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
      >
        <LogOut size={18} />
        Logout
      </button>

    </aside>
  );
}