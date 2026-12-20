import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import DoctorDetails from "./pages/DoctorDetails";
import PatientAppointments from "./pages/PatientAppointments";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App(){
 return <AuthProvider><BrowserRouter><Navbar/><Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/login" element={<Auth mode="login"/>}/>
  <Route path="/register" element={<Auth mode="register"/>}/>
  <Route path="/doctors/:id" element={<DoctorDetails/>}/>
  <Route path="/my-appointments" element={<ProtectedRoute roles={["patient"]}><PatientAppointments/></ProtectedRoute>}/>
  <Route path="/doctor-dashboard" element={<ProtectedRoute roles={["doctor"]}><DoctorDashboard/></ProtectedRoute>}/>
  <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard/></ProtectedRoute>}/>
  <Route path="*" element={<main className="p-10 text-center">Page not found</main>}/>
 </Routes></BrowserRouter></AuthProvider>;
}
