import { create } from "zustand";
import { createPlayerSlice } from "./playerSlice";
import { createBoatSlice } from "./boatSlice";
import { createCameraSlice } from "./cameraSlice";

export const useGameStore = create((...a) => ({
  ...createPlayerSlice(...a),
  ...createBoatSlice(...a),
  ...createCameraSlice(...a),
}));
