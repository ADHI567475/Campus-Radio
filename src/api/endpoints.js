const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    VERIFY: "/auth/verify",
    ME: "/auth/me",
  },

  SONGS: {
    LIST: "/songs",
    UPLOAD: "/songs/upload",
    DETAILS: (id) => `/songs/${id}`,
    UPDATE: (id) => `/songs/${id}`,
    DELETE: (id) => `/songs/${id}`,
  },

  PLAYLISTS: {
    CREATE: "/playlists",
    DETAILS: (id) => `/playlists/${id}`,
    ADD_SONG: (id) => `/playlists/${id}/songs`,
    REMOVE_SONG: (playlistId, songId) =>
      `/playlists/${playlistId}/songs/${songId}`,
    REORDER: (id) => `/playlists/${id}/reorder`,
    ACTIVATE: (id) => `/playlists/${id}/activate`,
  },

  RADIO: {
    STATE: "/radio/state",
    START: "/radio/start",
    PAUSE: "/radio/pause",
    RESUME: "/radio/resume",
    NEXT: "/radio/next",
    PREVIOUS: "/radio/previous",
  },

  TALKING: {
    START: "/talking/start",
    STOP: "/talking/stop",
    STATE: "/talking/state",
  },

  LIVEKIT: {
    TOKEN: "/livekit/token",
  },
};

export default ENDPOINTS;