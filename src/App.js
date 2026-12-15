import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TodoList from "./pages/TodoList";
import Settings from "./pages/Settings";

function Private({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}

function Guest({ children }) {
  const { user } = useApp();
  return user ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Private><TodoList /></Private>} />
          <Route path="/parametres" element={<Private><Settings /></Private>} />
          <Route path="/login" element={<Guest><Login /></Guest>} />
          <Route path="/register" element={<Guest><Register /></Guest>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
