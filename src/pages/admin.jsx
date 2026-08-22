import DashboardHeader from "../components/admin/dashboard/DashboardHeader";
import DashboardStats from "../components/admin/dashboard/DashboardStats";
import BroadcastOverview from "../components/admin/dashboard/BroadcastOverview";
import QuickActions from "../components/admin/dashboard/QuickActions";
import RecentActivity from "../components/admin/dashboard/RecentActivity";
import LiveControlPanel from "../components/admin/live/LiveControlPanel";
import TalkingControls from "../components/admin/live/TalkingControls";

export default function Admin() {
  return (
    <div className="space-y-8">

      <DashboardHeader />

      <DashboardStats />

      <BroadcastOverview
        status="OFFLINE"
        currentShow="Campus Playlist"
        currentRJ="--"
        listeners={0}
      />

      <QuickActions />

      <RecentActivity />

      <LiveControlPanel />

      <TalkingControls />

    </div>
  );
}