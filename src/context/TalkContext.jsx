import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { Room } from "livekit-client";

import {
  getTalkingState,
  getLiveKitToken,
} from "../services/talkingService";

import {
  connectRadioSocket,
} from "../socket/radioSocket";

import { useAudio } from "./AudioPlayerContext";

const TalkContext = createContext(null);

const LIVEKIT_URL =
  "wss://campus-live-radio-wnp25mea.livekit.cloud";

export function TalkProvider({
  children,
}) {
  const [isTalking, setIsTalking] =
    useState(false);

  const [room, setRoom] =
    useState(null);

  const {
    audioRef,
  } = useAudio();

  const joinLiveTalk =
  async () => {
    try {
      const tokenResponse =
        await getLiveKitToken();

      const token =
        tokenResponse?.data?.token;

      if (!token) {
        throw new Error(
          "No LiveKit token."
        );
      }

      const liveRoom =
        new Room({
          adaptiveStream: true,
          dynacast: true,
        });

      // LISTENER AUDIO
      liveRoom.on(
        "trackSubscribed",
        async (track) => {
          if (track.kind === "audio") {
            console.log(
              "🔊 Audio track subscribed"
            );

            const audioElement =
              track.attach();

            audioElement.autoplay = true;
            audioElement.controls = false;
            audioElement.muted = false;
            audioElement.volume = 1;

            audioElement.setAttribute(
              "data-livekit",
              "true"
            );

            document.body.appendChild(
              audioElement
            );

            try {
              await audioElement.play();

              console.log(
                "🔊 Audio playback started"
              );
            } catch (error) {
              console.error(
                "Audio autoplay blocked:",
                error
              );
            }
          }
        }
      );

      await liveRoom.connect(
        LIVEKIT_URL,
        token
      );

      setRoom(liveRoom);

      console.log(
        "🎙 Connected to LiveKit"
      );

      liveRoom.remoteParticipants.forEach(
        (participant) => {
          participant.trackPublications.forEach(
            async (publication) => {
              const track =
                publication.track;

              if (
                track &&
                track.kind === "audio"
              ) {
                console.log(
                  "🔊 Existing audio track found"
                );

                const audioElement =
                  track.attach();

                audioElement.autoplay = true;
                audioElement.muted = false;
                audioElement.volume = 1;

                audioElement.setAttribute(
                  "data-livekit",
                  "true"
                );

                document.body.appendChild(
                  audioElement
                );

                try {
                  await audioElement.play();

                  console.log(
                    "🔊 Existing audio playing"
                  );
                } catch (error) {
                  console.error(
                    error
                  );
                }
              }
            }
          );
        }
      );
    } catch (error) {
      console.error(
        "LiveKit connect error:",
        error
      );
    }
  };

  const leaveLiveTalk =
  () => {
    if (room) {
      room.disconnect();
    }

    document
      .querySelectorAll(
        "audio[data-livekit]"
      )
      .forEach((audio) =>
        audio.remove()
      );

    setRoom(null);
  };

  useEffect(() => {
    const initialize =
      async () => {
        try {
          const response =
            await getTalkingState();

          if (
            response?.success &&
            response?.data?.isTalking
          ) {
            setIsTalking(true);

            audioRef.current.pause();

            await joinLiveTalk();
          }
        } catch (error) {
          console.error(error);
        }
      };

    initialize();
  }, []);

  useEffect(() => {
    const socket =
      connectRadioSocket();

    if (!socket) return;

    const handleTalkStarted =
      async (payload) => {
        console.log(
          "🎙 talkStarted",
          payload
        );

        setIsTalking(true);

        audioRef.current.pause();

        await joinLiveTalk();
      };

    const handleTalkStopped =
      () => {
        console.log(
          "🔴 talkStopped"
        );

        setIsTalking(false);

        leaveLiveTalk();

        audioRef.current
          .play()
          .catch(() => {});
      };

    socket.on(
      "talkStarted",
      handleTalkStarted
    );

    socket.on(
      "talkStopped",
      handleTalkStopped
    );

    return () => {
      socket.off(
        "talkStarted",
        handleTalkStarted
      );

      socket.off(
        "talkStopped",
        handleTalkStopped
      );
    };
  }, [room]);

  return (
    <TalkContext.Provider
      value={{
        isTalking,
        room,
      }}
    >
      {children}
    </TalkContext.Provider>
  );
}

export function useTalking() {
  return useContext(TalkContext);
}