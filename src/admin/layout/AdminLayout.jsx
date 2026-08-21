import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#080B14] text-white">
      <AdminSidebar />

      <div className="ml-72">
        <AdminNavbar />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}