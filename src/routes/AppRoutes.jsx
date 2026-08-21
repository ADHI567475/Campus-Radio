import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import AdminLayout from "../components/admin/AdminLayout";
import AdminProtectedRoute from "../components/admin/AdminProtectedRoute";

import AdminSongs from "../pages/adminSongs";
import Admin from "../pages/admin";
import AdminLive from "../pages/AdminLive";
import AdminLogin from "../pages/adminLogin";

import App from "../App";

import Live from "../pages/live";
import Discussions from "../pages/discussions";
import Polls from "../pages/polls";
import Events from "../pages/events";
import Profile from "../pages/profile";
import CampusDesk from "../pages/campusDesk";

import ScrollToTop from "../components/ScrollToTop";
import CampusNews from "../pages/campusNews";
import NewsDetails from "../pages/newsDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        {/* ================================
            PUBLIC WEBSITE
        ================================= */}

        <Route element={<AppLayout />}>

          <Route
            path="/"
            element={<App />}
          />

          <Route
            path="/live"
            element={<Live />}
          />

          <Route
            path="/polls"
            element={<Polls />}
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/discussions"
            element={<Discussions />}
          />

          <Route
            path="/campus-desk"
            element={<CampusDesk />}
          />

          <Route
            path="/campus-news"
            element={<CampusNews />}
          />

          <Route
            path="/campus-news/:id"
            element={<NewsDetails />}
          />

        </Route>

        {/* ================================
            ADMIN LOGIN
        ================================= */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* ================================
            PROTECTED ADMIN
        ================================= */}

        <Route
          element={<AdminProtectedRoute />}
        >

          <Route
            path="/admin"
            element={<AdminLayout />}
          >

            <Route
              index
              element={<Admin />}
            />

            <Route
              path="live"
              element={<AdminLive />}
            />

            <Route
              path="songs"
              element={<AdminSongs />}
            />

          </Route>

        </Route>

      </Routes>

    </BrowserRouter>
  );
}