import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() { 
    try { 
      await logout(); 
      navigate("/"); 
    } catch (e) { 
      alert(e.response?.data?.message || "Logout failed");
     } 
  }


  return <header className="bg-white border-b">
    <nav className="max-w-6xl mx-auto p-4 flex items-center justify-between">
    <Link to="/" className="text-xl font-bold text-teal-700">SmartCare</Link>
    <div className="flex items-center gap-4 text-sm">
      <Link to="/">Find doctors</Link>
      {user?.role === "patient" && <Link to="/my-appointments">My appointments</Link>}
      {user?.role === "doctor" && <Link to="/doctor-dashboard">Doctor dashboard</Link>}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>}
      {user ? <><span className="text-slate-500">Hi, {user.name}</span><button onClick={handleLogout} className="bg-slate-100 px-3 py-2 rounded-lg">Logout</button></> : <><Link to="/login">Login</Link><Link className="bg-teal-700 text-white px-3 py-2 rounded-lg" to="/register">Register</Link></>}
    </div>
  </nav>
  </header>;
}
