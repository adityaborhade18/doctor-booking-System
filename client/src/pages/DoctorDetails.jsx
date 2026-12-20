import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DoctorDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => { 
    api.get(`/doctors/${id}`)
      .then(r => setDoctor(r.data.doctor))
      .catch(e => setMessage(e.response?.data?.message || "Doctor not found"));
  }, [id]);


  async function book(e) {
    e.preventDefault();
    setMessage("");
    try { 
      await api.post("/appointments", { doctorId: id, appointmentDate: date, timeSlot, reason });
     setMessage("Appointment request submitted.");
   }
    catch (e) 
    { 
      setMessage(e.response?.data?.message || "Booking failed"); 
    }
  }


  if (!doctor) 
    
  return <main className="max-w-3xl mx-auto p-6">{message || "Loading doctor..."}</main>;
  return <main className="max-w-3xl mx-auto p-6">
    <section className="bg-white border rounded-2xl p-6">
    <p className="text-teal-700 font-semibold">{doctor.specialization}</p>
    <h1 className="text-3xl font-bold mt-1">Dr. {doctor.user.name}</h1>
    <p className="text-slate-500 mt-2">{doctor.qualification} · {doctor.experience} years experience</p>
    <p className="mt-2">{doctor.about}</p>
    <p className="mt-2">{doctor.clinicName} {doctor.city} · ₹{doctor.consultationFee}</p>
    <h2 className="font-bold mt-6 mb-2">Weekly availability</h2>

    {doctor.availability.map((a,i)=><p key={i} className="text-sm">{a.day}: {a.startTime} – {a.endTime}</p>)}
    {user?.role === "patient" ? <form onSubmit={book} className="mt-6 border-t pt-5 space-y-3"><h2 className="font-bold text-xl">Request an appointment</h2><label className="block text-sm">Date<input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)} required /></label><label className="block text-sm">Time (24-hour format)<input type="time" value={timeSlot} onChange={e=>setTimeSlot(e.target.value)} required /></label><label className="block text-sm">Reason for visit<textarea value={reason} onChange={e=>setReason(e.target.value)} maxLength="500" /></label><button className="bg-teal-700 text-white rounded-lg px-5 py-2">Book appointment</button></form> : <p className="mt-5 text-sm text-slate-500">Login as a patient to request an appointment.</p>}
    {message && <p className="mt-3 text-sm text-teal-700">{message}</p>}

  </section>
  </main>;
}
