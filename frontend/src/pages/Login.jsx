import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import bgImage from "../assets/netflix-bg.jpg";
import logo from "../assets/netflix-logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/browse");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-md bg-black/75 text-white rounded-md px-8 py-10">
        <img src={logo} alt="Netflix" className="h-10 mb-6" />
        <h1 className="text-3xl font-bold mb-6">Sign In</h1>

        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="bg-zinc-800 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-zinc-800 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="mt-2 bg-red-600 hover:bg-red-700 transition-colors rounded py-3 font-semibold"
          >
            Sign In
          </button>
        </form>

        <p className="text-sm text-zinc-300 mt-6">
          New to Netflix?{" "}
          <Link to="/signup" className="text-white font-semibold hover:underline">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
}
