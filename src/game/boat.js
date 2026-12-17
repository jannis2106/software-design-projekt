import getDirection from "./input";

const SPEED = 200; // px pro Sekunde

export default function updateBoat(boatPos, keys, dt) {
  const direction = getDirection(keys);

  if (direction.x === 0 && direction.y === 0) return boatPos;

  return {
    x: boatPos.x + direction.x * SPEED * dt,
    y: boatPos.y + direction.y * SPEED * dt,
  };
}
