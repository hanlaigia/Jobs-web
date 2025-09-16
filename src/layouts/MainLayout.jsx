import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container-app py-6">
          <Outlet />
        </div>
      </main>
      <footer className="border-t">
        <div className="container-app py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} React Jobs
        </div>
      </footer>
      <ToastContainer position="top-right" autoClose={1800} />
    </div>
  );
}
