import "./App.css";
import Sea from "./components/sea/Sea";
import useGameLoop from "./hooks/useGameLoop";
import useKeyboard from "./hooks/useKeyboard";
import Boat from "./components/boat/Boat";
import updateCamera from "./game/camera";
import { useGameStore } from "./stores/useGameStore";
import updateBoat from "./game/boat";

const DEADZONE = 200;

function App() {
  const boatPos = useGameStore((s) => s.boatPosition);
  const camPos = useGameStore((s) => s.cameraPosition);

  const keys = useKeyboard();

  useGameLoop((dt) => {
    const { boatPosition, cameraPosition } = useGameStore.getState();

    const newBoatPos = updateBoat(boatPosition, keys.current, dt);
    const newCamPos = updateCamera(newBoatPos, cameraPosition, DEADZONE);

    useGameStore.setState({ boatPosition: newBoatPos, cameraPosition: newCamPos });
  });

  const boatScreenPos = { x: boatPos.x - camPos.x, y: boatPos.y - camPos.y };

  return (
    <div className="main">
      <div className="coords">
        <p>
          {Math.round(boatPos.x)} / {Math.round(boatPos.y)}
        </p>
      </div>
      <Boat x={boatScreenPos.x} y={boatScreenPos.y} />
      <Sea camX={camPos.x} camY={camPos.y} />
    </div>
  );
}

export default App;
