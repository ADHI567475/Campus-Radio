import api from "../api/axios";
import { handleRequest } from "../api/apiHandler";

const dashboardService = {

  getDashboardStats() {
    return handleRequest(() =>
      api.get("/dashboard/stats")
    );
  },

  getRecentActivity() {
    return handleRequest(() =>
      api.get("/dashboard/activity")
    );
  },

  getAnalytics() {
    return handleRequest(() =>
      api.get("/dashboard/analytics")
    );
  },

};

export default dashboardService;