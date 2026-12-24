import { useState, useEffect } from "react";
import { getClosestPokemon, POKEMON_MILESTONES } from "./data/pokemonWeights";

const DEFAULT_EXERCISES = [
  { id: 1, name: "Press Banca", sets: [{ kg: 60, reps: 10, done: false }] },
  { id: 2, name: "Sentadilla", sets: [{ kg: 80, reps: 8, done: false }] },
  { id: 3, name: "Peso Muerto", sets: [{ kg: 100, reps: 5, done: false }] }
];

export default function App() {
  const [exercises, setExercises] = useState(() => {
    const saved = localStorage.getItem("javigym_data");
    return saved ? JSON.parse(saved) : DEFAULT_EXERCISES;
  });

  const [newExName, setNewExName] = useState("");
  const [tab, setTab] = useState("workout");

  useEffect(() => {
    localStorage.setItem("javigym_data", JSON.stringify(exercises));
  }, [exercises]);

  const totalVolume = exercises.reduce((acc, ex) => {
    const exVol = ex.sets.reduce((sAcc, set) => {
      return set.done ? sAcc + Number(set.kg) * Number(set.reps) : sAcc;
    }, 0);
    return acc + exVol;
  }, 0);

  const completedSets = exercises.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.done).length,
    0
  );

  const xp = totalVolume;
  const level = Math.floor(xp / 500) + 1;
  const pokemonMatch = getClosestPokemon(totalVolume);

  const addExercise = () => {
    if (!newExName.trim()) return;
    setExercises([
      ...exercises,
      { id: Date.now(), name: newExName, sets: [{ kg: 20, reps: 10, done: false }] }
    ]);
    setNewExName("");
  };

  const addSet = (exId) => {
    setExercises(
      exercises.map((ex) => {
        if (ex.id !== exId) return ex;
        const last = ex.sets[ex.sets.length - 1] || { kg: 20, reps: 10 };
        return {
          ...ex,
          sets: [...ex.sets, { kg: last.kg, reps: last.reps, done: false }]
        };
      })
    );
  };

  const updateSet = (exId, index, field, value) => {
    setExercises(
      exercises.map((ex) => {
        if (ex.id !== exId) return ex;
        const updatedSets = ex.sets.map((s, i) =>
          i === index ? { ...s, [field]: value } : s
        );
        return { ...ex, sets: updatedSets };
      })
    );
  };

  return (
    <div className="app-container">
      {/* Cabecera JAVIGYM */}
      <header className="poke-box header-box">
        <div className="logo-frame">
          <img
            src={`${import.meta.env.BASE_URL}logo-machamp.png`}
            alt="Machamp Logo"
            className="logo-machamp"
          />
        </div>
        <div style={{ flex: 1 }}>
          <h1 className="brand-title">JAVIGYM</h1>
          <p className="slogan">¡ARRIBA Y MUEVE EL CULO, SOLDADO!</p>
          <p className="trainer-level">Rango NV. {level}</p>
          <div className="xp-track">
            <div
              className="xp-fill"
              style={{ width: `${Math.min(100, (xp % 500) / 5)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Comparación Pokémon */}
      <div className="poke-box scale-box">
        <p className="scale-label">VOLUMEN DE HOY: {totalVolume} KG</p>
        <p className="scale-main">
          <span className="scale-icon">{pokemonMatch.icon}</span>
          <span>
            ¡Equivale a levantar a{" "}
            <strong style={{ textTransform: "uppercase" }}>
              {pokemonMatch.name}
            </strong>
            !
          </span>
        </p>
        <p className="scale-desc">{pokemonMatch.desc}</p>
      </div>

      {/* Pestañas */}
      <div className="tabs">
        <button
          onClick={() => setTab("workout")}
          className={`poke-btn ${tab === "workout" ? "primary" : ""}`}
        >
          ENTRENAR
        </button>
        <button
          onClick={() => setTab("badges")}
          className={`poke-btn ${tab === "badges" ? "gold" : ""}`}
        >
          MEDALLAS
        </button>
      </div>

      {tab === "workout" ? (
        <>
          {exercises.map((ex) => (
            <div key={ex.id} className="poke-box">
              <div className="ex-header">
                <h2 className="ex-title">{ex.name}</h2>
                <span className="ex-count">
                  {ex.sets.filter((s) => s.done).length}/{ex.sets.length} OK
                </span>
              </div>

              <div className="set-grid set-head">
                <span>SER</span>
                <span>KG</span>
                <span>REPS</span>
                <span>OK</span>
              </div>

              {ex.sets.map((set, idx) => (
                <div
                  key={idx}
                  className={`set-grid set-row ${set.done ? "completed" : ""}`}
                >
                  <strong>{idx + 1}</strong>
                  <input
                    type="number"
                    className="retro-input"
                    value={set.kg}
                    onChange={(e) => updateSet(ex.id, idx, "kg", e.target.value)}
                  />
                  <input
                    type="number"
                    className="retro-input"
                    value={set.reps}
                    onChange={(e) => updateSet(ex.id, idx, "reps", e.target.value)}
                  />
                  <button
                    onClick={() => updateSet(ex.id, idx, "done", !set.done)}
                    className={`poke-btn ${set.done ? "done" : ""}`}
                  >
                    {set.done ? "✓" : "○"}
                  </button>
                </div>
              ))}

              <button
                onClick={() => addSet(ex.id)}
                className="poke-btn"
                style={{ width: "100%", marginTop: 4 }}
              >
                + AÑADIR SERIE
              </button>
            </div>
          ))}

          <div className="poke-box add-ex-row">
            <input
              type="text"
              className="retro-input"
              placeholder="Nuevo ejercicio..."
              value={newExName}
              onChange={(e) => setNewExName(e.target.value)}
            />
            <button onClick={addExercise} className="poke-btn danger">
              AÑADIR
            </button>
          </div>
        </>
      ) : (
        <div className="poke-box">
          <h2 className="ex-title" style={{ marginBottom: 12 }}>
            MEDALLAS DE COMBATE
          </h2>
          {POKEMON_MILESTONES.map((p) => {
            const unlocked = totalVolume >= p.weight;
            return (
              <div
                key={p.name}
                className={`badge-item ${unlocked ? "unlocked" : "locked"}`}
              >
                <div>
                  <p className="badge-title">
                    {p.icon} {p.name.toUpperCase()} ({p.weight} KG)
                  </p>
                  <p className="badge-desc">{p.desc}</p>
                </div>
                <span className="badge-status">
                  {unlocked ? "OBTENIDA" : "LOCK"}
                </span>
              </div>
            );
          })}
          <p style={{ textAlign: "center", margin: "8px 0 0", fontSize: 18 }}>
            Series completadas: {completedSets}
          </p>
        </div>
      )}
    </div>
  );
}
