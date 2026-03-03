import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen w-full text-white">
      <img
        src="https://i.pinimg.com/1200x/3f/ef/1a/3fef1ae7291bfd21bbcf415652a65466.jpg"
        alt="background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
          <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">
        
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-purple-400">⚡</span>
              <h1 className="text-2xl font-bold tracking-wide">TaskFlow</h1>
            </div>

        
            <div className="flex gap-4">
              <button
                onClick={() => navigate("/login")}
                className="px-6 py-2 rounded-full border border-purple-500/60 text-white hover:bg-purple-600/20 transition"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/register")}
                className="px-6 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition"
              >
                Sign Up
              </button>
            </div>
          </div>
        </nav>

        <div className="pt-32 flex flex-col items-center text-center px-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Take Control of Your <br />
            <span className="text-purple-400">Tasks & Projects</span>
          </h2>

          <p className="text-gray-300 mt-6 max-w-2xl">
            Secure role-based task management for Admins and Users.
          </p>

   
          <div className="flex gap-6 mt-10">
            <button
              onClick={() => navigate("/register")}
              className="bg-purple-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-purple-700 transition"
            >
              Get Started Free
            </button>

            <button
              onClick={() => navigate("/login")}
              className="border border-gray-500 px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition"
            >
              Login
            </button>
          </div>
        </div>

        <footer className="text-center text-gray-400 py-8 mt-24 border-t border-white/10">
          © {new Date().getFullYear()} TaskFlow
        </footer>
      </div>
    </section>
  );
};

export default Home;
