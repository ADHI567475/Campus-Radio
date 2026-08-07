import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import AdminLayout from "../components/admin/AdminLayout";
import AdminSongs from "../pages/adminSongs";

import App from "../App";

import Live from "../pages/live";
import Discussions from "../pages/discussions";
import Polls from "../pages/polls";
import Events from "../pages/events";
import Profile from "../pages/profile";
import CampusDesk from "../pages/campusDesk";

import Admin from "../pages/admin";
import AdminLive from "../pages/AdminLive";

import ScrollToTop from "../components/ScrollToTop";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        {/* Public Website */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<App />} />
          <Route path="/live" element={<Live />} />
          <Route path="/polls" element={<Polls />} />
          <Route path="/events" element={<Events />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/discussions" element={<Discussions />} />
          <Route path="/campus-desk" element={<CampusDesk />} />
        </Route>

        {/* Admin */}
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

      </Routes>

    </BrowserRouter>
  );
}