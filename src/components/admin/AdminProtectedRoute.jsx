import { Navigate, Outlet } from "react-router-dom";

export default function AdminProtectedRoute() {
  const adminToken =
    localStorage.getItem("admin-token");

  const adminUser =
    localStorage.getItem("admin-user");

  let user = null;

  try {
    user = adminUser
      ? JSON.parse(adminUser)
      : null;
  } catch (error) {
    console.error(
      "Invalid admin user data:",
      error
    );

    localStorage.removeItem("admin-user");
  }

  // No admin session
  if (!adminToken || !user) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  // Logged in but not an admin
  if (user.role !== "admin") {
    localStorage.removeItem(
      "admin-token"
    );

    localStorage.removeItem(
      "admin-user"
    );

    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  return <Outlet />;
}