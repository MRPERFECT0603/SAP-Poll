import { Routes, Route } from "react-router-dom";
import Setup from "./components/Setup";
import Scoring from "./components/Scoring";
import Leaderboard from "./components/Leaderboard";
import { useState } from "react";
import type { Config, ScoreMap } from "./types";
import { useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "./firebase";

function App() {
  const [config, setConfig] = useState<Config | null>(null);
  const [scores, setScores] = useState<ScoreMap>({});
  useEffect(() => {
    const scoresRef = ref(db, "scores");

    onValue(scoresRef, (snapshot) => {
      const data = snapshot.val() || {};
      setScores(data);
    });
  }, []);


  return (
    <Routes>
      <Route path="/" element={<Setup setConfig={setConfig} />} />

      {config && (
        <>
          <Route
            path="/score"
            element={<Scoring config={config} scores={scores} setScores={setScores} />}
          />

          <Route
            path="/leaderboard"
            element={<Leaderboard config={config} scores={scores} />}
          />
        </>
      )}
    </Routes>
  );
}

export default App;