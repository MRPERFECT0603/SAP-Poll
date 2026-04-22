import { useState } from "react";
import type { Config } from "../types";
import { ref, set } from "firebase/database";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

interface Props {
  setConfig: (config: Config) => void;
}

export default function Setup({ setConfig }: Props) {
  const navigate = useNavigate();
  const [rounds, setRounds] = useState(1);
  const [participants, setParticipants] = useState<string[]>([""]);
  const [judges, setJudges] = useState<string[]>([""]);
  const [criteriaPerRound, setCriteriaPerRound] = useState<Record<number, string[]>>({
    1: [""],
  });

  const updateList = (list: string[], setList: any, i: number, val: string) => {
    const updated = [...list];
    updated[i] = val;
    setList(updated);
  };

  const updateCriteria = (round: number, index: number, value: string) => {
    const updated = { ...criteriaPerRound };
    updated[round][index] = value;
    setCriteriaPerRound(updated);
  };

  const addCriteria = (round: number) => {
    setCriteriaPerRound(prev => ({
      ...prev,
      [round]: [...(prev[round] || []), ""],
    }));
  };

  const handleRoundsChange = (val: number) => {
    setRounds(val);
    const updated: Record<number, string[]> = {};
    for (let i = 1; i <= val; i++) {
      updated[i] = criteriaPerRound[i] || [""];
    }
    setCriteriaPerRound(updated);
  };

  const handleSubmit = async () => {
  const cleaned: Record<number, string[]> = {};

  Object.keys(criteriaPerRound).forEach((r) => {
    cleaned[Number(r)] = criteriaPerRound[Number(r)].filter(Boolean);
  });

  const configData = {
    rounds,
    participants: participants.filter(Boolean),
    judges: judges.filter(Boolean),
    criteriaPerRound: cleaned,
  };

  await set(ref(db, "config"), configData);

  // 🔥 NAVIGATE AFTER SAVE
  navigate("/score");
};

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow border">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Setup Scorecard</h2>

      <input
        type="number"
        value={rounds}
        onChange={(e) => handleRoundsChange(Number(e.target.value))}
        className="w-full border p-2 mb-4 rounded"
        placeholder="Rounds"
      />

      <h3 className="font-medium">Participants</h3>
      {participants.map((p, i) => (
        <input
          key={i}
          value={p}
          onChange={(e) => updateList(participants, setParticipants, i, e.target.value)}
          className="w-full border p-2 mt-1 rounded"
        />
      ))}
      <button onClick={() => setParticipants([...participants, ""])} className="text-blue-600 mt-2">
        + Add Participant
      </button>

      <h3 className="font-medium mt-4">Judges</h3>
      {judges.map((j, i) => (
        <input
          key={i}
          value={j}
          onChange={(e) => updateList(judges, setJudges, i, e.target.value)}
          className="w-full border p-2 mt-1 rounded"
        />
      ))}
      <button onClick={() => setJudges([...judges, ""])} className="text-blue-600 mt-2">
        + Add Judge
      </button>

      <h3 className="font-medium mt-4">Criteria per Round</h3>
      {Object.keys(criteriaPerRound).map((r) => (
        <div key={r} className="border p-3 mt-2 rounded">
          <h4 className="font-medium text-gray-700">Round {r}</h4>

          {criteriaPerRound[Number(r)].map((c, i) => (
            <input
              key={i}
              value={c}
              onChange={(e) => updateCriteria(Number(r), i, e.target.value)}
              className="w-full border p-2 mt-1 rounded"
              placeholder={`Criteria ${i + 1}`}
            />
          ))}

          <button onClick={() => addCriteria(Number(r))} className="text-blue-600 mt-2">
            + Add Criteria
          </button>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 mt-4 rounded"
      >
        Start Scoring
      </button>
    </div>
  );
}