import { NavLink } from "react-router-dom";

export default function Navbar() {
  const link = ({ isActive }) =>
    `px-3 py-1.5 rounded font-medium transition ${
      isActive ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold text-indigo-700">
          ⚛️ <span>React Jobs</span>
        </div>
        <nav className="flex gap-2">
          <NavLink to="/" end className={link}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={link}>
            Jobs
          </NavLink>
          <NavLink to="/add-job" className={link}>
            Add Job
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
