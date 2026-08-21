import api from "../api/axios";
import ENDPOINTS from "../api/endpoints";

// ----------------------------------------
// Get current radio state
// ----------------------------------------
export async function getRadioState() {
  const response = await api.get(
    ENDPOINTS.RADIO.STATE
  );

  return response.data;
}

// ----------------------------------------
// Start radio
// Admin / RJ only
// ----------------------------------------
export async function startBroadcast() {
  const response = await api.post(
    ENDPOINTS.RADIO.START
  );

  return response.data;
}

// ----------------------------------------
// Pause radio
// Admin / RJ only
// ----------------------------------------
export async function pauseBroadcast() {
  const response = await api.post(
    ENDPOINTS.RADIO.PAUSE
  );

  return response.data;
}

// ----------------------------------------
// Resume radio
// Admin / RJ only
// ----------------------------------------
export async function resumeBroadcast() {
  const response = await api.post(
    ENDPOINTS.RADIO.RESUME
  );

  return response.data;
}

// ----------------------------------------
// Next song
// Admin / RJ only
// ----------------------------------------
export async function nextSong() {
  const response = await api.post(
    ENDPOINTS.RADIO.NEXT
  );

  return response.data;
}

// ----------------------------------------
// Previous song
// Admin / RJ only
// ----------------------------------------
export async function previousSong() {
  const response = await api.post(
    ENDPOINTS.RADIO.PREVIOUS
  );

  return response.data;
}