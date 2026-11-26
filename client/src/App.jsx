import { useEffect, useState } from 'react';
import GameMap from './components/GameMap.jsx';

export default function App() {
  const [buildings, setBuildings] = useState(null);
  const [apiStatus, setApiStatus] = useState('checking');
  const [selectedBuilding, setSelectedBuilding] = useState(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'));

    fetch('/api/buildings')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setBuildings(data))
      .catch(() => setBuildings(null));
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-vc-dark text-white">
      <GameMap
        buildings={buildings}
        onSelectBuilding={setSelectedBuilding}
      />

      {/* Top-left HUD header */}
      <aside className="pointer-events-auto absolute top-4 left-4 z-10 w-80 rounded-2xl border border-white/12 bg-[#0F0F0F]/75 p-5 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl tracking-wider text-white">
            LEONIDA <span className="text-vc-pink">MAP</span>
          </h1>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              apiStatus === 'online'
                ? 'bg-emerald-500/20 text-emerald-300'
                : apiStatus === 'offline'
                  ? 'bg-vc-pink/20 text-vc-salmon'
                  : 'bg-white/10 text-white/70'
            }`}
          >
            API: {apiStatus}
          </span>
        </div>

        <p className="mt-2 text-sm text-white/70">
          Zoom in past level 14 to tilt the camera and extrude 3D buildings.
        </p>

        {selectedBuilding ? (
          <div className="mt-4 rounded-xl border border-vc-violet/40 bg-vc-purple/20 p-3">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-xl tracking-wide text-vc-salmon">
                {selectedBuilding.name}
              </h2>
              <button
                onClick={() => setSelectedBuilding(null)}
                className="text-xs text-white/60 hover:text-white"
              >
                Close
              </button>
            </div>
            <p className="mt-1 text-xs text-white/80">
              Height: {selectedBuilding.height}m · District: {selectedBuilding.district}
            </p>
          </div>
        ) : (
          <p className="mt-4 text-xs text-vc-lavender">
            Click any highlighted building on the map to inspect it.
          </p>
        )}
      </aside>
    </div>
  );
}
