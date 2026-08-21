import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

import { getRadioState } from "../services/radioService";
import { useAuth } from "./AuthContext";
import {
  connectRadioSocket,
  disconnectRadioSocket,
} from "../socket/radioSocket";

const AudioPlayerContext = createContext(null);

export function AudioPlayerProvider({ children }) {
  const audioRef = useRef(new Audio());

  const [currentSong, setCurrentSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const [radioState, setRadioState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Authentication controls the Socket.IO connection.
  const { isAuthenticated } = useAuth();

  // Browser autoplay permission is intentionally tracked separately.
  const userHasStartedRef = useRef(false);

  const currentUrlRef = useRef("");
  const syncInProgressRef = useRef(false);

  // If a socket event arrives while a REST sync is running,
  // perform another authoritative sync immediately afterwards.
  const syncQueuedRef = useRef(false);

  // --------------------------------------------------
  // Normalize backend song
  // --------------------------------------------------

  const normalizeSong = useCallback((song) => {
    if (!song) return null;

    return {
      id: song._id || song.id,
      title: song.title || "Unknown Song",

      artist: Array.isArray(song.artists)
        ? song.artists.join(", ")
        : song.artists || "Unknown Artist",

      artists: Array.isArray(song.artists)
        ? song.artists
        : [],

      album: song.album || "",
      genres: song.genres || [],
      language: song.language || "",

      duration: Number(song.duration) || 0,

      src: song.storageUrl || "",
      storageUrl: song.storageUrl || "",

      // Backend currently doesn't provide cover art.
      cover: song.cover || null,

      liked: false,
    };
  }, []);

  // --------------------------------------------------
  // Calculate authoritative playback position
  // --------------------------------------------------

  const calculatePosition = useCallback((state, song) => {
    if (!state || !song) {
      return 0;
    }

    // Backend says paused:
    // pausedAt is authoritative.
    if (state.paused) {
      return Math.max(0, Number(state.pausedAt) || 0);
    }

    if (!state.startedAt) {
      return 0;
    }

    const startedAt = new Date(state.startedAt).getTime();

    if (!Number.isFinite(startedAt)) {
      return 0;
    }

    const elapsed =
      (Date.now() - startedAt) / 1000;

    const songDuration =
      Number(song.duration) || 0;

    if (songDuration <= 0) {
      return Math.max(0, elapsed);
    }

    return Math.min(
      Math.max(0, elapsed),
      songDuration
    );
  }, []);

  // --------------------------------------------------
  // Safely set audio position
  // --------------------------------------------------

  const setAudioPosition = useCallback((position) => {
    const audio = audioRef.current;

    if (!Number.isFinite(position)) {
      return;
    }

    try {
      if (
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      ) {
        audio.currentTime = Math.min(
          Math.max(0, position),
          Math.max(0, audio.duration - 0.05)
        );
      } else {
        audio.currentTime = Math.max(0, position);
      }

      setCurrentTime(audio.currentTime);
    } catch (error) {
      console.warn(
        "⚠️ Could not set audio position:",
        error
      );
    }
  }, []);

  // --------------------------------------------------
  // Load a song
  // --------------------------------------------------

  const loadSong = useCallback(
    async ({
      song,
      state,
      shouldPlay = false,
    }) => {
      const normalizedSong =
        normalizeSong(song);

      setCurrentSong(normalizedSong);

      if (!normalizedSong?.storageUrl) {
        console.warn(
          "⚠️ Song has no storage URL."
        );

        audioRef.current.pause();
        audioRef.current.removeAttribute("src");
        audioRef.current.load();

        currentUrlRef.current = "";

        setPlaying(false);
        setCurrentTime(0);
        setDuration(0);

        return;
      }

      const audio = audioRef.current;
      const url = normalizedSong.storageUrl;

      const sourceChanged =
        currentUrlRef.current !== url;

      if (sourceChanged) {
        console.log(
          "🎵 Loading new song:",
          normalizedSong.title
        );

        audio.pause();

        currentUrlRef.current = url;

        audio.src = url;
        audio.load();

        setCurrentTime(0);
      }

      setDuration(
        Number(normalizedSong.duration) || 0
      );

      const position =
        calculatePosition(
          state,
          normalizedSong
        );

      const applyPosition = () => {
        setAudioPosition(position);
      };

      if (sourceChanged) {
        await new Promise((resolve) => {
          const handler = () => {
            audio.removeEventListener(
              "loadedmetadata",
              handler
            );

            resolve();
          };

          audio.addEventListener(
            "loadedmetadata",
            handler,
            { once: true }
          );

          // Prevent hanging forever.
          setTimeout(resolve, 3000);
        });
      }

      applyPosition();

      // IMPORTANT:
      // Do not autoplay merely because the backend says
      // the radio is running. Browser autoplay policy can
      // reject this.
      if (
        shouldPlay &&
        state &&
        state.paused === false &&
        userHasStartedRef.current
      ) {
        try {
          await audio.play();
          setPlaying(true);

          console.log(
            "▶️ Playing synchronized at:",
            audio.currentTime
          );
        } catch (error) {
          console.warn(
            "⚠️ Browser blocked playback:",
            error.name
          );

          setPlaying(false);
        }
      } else if (
        !state ||
        state.paused
      ) {
        audio.pause();
        setPlaying(false);
      }
    },
    [
      calculatePosition,
      normalizeSong,
      setAudioPosition,
    ]
  );

  // --------------------------------------------------
  // Fetch authoritative backend state
  // --------------------------------------------------

  const syncWithRadio = useCallback(
    async ({
      autoplay = false,
      reason = "manual",
    } = {}) => {
      if (syncInProgressRef.current) {
        syncQueuedRef.current = true;

        console.log(
          "⏳ Radio sync already running; queued latest update."
        );

        return null;
      }

      syncInProgressRef.current = true;

      try {
        const response =
          await getRadioState();

        if (!response?.success) {
          throw new Error(
            response?.message ||
              "Failed to get radio state."
          );
        }

        const data = response.data;

        setRadioState(data);

        console.log(
          `📻 Radio state synced (${reason}):`,
          data
        );

        // Radio is completely offline.
        if (!data?.isRunning) {
          audioRef.current.pause();

          setPlaying(false);
          setCurrentSong(null);
          setCurrentTime(0);
          setDuration(0);

          currentUrlRef.current = "";

          return data;
        }

        await loadSong({
          song: data.song,
          state: data,
          shouldPlay:
            autoplay ||
            userHasStartedRef.current,
        });

        return data;
      } catch (error) {
        console.error(
          "❌ Radio synchronization failed:",
          error
        );

        throw error;
      } finally {
        syncInProgressRef.current = false;

        // Do not lose a Socket.IO event that arrived while the
        // previous REST synchronization was still in progress.
        if (syncQueuedRef.current) {
          syncQueuedRef.current = false;

          queueMicrotask(() => {
            syncWithRadio({
              autoplay:
                userHasStartedRef.current,
              reason: "queued-realtime-update",
            }).catch((error) => {
              console.error(
                "❌ Queued radio synchronization failed:",
                error
              );
            });
          });
        }
      }
    },
    [loadSong]
  );

  // --------------------------------------------------
  // Mark backend/radio unavailable
  // --------------------------------------------------

  const markRadioUnavailable = useCallback((reason) => {
    const audio = audioRef.current;

    console.warn(
      `🔴 Radio backend unavailable (${reason}).`
    );

    audio.pause();
    setPlaying(false);

    setRadioState((previous) => ({
      ...(previous || {}),
      isRunning: false,
      backendUnavailable: true,
    }));
  }, []);

  // --------------------------------------------------
  // Initial state
  // --------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        await syncWithRadio({
          autoplay: false,
          reason: "initial-load",
        });
      } catch (error) {
        if (mounted) {
          console.error(
            "Radio initialization failed:",
            error
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initialize();

    return () => {
      mounted = false;
    };
  }, [syncWithRadio]);

  // --------------------------------------------------
  // BACKEND HEALTH / AUTHORITATIVE STATE WATCH
  // --------------------------------------------------
  //
  // Socket.IO handles immediate changes while the backend is alive.
  // This small periodic check handles the opposite case: the backend
  // process itself disappears and therefore cannot emit an event.
  //

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    let mounted = true;

    const checkBackend = async () => {
      try {
        const response = await getRadioState();

        if (!mounted || !response?.success) {
          return;
        }

        const data = response.data;

        // Backend is alive again. Synchronize the authoritative state.
        if (radioState?.backendUnavailable) {
          console.log(
            "🟢 Radio backend is reachable again. Resynchronizing."
          );

          await syncWithRadio({
            autoplay:
              userHasStartedRef.current,
            reason: "backend-recovered",
          });

          return;
        }

        // Even while Socket.IO is connected, this keeps LIVE/OFFLINE
        // state authoritative in case an event was missed.
        setRadioState(data);

        if (!data?.isRunning) {
          const audio = audioRef.current;

          if (!audio.paused) {
            audio.pause();
          }

          setPlaying(false);
        }
      } catch (error) {
        if (!mounted) return;

        markRadioUnavailable("state-check-failed");
      }
    };

    // Do not wait for the first interval tick.
    void checkBackend();

    const intervalId = window.setInterval(
      checkBackend,
      5000
    );

    return () => {
      mounted = false;
      window.clearInterval(intervalId);
    };
  }, [
    isAuthenticated,
    markRadioUnavailable,
    radioState?.backendUnavailable,
    syncWithRadio,
  ]);

  // --------------------------------------------------
  // SOCKET.IO REAL-TIME RADIO CONTROL
  // --------------------------------------------------

  useEffect(() => {
    // radioSocket.js requires the student's JWT.
    // Wait for login instead of trying to connect before a token exists.
    if (!isAuthenticated) {
      console.log(
        "🔐 User not authenticated. Radio socket waiting for login."
      );

      disconnectRadioSocket();
      return;
    }

    const socket = connectRadioSocket();

    if (!socket) {
      console.warn(
        "⚠️ Could not create radio socket."
      );
      return;
    }

    let mounted = true;

    const syncFromSocket = async (reason) => {
      try {
        await syncWithRadio({
          autoplay:
            userHasStartedRef.current,
          reason,
        });
      } catch (error) {
        console.error(
          `❌ ${reason} sync failed:`,
          error
        );
      }
    };

    // When login creates the token, synchronize immediately after
    // Socket.IO becomes connected.
    const handleSocketConnect = () => {
      if (!mounted) return;

      console.log(
        "🟢 Radio socket ready after authentication."
      );

      void syncFromSocket("socket-connected");
    };

    const handleSocketDisconnect = (reason) => {
      if (!mounted) return;

      console.warn(
        "🔴 Radio socket disconnected:",
        reason
      );

      // If the backend/socket disappears, don't keep playing stale
      // audio indefinitely. The health watcher will also confirm the
      // backend state and the reconnect handler will restore playback.
      markRadioUnavailable(
        `socket-disconnected: ${reason}`
      );
    };

    const handleSocketConnectError = (error) => {
      if (!mounted) return;

      console.warn(
        "⚠️ Radio socket connection error:",
        error?.message || error
      );

      // The state watcher will confirm whether the backend is actually
      // unavailable, while this prevents stale LIVE state.
      markRadioUnavailable("socket-connect-error");
    };

    const handleRadioStarted = (data) => {
      console.log("📡 radioStarted:", data);
      void syncFromSocket("radioStarted");
    };

    const handleSongStarted = (data) => {
      console.log("📡 songStarted:", data);
      void syncFromSocket("songStarted");
    };

    const handleSongChanged = (data) => {
      console.log("📡 songChanged:", data);
      void syncFromSocket("songChanged");
    };

    const handleRadioPaused = (data) => {
      console.log("⏸️ radioPaused:", data);

      const audio = audioRef.current;
      const pausedAt =
        Number(data?.pausedAt) || 0;

      audio.pause();

      try {
        audio.currentTime = pausedAt;
      } catch (error) {
        console.warn(
          "Could not apply paused position:",
          error
        );
      }

      setCurrentTime(pausedAt);
      setPlaying(false);

      setRadioState((previous) =>
        previous
          ? {
              ...previous,
              paused: true,
              pausedAt,
            }
          : previous
      );
    };

    const handleRadioResumed = (data) => {
      console.log("▶️ radioResumed:", data);
      void syncFromSocket("radioResumed");
    };

    const handlePlaylistActivated = (data) => {
      console.log("📻 playlistActivated:", data);
      void syncFromSocket("playlistActivated");
    };

    socket.on("connect", handleSocketConnect);
    socket.on(
      "disconnect",
      handleSocketDisconnect
    );
    socket.on(
      "connect_error",
      handleSocketConnectError
    );

    socket.on("radioStarted", handleRadioStarted);
    socket.on("songStarted", handleSongStarted);
    socket.on("songChanged", handleSongChanged);
    socket.on("radioPaused", handleRadioPaused);
    socket.on("radioResumed", handleRadioResumed);
    socket.on(
      "playlistActivated",
      handlePlaylistActivated
    );

    // connect may already have happened before this effect attached.
    if (socket.connected) {
      handleSocketConnect();
    }

    return () => {
      mounted = false;

      socket.off("connect", handleSocketConnect);
      socket.off(
        "disconnect",
        handleSocketDisconnect
      );
      socket.off(
        "connect_error",
        handleSocketConnectError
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

      disconnectRadioSocket();
    };
  }, [
    isAuthenticated,
    markRadioUnavailable,
    syncWithRadio,
  ]);

  // --------------------------------------------------
  // AUDIO EVENTS
  // --------------------------------------------------

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handlePlay = () => {
      setPlaying(true);
    };

    const handlePause = () => {
      setPlaying(false);
    };

    const handleError = () => {
      console.error(
        "❌ Audio error:",
        audio.error
      );
    };

    audio.addEventListener(
      "timeupdate",
      updateTime
    );

    audio.addEventListener(
      "loadedmetadata",
      updateDuration
    );

    audio.addEventListener(
      "durationchange",
      updateDuration
    );

    audio.addEventListener(
      "play",
      handlePlay
    );

    audio.addEventListener(
      "pause",
      handlePause
    );

    audio.addEventListener(
      "error",
      handleError
    );

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateTime
      );

      audio.removeEventListener(
        "loadedmetadata",
        updateDuration
      );

      audio.removeEventListener(
        "durationchange",
        updateDuration
      );

      audio.removeEventListener(
        "play",
        handlePlay
      );

      audio.removeEventListener(
        "pause",
        handlePause
      );

      audio.removeEventListener(
        "error",
        handleError
      );
    };
  }, []);

  // --------------------------------------------------
  // Volume
  // --------------------------------------------------

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  // --------------------------------------------------
  // USER PLAY / PAUSE
  // --------------------------------------------------

  const togglePlay = async () => {
    const audio = audioRef.current;

    // ------------------------------------------------
    // User is pausing their local player.
    // This does NOT change the backend radio state.
    // Admin controls remain authoritative.
    // ------------------------------------------------
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    // ------------------------------------------------
    // User is starting/resuming playback.
    //
    // IMPORTANT:
    // Do NOT simply call audio.play() here.
    //
    // The audio element may contain the position from the
    // moment the page was first loaded. If the backend radio
    // has continued playing for another 10 seconds, that
    // position is stale.
    //
    // Fetch the authoritative radio state first. The backend's
    // startedAt is then used by calculatePosition() to determine
    // where the live song is NOW.
    // ------------------------------------------------
    userHasStartedRef.current = true;

    try {
      const state = await syncWithRadio({
        autoplay: true,
        reason: "user-play-authoritative-sync",
      });

      // The backend is paused/offline. Do not force local playback.
      if (!state?.isRunning || state?.paused) {
        setPlaying(false);

        console.log(
          "⏸️ Radio is not currently playing. Local player remains paused."
        );

        return;
      }

      // syncWithRadio/loadSong normally starts the audio when
      // autoplay is allowed. This fallback handles the case where
      // the source did not change and play() still needs to be called.
      if (audio.paused) {
        await audio.play();
      }

      setPlaying(true);

      console.log(
        "▶️ User started synchronized radio at:",
        audio.currentTime
      );
    } catch (error) {
      console.error(
        "❌ Unable to synchronize/play radio:",
        error
      );

      setPlaying(false);
    }
  };

  // --------------------------------------------------
  // Seek
  // --------------------------------------------------

  const seek = (time) => {
    if (!Number.isFinite(time)) {
      return;
    }

    setAudioPosition(time);
  };

  // --------------------------------------------------
  // Backend controls
  // --------------------------------------------------

  const nextSong = () => {
    console.warn(
      "nextSong is controlled by the backend/admin."
    );
  };

  const previousSong = () => {
    console.warn(
      "previousSong is controlled by the backend/admin."
    );
  };

  // --------------------------------------------------
  // Like
  // --------------------------------------------------

  const toggleLike = () => {
    setCurrentSong((previous) =>
      previous
        ? {
            ...previous,
            liked: !previous.liked,
          }
        : previous
    );
  };

  // --------------------------------------------------
  // Format time
  // --------------------------------------------------

  const formatTime = (time) => {
    if (
      !Number.isFinite(time) ||
      time < 0
    ) {
      return "0:00";
    }

    const minutes =
      Math.floor(time / 60);

    const seconds =
      Math.floor(time % 60);

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  // --------------------------------------------------
  // Cleanup audio
  // --------------------------------------------------

  useEffect(() => {
    return () => {
      const audio = audioRef.current;

      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        audioRef,

        currentSong,

        playing,

        currentTime,

        duration,

        volume,

        setVolume,

        togglePlay,

        seek,

        nextSong,

        previousSong,

        toggleLike,

        formatTime,

        loading,

        radioState,

        syncWithRadio,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioPlayerContext);
}