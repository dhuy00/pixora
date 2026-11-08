import { create } from "zustand";

export type PlaybackLoopMode = "forward" | "pingpong" | "once";

export interface TimelineState {
  activeFrameIndex: number;
  isPlaying: boolean;
  fps: number;
  loopMode: PlaybackLoopMode;
  onionSkinEnabled: boolean;
  setActiveFrameIndex: (index: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setFps: (fps: number) => void;
  setLoopMode: (mode: PlaybackLoopMode) => void;
  setOnionSkinEnabled: (enabled: boolean) => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  activeFrameIndex: 0,
  isPlaying: false,
  fps: 8,
  loopMode: "forward",
  onionSkinEnabled: false,
  setActiveFrameIndex: (activeFrameIndex) => set({ activeFrameIndex }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setFps: (fps) => set({ fps }),
  setLoopMode: (loopMode) => set({ loopMode }),
  setOnionSkinEnabled: (onionSkinEnabled) => set({ onionSkinEnabled }),
}));
