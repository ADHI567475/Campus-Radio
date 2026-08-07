import api from "../api/axios";
import { handleRequest } from "../api/apiHandler";

const radioService = {

  getStatus() {
    return handleRequest(() =>
      api.get("/radio/status")
    );
  },

  startBroadcast() {
    return handleRequest(() =>
      api.post("/radio/start")
    );
  },

  stopBroadcast() {
    return handleRequest(() =>
      api.post("/radio/stop")
    );
  },

  pauseBroadcast() {
    return handleRequest(() =>
      api.post("/radio/pause")
    );
  },

  resumeBroadcast() {
    return handleRequest(() =>
      api.post("/radio/resume")
    );
  },

  nextSong() {
    return handleRequest(() =>
      api.post("/radio/next")
    );
  },

  previousSong() {
    return handleRequest(() =>
      api.post("/radio/previous")
    );
  },

};

export default radioService;