import { Room } from "livekit-client";

const LIVEKIT_URL =
  "wss://campus-live-radio-wnp25mea.livekit.cloud";

export function createRoom() {
  return new Room({
    adaptiveStream: true,
    dynacast: true,
  });
}

export async function connectRoom(
  token
) {
  const room = createRoom();

  await room.connect(
    LIVEKIT_URL,
    token
  );

  console.log(
    "✅ Connected to LiveKit"
  );

  return room;
}