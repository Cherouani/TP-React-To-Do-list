import { useState } from "react";
import { useApp } from "../context/AppContext";

const WEEK_START = 0;
const DAY_LABELS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

const startOfWeek = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return addDays(d, -((d.getDay() - WEEK_START + 7) % 7));
};

export default function TodoList() {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();

  const today = new Date();
  const todayKey = toKey(today);

  const [selectedKey, setSelectedKey] = useState(todayKey);
  const [weekStart, setWeekStart] = useState(startOfWeek(today));
  const [stripOpen, setStripOpen] = useState(true);
  const [title, setTitle] = useState("");

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const selectedDate = new Date(`${selectedKey}T00:00:00`);
  const heading =
    selectedKey === todayKey
      ? "Aujourd'hui"
      : selectedDate.toLocaleDateString("fr-FR", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });

  const goToToday = () => {
    setSelectedKey(todayKey);
    setWeekStart(startOfWeek(today));
  };

  const submit = () => {
    const clean = title.trim();
    if (!clean) return;
    addTask(clean, selectedKey); 
    setTitle("");
  };

  const tasksOfDay = tasks.filter((t) => t.day === selectedKey);

  return (
    <div className="max-w-3xl mx-auto p-4">
    
      <div className="flex items-center justify-between mb-2">
        <button
          className="flex items-center gap-2 text-3xl font-bold capitalize"
          onClick={() => setStripOpen(!stripOpen)}
          aria-expanded={stripOpen}
          aria-label="Afficher ou masquer la semaine"
        >
          {heading}
          <span className={`text-lg transition-transform ${stripOpen ? "" : "rotate-180"}`}>
            ⌃
          </span>
        </button>

        <div className="flex items-center gap-1">
          {selectedKey !== todayKey && (
            <button className="btn btn-ghost btn-sm" onClick={goToToday}>
              Aujourd'hui
            </button>
          )}
          <button
            className="btn btn-ghost btn-sm btn-square"
            aria-label="Semaine précédente"
            onClick={() => setWeekStart(addDays(weekStart, -7))}
          >
            ‹
          </button>
          <button
            className="btn btn-ghost btn-sm btn-square"
            aria-label="Semaine suivante"
            onClick={() => setWeekStart(addDays(weekStart, 7))}
          >
            ›
          </button>
        </div>
      </div>

      
      {stripOpen && (
        <div className="flex justify-between gap-1 mb-6 overflow-x-auto py-2">
          {weekDays.map((d) => {
            const key = toKey(d);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;
            const count = tasks.filter((t) => t.day === key).length;

            return (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                aria-pressed={isSelected}
                aria-label={d.toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-full border-2 min-w-[3.25rem] transition-colors ${
                  isSelected
                    ? "border-primary"
                    : "border-transparent hover:bg-base-200"
                }`}
              >
                <span className="text-sm opacity-70">{DAY_LABELS[d.getDay()]}</span>
                <span
                  className={`text-xl font-semibold ${
                    isToday ? "text-primary" : ""
                  }`}
                >
                  {d.getDate()}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    count > 0 ? "bg-primary" : "bg-transparent"
                  }`}
                  title={count > 0 ? `${count} tâche(s)` : ""}
                />
              </button>
            );
          })}
        </div>
      )}

     
      <div className="flex gap-2 mb-4">
        <input
          className="input input-bordered flex-1"
          placeholder={`Nouvelle tâche pour ${
            selectedKey === todayKey ? "aujourd'hui" : "ce jour"
          }`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        <button className="btn btn-primary" onClick={submit}>
          Ajouter
        </button>
      </div>

  
      {tasksOfDay.length === 0 && (
        <p className="opacity-60">Aucune tâche ce jour-là. Ajoutez-en une ci-dessus.</p>
      )}

      {tasksOfDay.map((task) => (
        <div key={task.id} className="card bg-base-100 shadow mb-3">
          <div className="card-body flex-row justify-between items-center p-4">
            <label className="flex items-center gap-3 cursor-pointer flex-1">
              <input
                type="checkbox"
                className="checkbox checkbox-primary"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <div>
                <p className={`font-semibold ${task.done ? "line-through opacity-50" : ""}`}>
                  {task.title}
                </p>
                <p className="text-xs opacity-60">
                  Ajoutée le {new Date(task.createdAt).toLocaleDateString("fr-FR")}
                </p>
              </div>
            </label>
            <button className="btn btn-error btn-sm" onClick={() => deleteTask(task.id)}>
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}