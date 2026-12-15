
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp, THEMES } from "../context/AppContext";

import {FaBars, FaMoon,FaSun,FaTimes,FaCog,FaSignOutAlt} from "react-icons/fa";

import { FaListCheck } from "react-icons/fa6";

export default function Navbar() {
  const { user, tasks, theme, setTheme, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-md px-4 sticky top-0 z-30">
        <div className="flex-1 gap-2">
          <button
            className="btn btn-ghost btn-square"
            aria-label="Ouvrir les thèmes"
            onClick={() => setOpen(true)}
          >
            <FaBars className="text-lg" />
          </button>

          <Link to="/" className="font-bold text-lg">
            To-Do App
          </Link>
        </div>

        <div className="flex-none flex items-center gap-2">
          <div className="indicator mr-1" title="Nombre de tâches">
            <span className="indicator-item badge badge-sm badge-primary">
              {tasks.length}
            </span>

            <FaListCheck className="text-xl" />
          </div>
          <button
            className="btn btn-ghost btn-circle"
            aria-label="Basculer clair / sombre"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? (
              <FaSun className="text-xl" />
            ) : (
              <FaMoon className="text-xl" />
            )}
          </button>
          {user && (
            <div className="dropdown dropdown-end">

              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar placeholder"
              >
                {user.photo ? (
                  <div className="w-10 rounded-full">
                    <img src={user.photo} alt={user.name} />
                  </div>
                ) : (
                  <div className="bg-primary text-primary-content w-10 rounded-full">
                    <span>{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                )}
              </div>

              <div
                tabIndex={0}
                className="dropdown-content z-40 mt-3 w-72 p-4 shadow-lg bg-base-100 rounded-box"
              >
                <p className="font-bold mb-3">COMPTE</p>

                <div className="flex items-center gap-3 mb-4">

                  {user.photo && (
                    <img
                      src={user.photo}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  )}

                  <div className="min-w-0">
                    <p className="font-semibold truncate">
                      {user.name}
                    </p>

                    <p className="text-sm opacity-60 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                <ul className="menu p-0">
                  <li>
                    <Link to="/parametres">
                      <FaCog />
                      Paramètres
                    </Link>
                  </li>

                  <li>
                    <button onClick={handleLogout}>
                      <FaSignOutAlt />
                      Déconnexion
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex">

          <aside className="w-64 bg-base-200 p-4 overflow-y-auto shadow-xl">

            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold">Thèmes</h3>

              <button
                className="btn btn-ghost btn-sm"
                aria-label="Fermer"
                onClick={() => setOpen(false)}
              >
                <FaTimes />
              </button>
            </div>

            <ul className="menu p-0 gap-1">
              {THEMES.map((t) => (
                <li key={t}>
                  <button
                    className={`capitalize ${theme === t ? "active" : ""}`}
                    onClick={() => {
                      setTheme(t);
                      setOpen(false);
                    }}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>

          </aside>

          <div
            className="flex-1 bg-black/50"
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </>
  );
}
