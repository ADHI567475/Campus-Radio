import { useEffect, useState } from "react";

import dashboardService from "../services/dashboardService";

export default function useDashboard() {

  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {

    async function loadDashboard() {

      try {

        const data =
          await dashboardService.getDashboardStats();

        setStats(data);

      } catch (err) {

        console.error(err);

        setError(err);

      } finally {

        setLoading(false);

      }

    }

    loadDashboard();

  }, []);

  return {

    stats,

    loading,

    error,

  };

}