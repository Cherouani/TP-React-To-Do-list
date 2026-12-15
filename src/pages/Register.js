
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { FaUser,FaEnvelope,FaLock,FaEye,FaEyeSlash,FaImage} from "react-icons/fa";

const MAX_SIZE = 500 * 1024;

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [photo, setPhoto] = useState(null);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const pickPhoto = (e) => {
    const file = e.target.files[0];

    if (!file) return setPhoto(null);

    if (!/^image\/(jpeg|png|gif)$/.test(file.type)) {
      e.target.value = "";
      return setError(
        "Seuls les fichiers images (jpg, png, gif) sont autorisés."
      );
    }

    if (file.size > MAX_SIZE) {
      e.target.value = "";
      return setError("L'image ne doit pas dépasser 500 Ko.");
    }

    setError("");

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      return setError(
        "Le mot de passe doit contenir au moins 6 caractères."
      );
    }

    const err = register({ ...form, photo });

    if (err) setError(err);
    else navigate("/");
  };

  return (
    <div className="max-w-sm mx-auto px-4 pt-10">

      <h2 className="text-xl font-bold mb-4">
        Inscription
      </h2>

      <form onSubmit={submit} className="space-y-3">

        <label className="input input-bordered flex items-center gap-2">
          <FaUser className="text-gray-500" />

          <input
            name="name"
            className="grow"
            placeholder="Nom complet"
            value={form.name}
            onChange={change}
            required
          />
        </label>

        <label className="input input-bordered flex items-center gap-2">
          <FaEnvelope className="text-gray-500" />

          <input
            name="email"
            type="email"
            className="grow"
            placeholder="Email"
            value={form.email}
            onChange={change}
            required
          />
        </label>

        <label className="input input-bordered flex items-center gap-2">
          <FaLock className="text-gray-500" />

          <input
            name="password"
            type={show ? "text" : "password"}
            className="grow"
            placeholder="Mot de passe"
            value={form.password}
            onChange={change}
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

        <div>
          <label className="flex items-center gap-2 mb-2 text-sm">
            <FaImage className="text-gray-500" />
            Photo de profil
          </label>

          <input
            type="file"
            accept="image/png,image/jpeg,image/gif"
            className="file-input file-input-bordered w-full"
            onChange={pickPhoto}
          />
        </div>

        {photo && (
          <img
            src={photo}
            alt="Aperçu"
            className="w-20 h-20 rounded-full object-cover mx-auto"
          />
        )}

        {error && (
          <div role="alert" className="alert alert-error text-sm py-2">
            {error}
          </div>
        )}

        <button className="btn btn-primary w-full">
          S'inscrire
        </button>

      </form>

      <p className="text-center text-sm font-semibold mt-5">
        Déjà un compte ?{" "}
        <Link to="/login" className="link">
          Connectez-vous
        </Link>
      </p>

    </div>
  );
}
