import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(/*"http://localhost:3000/auth/register"*/"https://taskflow-backend-bxco.onrender.com/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0B1E] px-4">
      <form
        onSubmit={handleRegister}
        className="
          w-full max-w-md
          bg-white/5 backdrop-blur-xl
          border border-white/10
          rounded-2xl p-10
          shadow-[0_25px_50px_rgba(0,0,0,0.6)]
          text-white
        "
      >
       
        <h2 className="text-3xl font-extrabold text-center mb-2">
          Join <span className="text-purple-400">TaskFlow</span>
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Create your account to get started 🚀
        </p>

        {/* NAME */}
        <div className="mb-5">
          <label className="block text-sm text-gray-300 mb-1">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="
              w-full px-4 py-3 rounded-lg
              bg-black/40
              border border-white/10
              text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-purple-500
            "
          />
        </div>

        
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
              bg-black/40
              border border-white/10
              text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-purple-500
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
              bg-black/40
              border border-white/10
              text-white placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-purple-500
            "
          />
        </div>

       
        <button
          type="submit"
          className="
            w-full py-3 rounded-xl
            bg-purple-600 hover:bg-purple-700
            text-white font-semibold text-lg
            transition duration-300
            shadow-lg
          "
        >
          Create Account
        </button>

        
        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};
export default RegistrationForm;
