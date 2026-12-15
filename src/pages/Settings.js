import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Settings() {
  const { user, updateName, clearTasks } = useApp();
  const [name, setName] = useState(user.name);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const save = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateName(name.trim());
    setSaved(true);
  };

  return (
    <div className="max-w-sm mx-auto px-4 pt-10 space-y-6">
      <h2 className="text-xl font-bold">Paramètres</h2>

      <form onSubmit={save} className="space-y-3">
        <label className="form-control">
          <span className="label-text mb-1">Nom complet</span>
          <input className="input input-bordered" value={name}
            onChange={(e) => { setName(e.target.value); setSaved(false); }} />
        </label>
        <button className="btn btn-primary w-full">Enregistrer</button>
        {saved && <p className="text-success text-sm">Nom mis à jour.</p>}
      </form>

      <div className="space-y-2">
        <p className="font-semibold">Supprimer toutes mes tâches</p>
        {confirmClear ? (
          <div className="flex gap-2">
            <button className="btn btn-error btn-sm" onClick={() => { clearTasks(); setConfirmClear(false); }}>
              Confirmer
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmClear(false)}>Annuler</button>
          </div>
        ) : (
          <button className="btn btn-outline btn-error btn-sm" onClick={() => setConfirmClear(true)}>
            Tout supprimer
          </button>
        )}
      </div>

      <Link to="/" className="link text-sm">Retour à ma To-Do List</Link>
    </div>
  );
}
