
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const err = login(email, password);

    if (err) setError(err);
    else navigate("/");
  };

  return (
    <div className="max-w-sm mx-auto px-4 pt-10">
      <h2 className="text-xl font-bold mb-4">Connexion</h2>

      <form onSubmit={submit} className="space-y-3">

        {/* Email */}
        <label className="input input-bordered flex items-center gap-2">
          <FaEnvelope className="text-gray-500" />

          <input
            type="email"
            className="grow"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="input input-bordered flex items-center gap-2">
          <FaLock className="text-gray-500" />

          <input
            type={show ? "text" : "password"}
            className="grow"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            aria-label="Afficher ou masquer le mot de passe"
            onClick={() => setShow(!show)}
            className="text-gray-500"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </label>
        {error && (
          <div role="alert" className="alert alert-error text-sm py-2">
            {error}
          </div>
        )}

        <button className="btn btn-primary w-full">
          Se connecter
        </button>
      </form>

      <p className="text-center text-sm font-semibold mt-5">
        Pas de compte ?{" "}
        <Link to="/register" className="link">
          Inscrivez-vous
        </Link>
      </p>
    </div>
  );
}
