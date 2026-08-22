import api from "../api/axios";
import ENDPOINTS from "../api/endpoints";

export async function getTalkingState() {
  const response = await api.get(
    ENDPOINTS.TALKING.STATE
  );

  return response.data;
}

export async function startTalking() {
  const response = await api.post(
    ENDPOINTS.TALKING.START
  );

  return response.data;
}

export async function stopTalking() {
  const response = await api.post(
    ENDPOINTS.TALKING.STOP
  );

  return response.data;
}

export async function getLiveKitToken() {
  const response = await api.get(
    ENDPOINTS.LIVEKIT.TOKEN
  );

  return response.data;
}