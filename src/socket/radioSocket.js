import { io } from "socket.io-client";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL ||
  "http://10.22.103.218:5000";

// Keep separate connections for student and admin.
// This prevents an admin-token socket from accidentally reusing
// a student-token socket (or vice versa).
const sockets = {
  student: null,
  admin: null,
};

function getToken(role = "student") {
  const key =
    role === "admin"
      ? "admin-token"
      : "token";

  return localStorage.getItem(key);
}

export function connectRadioSocket(
  role = "student"
) {
  const token = getToken(role);

  if (!token) {
    console.warn(
      `⚠️ No ${role} JWT. Radio socket not connected.`
    );
    return null;
  }

  const existing = sockets[role];

  if (existing?.connected) {
    return existing;
  }

  // Clean up an old disconnected instance.
  if (existing) {
    existing.removeAllListeners();
    existing.disconnect();
    sockets[role] = null;
  }

  const socket = io(SOCKET_URL, {
    auth: {
      token,
    },

    transports: ["websocket", "polling"],

    // Socket.IO handles connection health internally.
    // We deliberately do NOT add REST polling here.
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  });

  socket.on("connect", () => {
    console.log(
      `🟢 ${role} radio socket connected:`,
      socket.id
    );
  });

  socket.on("connect_error", (error) => {
    console.error(
      `❌ ${role} radio socket error:`,
      error.message
    );
  });

  socket.on("disconnect", (reason) => {
    console.warn(
      `🔴 ${role} radio socket disconnected:`,
      reason
    );
  });

  sockets[role] = socket;

  return socket;
}

export function disconnectRadioSocket(
  role = "student"
) {
  const socket = sockets[role];

  if (!socket) {
    return;
  }

  socket.removeAllListeners();
  socket.disconnect();

  sockets[role] = null;
}

// Optional helper if a component needs the current connection.
export function getRadioSocket(
  role = "student"
) {
  return sockets[role] || null;
}