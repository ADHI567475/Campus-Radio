import {
  Users,
  Radio,
  Music4,
  Newspaper,
} from "lucide-react";

import StatCard from "../common/StatCard";

export default function DashboardStats() {

  const stats = [
    {
      title: "Active Listeners",
      value: 248,
      icon: Users,
      trend: "+12% Today",
      color: "text-cyan-400",
    },
    {
      title: "Broadcast",
      value: "LIVE",
      icon: Radio,
      trend: "Running",
      color: "text-green-400",
    },
    {
      title: "Songs",
      value: 481,
      icon: Music4,
      trend: "+8 Added",
      color: "text-violet-400",
    },
    {
      title: "Pending Articles",
      value: 14,
      icon: Newspaper,
      trend: "Needs Review",
      color: "text-yellow-400",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (
        <StatCard
          key={item.title}
          {...item}
        />
      ))}

    </div>
  );
}