import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = isSignup ? "signup" : "login";
      const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, form);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto px-8 py-16">
      <h1 className="text-3xl font-bold text-center mb-6">
        {isSignup ? "Create Account" : "Welcome Back"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-zinc-50 p-8 rounded-2xl shadow-md">
        {isSignup && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border"
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-amber-500 text-white py-3 rounded-lg font-semibold hover:bg-amber-600"
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <p className="text-center text-sm text-zinc-600 mt-4">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <button
          onClick={() => setIsSignup(!isSignup)}
          className="text-amber-600 font-medium underline"
        >
          {isSignup ? "Login" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}