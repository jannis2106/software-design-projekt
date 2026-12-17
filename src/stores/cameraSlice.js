export const createCameraSlice = (set) => ({
  cameraPosition: { x: 0, y: 0 },
  updateCameraPosition: (pos) => set(() => ({ cameraPosition: pos })),
});
