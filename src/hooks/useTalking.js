import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getTalkingState,
  startTalking,
  stopTalking,
} from "../services/talkingService";

export default function useTalking() {
  const [status, setStatus] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState(null);

  const refreshState =
    useCallback(async () => {
      const response =
        await getTalkingState();

      if (!response.success) {
        throw new Error(
          response.message ||
            "Unable to fetch talking state."
        );
      }

      setStatus(response.data);

      return response.data;
    }, []);

  useEffect(() => {
    refreshState()
      .catch(console.error)
      .finally(() =>
        setLoading(false)
      );
  }, [refreshState]);

  const executeAction =
    async (action) => {
      try {
        setActionLoading(true);

        await action();

        await refreshState();
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message
        );

        throw err;
      } finally {
        setActionLoading(false);
      }
    };

  return {
    status,
    loading,
    actionLoading,
    error,

    refreshState,

    startTalking: () =>
      executeAction(startTalking),

    stopTalking: () =>
      executeAction(stopTalking),
  };
}