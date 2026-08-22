import React from "react";
import ReactDOM from "react-dom/client";

import AppRoutes from "./routes/AppRoutes";

import { DiscussionProvider } from "./context/DiscussionContext";
import { NewsProvider } from "./context/NewsContext";
import { LiveProvider } from "./context/LiveContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { AudioPlayerProvider } from "./context/AudioPlayerContext";
import { TalkProvider } from "./context/TalkContext";

import { TooltipProvider } from "@/components/ui/tooltip";

import "./styles/theme.css";
import "./styles/animations.css";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <AuthProvider>

      <LiveProvider>

        <DiscussionProvider>

          <NewsProvider>

            <ThemeProvider>

              <TooltipProvider>

                <AudioPlayerProvider>

                  <TalkProvider>

                    <AppRoutes />

                  </TalkProvider>

                </AudioPlayerProvider>

              </TooltipProvider>

            </ThemeProvider>

          </NewsProvider>

        </DiscussionProvider>

      </LiveProvider>

    </AuthProvider>

  </React.StrictMode>
);