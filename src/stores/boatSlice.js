export const createBoatSlice = (set) => ({
  boatPosition: { x: 350, y: 350 },
  updateBoatPosition: (pos) => set(() => ({ boatPosition: pos })),
});
