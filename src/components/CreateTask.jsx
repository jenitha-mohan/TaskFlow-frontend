import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const api = axios.create({
    baseURL: "http://localhost:3000",
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => {
    const loadUsers = async () => {
      const res = await api.get("/auth/users");
      setUsers(res.data.users);
    };
    loadUsers();
  }, []); 

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   await api.post("/tasks", {
  //     title,
  //     priority,
  //     assignedTo: assignedTo || null,
  //   });

  //   navigate("/admin/dashboard");
  // };
  const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMessage(""); 

  try {
    await api.post("/tasks", {
      title,
      priority,
      assignedTo: assignedTo || null,
    });

    navigate("/admin/dashboard");
  } catch (error) {
    setErrorMessage(
      error.response?.data?.message ||
        "Failed to create task"
    );
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0B1E] px-4">
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-md
          bg-white/5 backdrop-blur-xl
          border border-white/10
          rounded-2xl p-10
          shadow-[0_25px_50px_rgba(0,0,0,0.6)]
          text-white
        "
      >
         
  {errorMessage && (
    <div className="mb-4 bg-red-500/20 border border-red-400 text-red-300 p-3 rounded-lg text-center">
      {errorMessage}
    </div>
  )}
       
        <h2 className="text-3xl font-extrabold text-center mb-2">
          Create <span className="text-purple-400">New Task</span>
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Assign tasks to users easily
        </p>

       
        <div className="mb-5">
          <label className="block text-sm text-gray-300 mb-1">
            Task Title
          </label>
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="
              w-full px-4 py-3 rounded-lg
              bg-black/40
              border border-white/10
              text-white
              focus:outline-none focus:ring-2 focus:ring-purple-500
            "
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

    
        <div className="mb-8">
          <label className="block text-sm text-gray-300 mb-1">
            Assign To
          </label>
          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            className="
              w-full px-4 py-3 rounded-lg
              bg-black/40
              border border-white/10
              text-white
              focus:outline-none focus:ring-2 focus:ring-purple-500
            "
          >
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="
            w-full py-3 rounded-xl
            bg-purple-600 hover:bg-purple-700
            font-semibold text-lg
            transition duration-300
            shadow-lg
          "
        >
          Create Task
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/dashboard")}
          className="
            w-full mt-4 py-2 rounded-xl
            border border-white/20
            text-gray-300 hover:bg-white/10
            transition
          "
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
