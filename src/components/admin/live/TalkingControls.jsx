import {
  Mic,
  MicOff,
} from "lucide-react";

import { Room } from "livekit-client";

import PrimaryButton from "../common/PrimaryButton";

import useTalking from "../../../hooks/useTalking";

import {
  getLiveKitToken,
} from "../../../services/talkingService";

const LIVEKIT_URL =
  "wss://campus-live-radio-wnp25mea.livekit.cloud";

let talkRoom = null;

export default function TalkingControls() {
  const {
    status,
    startTalking,
    stopTalking,
  } = useTalking();

  const handleStartTalking =
    async () => {
      try {
        await startTalking();

        const tokenResponse =
          await getLiveKitToken();

        const token =
          tokenResponse?.data?.token;

        if (!token) {
          throw new Error(
            "No LiveKit token received."
          );
        }

        talkRoom = new Room();

        await talkRoom.connect(
          LIVEKIT_URL,
          token
        );

        console.log(
          "🎙 Connected to LiveKit"
        );

        await talkRoom.localParticipant
          .setMicrophoneEnabled(true);

        console.log(
          "🎤 Microphone published"
        );
      } catch (error) {
        console.error(
          "Start Talking Error:",
          error
        );
      }
    };

  const handleStopTalking =
    async () => {
      try {
        await stopTalking();

        if (talkRoom) {
          talkRoom.disconnect();
          talkRoom = null;
        }

        console.log(
          "🔴 LiveKit disconnected"
        );
      } catch (error) {
        console.error(
          "Stop Talking Error:",
          error
        );
      }
    };

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">

      <PrimaryButton
        onClick={handleStartTalking}
      >
        <Mic size={18} />

        <span className="ml-2">
          Start Talking
        </span>
      </PrimaryButton>

      <PrimaryButton
        onClick={handleStopTalking}
      >
        <MicOff size={18} />

        <span className="ml-2">
          Stop Talking
        </span>
      </PrimaryButton>

      <div className="col-span-full rounded-xl border border-white/10 bg-white/5 p-4">

        <span className="text-zinc-300">
          Status:
        </span>

        <span
          className={`ml-2 font-semibold ${
            status?.isTalking
              ? "text-green-400"
              : "text-zinc-400"
          }`}
        >
          {status?.isTalking
            ? "LIVE TALKING"
            : "IDLE"}
        </span>

      </div>

    </div>
  );
}