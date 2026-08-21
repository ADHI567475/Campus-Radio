import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getRadioState,
  startBroadcast,
  pauseBroadcast,
  resumeBroadcast,
  nextSong,
  previousSong,
} from "../services/radioService";

import {
  connectRadioSocket,
  disconnectRadioSocket,
} from "../socket/radioSocket";

export default function useRadio() {
  const [status, setStatus] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState(null);

  // --------------------------------------------------
  // REST: authoritative state
  //
  // REST is used for initial state, reconnect recovery,
  // and after an explicit admin action.
  //
  // There is NO interval / polling here.
  // --------------------------------------------------

  const refreshState =
    useCallback(async () => {
      const response =
        await getRadioState();

      if (!response?.success) {
        throw new Error(
          response?.message ||
            "Failed to get radio state."
        );
      }

      setStatus(response.data);

      return response.data;
    }, []);

  // --------------------------------------------------
  // Initial state + Admin Socket.IO
  // --------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        // One REST call when Admin page opens.
        const data =
          await refreshState();

        if (mounted) {
          setStatus(data);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to get radio state."
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void initialize();

    const socket =
      connectRadioSocket("admin");

    if (!socket) {
      return () => {
        mounted = false;
      };
    }

    // ------------------------------------------------
    // Backend/socket became available again.
    // ONE REST call to recover authoritative state.
    // ------------------------------------------------

    const handleConnect = async () => {
      if (!mounted) return;

      console.log(
        "🟢 Admin radio socket connected."
      );

      try {
        await refreshState();

        if (mounted) {
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to synchronize radio state."
          );
        }
      }
    };

    // ------------------------------------------------
    // Backend disappeared.
    //
    // Socket.IO detects this through its own heartbeat.
    // No REST polling is necessary.
    // ------------------------------------------------

    const handleDisconnect = (reason) => {
      if (!mounted) return;

      console.warn(
        "🔴 Admin radio backend disconnected:",
        reason
      );

      setStatus((previous) => ({
        ...(previous || {}),
        isRunning: false,
        backendUnavailable: true,
      }));

      setError(
        "Radio server is unavailable."
      );
    };

    const handleConnectError = (err) => {
      if (!mounted) return;

      console.warn(
        "⚠️ Admin radio socket connection error:",
        err?.message || err
      );
    };

    // ------------------------------------------------
    // Real-time radio events
    // ------------------------------------------------

    const applyRealtimeState = (
      eventName,
      data
    ) => {
      if (!mounted) return;

      console.log(
        `📡 Admin received ${eventName}:`,
        data
      );

      // If backend sends the complete radio state,
      // use it directly — ZERO REST requests.
      if (
        data &&
        typeof data === "object" &&
        (
          Object.prototype.hasOwnProperty.call(
            data,
            "isRunning"
          ) ||
          Object.prototype.hasOwnProperty.call(
            data,
            "song"
          ) ||
          Object.prototype.hasOwnProperty.call(
            data,
            "paused"
          )
        )
      ) {
        setStatus(data);
        setError(null);
        return;
      }

      // If the backend sends only a small event payload,
      // fetch the authoritative state once.
      void refreshState().catch((err) => {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to synchronize radio state."
          );
        }
      });
    };

    const handleRadioStarted = (data) =>
      applyRealtimeState(
        "radioStarted",
        data
      );

    const handleSongStarted = (data) =>
      applyRealtimeState(
        "songStarted",
        data
      );

    const handleSongChanged = (data) =>
      applyRealtimeState(
        "songChanged",
        data
      );

    const handleRadioPaused = (data) =>
      applyRealtimeState(
        "radioPaused",
        data
      );

    const handleRadioResumed = (data) =>
      applyRealtimeState(
        "radioResumed",
        data
      );

    const handlePlaylistActivated = (
      data
    ) =>
      applyRealtimeState(
        "playlistActivated",
        data
      );

    const handleRadioStopped = (data) => {
      if (!mounted) return;

      console.log(
        "🛑 Admin received radioStopped:",
        data
      );

      if (
        data &&
        typeof data === "object"
      ) {
        setStatus({
          ...data,
          isRunning: false,
        });
      } else {
        setStatus((previous) => ({
          ...(previous || {}),
          isRunning: false,
        }));
      }

      setError(null);
    };

    socket.on(
      "connect",
      handleConnect
    );

    socket.on(
      "disconnect",
      handleDisconnect
    );

    socket.on(
      "connect_error",
      handleConnectError
    );

    socket.on(
      "radioStarted",
      handleRadioStarted
    );

    socket.on(
      "songStarted",
      handleSongStarted
    );

    socket.on(
      "songChanged",
      handleSongChanged
    );

    socket.on(
      "radioPaused",
      handleRadioPaused
    );

    socket.on(
      "radioResumed",
      handleRadioResumed
    );

    socket.on(
      "playlistActivated",
      handlePlaylistActivated
    );

    socket.on(
      "radioStopped",
      handleRadioStopped
    );

    // Socket may already be connected before listeners were attached.
    if (socket.connected) {
      void handleConnect();
    }

    return () => {
      mounted = false;

      socket.off(
        "connect",
        handleConnect
      );

      socket.off(
        "disconnect",
        handleDisconnect
      );

      socket.off(
        "connect_error",
        handleConnectError
      );

      socket.off(
        "radioStarted",
        handleRadioStarted
      );

      socket.off(
        "songStarted",
        handleSongStarted
      );

      socket.off(
        "songChanged",
        handleSongChanged
      );

      socket.off(
        "radioPaused",
        handleRadioPaused
      );

      socket.off(
        "radioResumed",
        handleRadioResumed
      );

      socket.off(
        "playlistActivated",
        handlePlaylistActivated
      );

      socket.off(
        "radioStopped",
        handleRadioStopped
      );

      disconnectRadioSocket(
        "admin"
      );
    };
  }, [refreshState]);

  // --------------------------------------------------
  // Admin actions
  //
  // These are explicit user actions, so one REST request
  // for the action + one authoritative refresh is fine.
  // Real-time passive updates do NOT poll.
  // --------------------------------------------------

  const executeAction = async (
    action
  ) => {
    if (actionLoading) {
      return;
    }

    try {
      setActionLoading(true);
      setError(null);

      await action();

      // The socket event should update the UI immediately.
      // This refresh is a safety net for the admin's own action.
      await refreshState();
    } catch (err) {
      console.error(
        "Radio action error:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.message ||
          "Radio action failed."
      );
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

    startBroadcast: () =>
      executeAction(startBroadcast),

    pauseBroadcast: () =>
      executeAction(pauseBroadcast),

    resumeBroadcast: () =>
      executeAction(resumeBroadcast),

    nextSong: () =>
      executeAction(nextSong),

    previousSong: () =>
      executeAction(previousSong),
  };
}