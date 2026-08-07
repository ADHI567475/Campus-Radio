import api from "../api/axios";
import ENDPOINTS from "../api/endpoints";

const songService = {

  // Get all songs
  async getSongs(params = {}) {
    const response = await api.get(
      ENDPOINTS.SONGS.LIST,
      {
        params,
      }
    );

    return response.data;
  },

  // Get one song
  async getSong(id) {
    const response = await api.get(
      ENDPOINTS.SONGS.DETAILS(id)
    );

    return response.data;
  },

  // Upload new song
  async uploadSong(formData) {
    const data = new FormData();

    data.append("file", formData.audio);

    data.append(
      "language",
      formData.language || "English"
    );

    const response = await api.post(
      ENDPOINTS.SONGS.UPLOAD,
      data,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  // Update song
  async updateSong(id, body) {
    const response = await api.patch(
      ENDPOINTS.SONGS.UPDATE(id),
      body
    );

    return response.data;
  },

  // Delete song
  async deleteSong(id) {
    const response = await api.delete(
      ENDPOINTS.SONGS.DELETE(id)
    );

    return response.data;
  },

};

export default songService;