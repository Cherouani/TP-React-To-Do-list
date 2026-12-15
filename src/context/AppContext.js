import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export const THEMES = [
  "light", "dark", "cupcake", "bumblebee", "emerald", "corporate",
  "synthwave", "retro", "cyberpunk", "valentine", "halloween", "garden",
  "forest", "aqua", "lofi", "pastel", "fantasy", "wireframe",
];

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    
  }
};

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => read("todo-users", []));
  const [user, setUser] = useState(() => read("todo-session", null));
  const [allTasks, setAllTasks] = useState(() => read("todo-tasks", {}));
  const [theme, setTheme] = useState(() => read("todo-theme", "light"));

  useEffect(() => write("todo-users", users), [users]);
  useEffect(() => write("todo-session", user), [user]);
  useEffect(() => write("todo-tasks", allTasks), [allTasks]);
  useEffect(() => {
    write("todo-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const register = ({ name, email, password, photo }) => {
    const mail = email.trim().toLowerCase();
    if (users.some((u) => u.email === mail)) {
      return "Un compte existe déjà avec cet email.";
    }
    const newUser = { name: name.trim(), email: mail, password, photo };
    setUsers([...users, newUser]);
    setUser({ name: newUser.name, email: mail, photo });
    return null;
  };

  const login = (email, password) => {
    const mail = email.trim().toLowerCase();
    const found = users.find((u) => u.email === mail);
    if (!found) return "Utilisateur non trouvé.";
    if (found.password !== password) return "Mot de passe incorrect.";
    setUser({ name: found.name, email: found.email, photo: found.photo });
    return null;
  };

  const logout = () => setUser(null);

  const updateName = (name) => {
    setUser({ ...user, name });
    setUsers(users.map((u) => (u.email === user.email ? { ...u, name } : u)));
  };

  const tasks = user ? allTasks[user.email] || [] : [];
  const setTasks = (next) =>
    setAllTasks({ ...allTasks, [user.email]: next });

  const addTask = (title, day) =>
    setTasks([
      ...tasks,
      { id: Date.now(), title, day, done: false, createdAt: new Date().toISOString() },
    ]);
  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const clearTasks = () => setTasks([]);

  return (
    <Ctx.Provider
      value={{
        user, theme, setTheme, tasks,
        register, login, logout, updateName,
        addTask, toggleTask, deleteTask, clearTasks,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
