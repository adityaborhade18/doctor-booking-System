import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { 
    api.get("/doctors")
    .then(r => setDoctors(r.data.doctors))
    .catch(e => setError(e.response?.data?.message || "Could not load doctors"));
   }, []);

  const filtered = doctors.filter(d => `${d.user?.name} ${d.specialization} ${d.city}`.toLowerCase().includes(search.toLowerCase()) && (!specialization || d.specialization.toLowerCase().includes(specialization.toLowerCase())));
 
 return <main className="max-w-6xl mx-auto p-6">

    <section className="bg-teal-800 text-white rounded-2xl p-8 md:p-12 mb-8">
      <p className="text-teal-100 mb-2">Healthcare appointments, made simpler</p>
      <h1 className="text-3xl md:text-5xl font-bold max-w-2xl">Find the right doctor and book your visit.</h1>
      <p className="mt-4 text-teal-100">Browse verified doctors and request an appointment online.</p>
    </section>

    <h2 className="text-2xl font-bold mb-4">Find a doctor</h2>

    <div className="grid md:grid-cols-2 gap-3 mb-6">
      <input placeholder="Search name, city or specialty" value={search} onChange={e => setSearch(e.target.value)} />
      <input placeholder="Filter by specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} />
    </div>


    {error && <p className="text-red-600">{error}</p>}
    {filtered.length === 0 ? <p className="text-slate-500 bg-white p-6 rounded-xl">No approved doctors found. Register a doctor account and approve it from the admin account to populate this directory.</p> :
      
      <div className="grid md:grid-cols-3 gap-5">{filtered.map(d => <article key={d._id} className="bg-white border rounded-xl p-5 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-800 grid place-items-center font-bold text-xl">{d.user?.name?.[0]}</div>
        <h3 className="font-bold text-lg mt-3">Dr. {d.user?.name}</h3>
        
        <p className="text-teal-700">{d.specialization}</p>
        <p className="text-sm text-slate-500 mt-2">{d.qualification} · {d.experience} years</p>
        <p className="text-sm mt-1">{d.city} · ₹{d.consultationFee}</p>
        <Link to={`/doctors/${d._id}`} className="inline-block mt-4 bg-teal-700 text-white rounded-lg px-4 py-2 text-sm">View profile</Link>
      </article>)}</div>}

  </main>;
}
