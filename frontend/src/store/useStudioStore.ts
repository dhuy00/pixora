import { create } from "zustand";

export type StudioTool =
  | "pencil"
  | "eraser"
  | "fill"
  | "eyedropper"
  | "line"
  | "rect"
  | "circle";

export interface StudioState {
  width: number;
  height: number;
  activeTool: StudioTool;
  primaryColor: string;
  brushSize: number;
  zoom: number;
  setTool: (tool: StudioTool) => void;
  setPrimaryColor: (color: string) => void;
  setBrushSize: (size: number) => void;
  setZoom: (zoom: number) => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  width: 32,
  height: 32,
  activeTool: "pencil",
  primaryColor: "#3cffd0",
  brushSize: 1,
  zoom: 1,
  setTool: (activeTool) => set({ activeTool }),
  setPrimaryColor: (primaryColor) => set({ primaryColor }),
  setBrushSize: (brushSize) => set({ brushSize }),
  setZoom: (zoom) => set({ zoom }),
}));
