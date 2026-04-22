import { useState } from "react";
import type { Config, ScoreMap } from "../types";
import { ref, set } from "firebase/database";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";



interface Props {
  config: Config;
  scores: ScoreMap;
  setScores: React.Dispatch<React.SetStateAction<ScoreMap>>;
}


export default function Scoring({ config, scores, setScores }: Props) {
    const navigate = useNavigate();
  const [judge, setJudge] = useState(config.judges[0]);
  const [round, setRound] = useState(1);

  const criteria = config.criteriaPerRound[round] || [];

  const updateScore = (p: string, c: string, val: number) => {
  const key = `${p}-${judge}-${round}-${c}`;
  set(ref(db, "scores/" + key), val);
};

  const getScore = (p: string, c: string) => {
    return scores[`${p}-${judge}-${round}-${c}`] || "";
  };

  return (
    <div className="mt-6 bg-white p-4 rounded-xl shadow border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Scoring</h2>

      {/* CONTROLS FIXED */}
      <div className="flex gap-4 mb-4">
        <select
          value={judge}
          onChange={(e) => setJudge(e.target.value)}
          className="border border-gray-300 p-2 rounded-md"
        >
          {config.judges.map((j) => (
            <option key={j}>{j}</option>
          ))}
        </select>

        <select
          value={round}
          onChange={(e) => setRound(Number(e.target.value))}
          className="border border-gray-300 p-2 rounded-md"
        >
          {[...Array(config.rounds)].map((_, i) => (
            <option key={i} value={i + 1}>
              Round {i + 1}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE FIXED */}
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">Participant</th>
            {criteria.length > 0 ? (
              criteria.map((c, i) => (
                <th key={i} className="p-3 text-left">
                  {c || `Aspect ${i + 1}`}
                </th>
              ))
            ) : (
              <th>No Criteria</th>
            )}
          </tr>
        </thead>

        <tbody>
          {config.participants.map((p) => (
            <tr key={p} className="hover:bg-gray-50">
              <td className="border-t p-3 font-medium">{p}</td>

              {criteria.map((c, i) => (
                <td key={i} className="border-t p-2">
                  <input
                    type="number"
                    value={getScore(p, c)}
                    onChange={(e) =>
                      updateScore(p, c, Math.max(0, Math.min(10, Number(e.target.value))))
                    }
                    className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}