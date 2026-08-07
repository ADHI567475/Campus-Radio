import { useEffect, useState } from "react";
import radioService from "../services/radioService";

export default function useRadio() {

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshStatus() {
    try {
      const data = await radioService.getStatus();
      setStatus(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshStatus();
  }, []);

  return {
    status,
    loading,
    refreshStatus,

    startBroadcast: radioService.startBroadcast,
    stopBroadcast: radioService.stopBroadcast,
    pauseBroadcast: radioService.pauseBroadcast,
    resumeBroadcast: radioService.resumeBroadcast,
    nextSong: radioService.nextSong,
    previousSong: radioService.previousSong,
  };
}