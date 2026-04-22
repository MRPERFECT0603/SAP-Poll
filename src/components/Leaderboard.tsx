import type { Config, ScoreMap } from "../types";

interface Props {
  config: Config;
  scores: ScoreMap;
}

export default function Leaderboard({ config, scores }: Props) {
  const totals: Record<string, number> = {};

  config.participants.forEach((p) => (totals[p] = 0));

  Object.entries(scores).forEach(([key, val]) => {
    const participant = key.split("-")[0];
    totals[participant] += val;
  });

  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  return (
    <div className="mt-6 bg-white p-4 rounded-xl shadow border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Leaderboard</h2>

      {sorted.map(([name, score], i) => (
        <div
          key={name}
          className="flex justify-between border-b border-gray-200 py-2"
        >
          <span className="font-medium text-gray-700">
            {i + 1}. {name}
          </span>
          <span className="text-blue-600 font-semibold">{score}</span>
        </div>
      ))}
    </div>
  );
}