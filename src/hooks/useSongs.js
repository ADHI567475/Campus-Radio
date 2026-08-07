import { useEffect, useState } from "react";
import songService from "../services/songService";

export default function useSongs() {

  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSongs = async () => {
    try {
      const data = await songService.getSongs();

      // Adjust this once backend response shape is finalized
      setSongs(data.data || data.songs || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return {
    songs,
    loading,
    refreshSongs: fetchSongs,
    uploadSong: songService.uploadSong,
    updateSong: songService.updateSong,
    deleteSong: songService.deleteSong,
  };
}