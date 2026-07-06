import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(/*"http://localhost:3000/auth/login"*/"https://taskflow-backend-bxco.onrender.com/auth/login", {
        email,
        password,
      });

      const { token, role } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      role === "admin"
        ? navigate("/admin/dashboard")
        : navigate("/user/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0B1E] relative overflow-hidden">
      
      
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-black"></div>

      
      <form
        onSubmit={handleLogin}
        className="
          relative z-10
          w-full max-w-md
          bg-white/5 backdrop-blur-xl
          border border-white/10
          rounded-2xl p-10
          shadow-[0_20px_50px_rgba(0,0,0,0.6)]
          text-white
        "
      >
        
        <h2 className="text-3xl font-extrabold text-center mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Login to continue to <span className="text-purple-400">TaskFlow</span>
        </p>

        
        <div className="mb-5">
          <label className="block text-sm text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="
              w-full px-4 py-3 rounded-lg
              bg-black/40 text-white
              border border-white/10
              placeholder-gray-400
              focus:outline-none
              focus:ring-2 focus:ring-purple-500
            "
          />
        </div>

        
        <div className="mb-8">
          <label className="block text-sm text-gray-300 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="
              w-full px-4 py-3 rounded-lg
              bg-black/40 text-white
              border border-white/10
              placeholder-gray-400
              focus:outline-none
              focus:ring-2 focus:ring-purple-500
            "
          />
        </div>

      
        <button
          type="submit"
          className="
            w-full py-3 rounded-xl
            bg-purple-600
            text-white font-semibold text-lg
            hover:bg-purple-700
            transition
            shadow-lg
          "
        >
          Login
        </button>

       
        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-purple-400 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
