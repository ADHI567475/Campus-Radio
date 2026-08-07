import { useState } from "react";

import SongsHeader from "../components/admin/songs/SongsHeader";
import SongsToolbar from "../components/admin/songs/SongsToolbar";
import SongsTable from "../components/admin/songs/SongsTable";
import UploadSongModal from "../components/admin/songs/UploadSongModal";

export default function AdminSongs() {

  const [showUpload, setShowUpload] = useState(false);

  const handleUpload = (songData) => {
    console.log("Song Data:", songData);

    // Later:
    // await songService.uploadSong(songData);
  };

  return (
    <div className="space-y-8">

      <SongsHeader
        onUpload={() => setShowUpload(true)}
      />

      <SongsToolbar />

      <SongsTable />

      <UploadSongModal
        open={showUpload}
        onClose={() => setShowUpload(false)}
        onUpload={handleUpload}
      />

    </div>
  );
}