import { useEffect, useState } from "react";
import api from "../services/api";

export default function PatientAppointments() {
  const [items,setItems] = useState([]);
   const [error,setError] = useState("");
  async function load(){
     try { 
      const r=await api.get("/appointments/my");
       setItems(r.data.appointments); 
      } catch(e){
        setError(e.response?.data?.message||"Could not load appointments");
      }
  }

  useEffect(()=>{
    load();
  },[]);

  async function cancel(id){
    try{
      await api.patch(`/appointments/${id}/cancel`);
      load();
    }catch(e){
      setError(e.response?.data?.message||"Cancellation failed");
    }
  }

  return <main className="max-w-5xl mx-auto p-6"><h1 className="text-2xl font-bold mb-5">My appointments</h1>{error&&<p className="text-red-600 mb-3">{error}</p>}{items.length===0?<p className="bg-white p-6 rounded-xl">You have no appointments yet.</p>:<div className="space-y-3">{items.map(a=><article key={a._id} className="bg-white border rounded-xl p-5 flex flex-wrap justify-between gap-3"><div><h2 className="font-bold">Dr. {a.doctor?.user?.name||"Doctor"}</h2><p className="text-sm text-slate-500">{a.doctor?.specialization}</p><p className="mt-2">{a.appointmentDate} at {a.timeSlot}</p><p className="text-sm capitalize mt-1">Status: <b>{a.status}</b></p></div>{!["cancelled","completed"].includes(a.status)&&<button onClick={()=>cancel(a._id)} className="text-red-600 border border-red-200 rounded-lg px-3 py-2 h-fit">Cancel</button>}</article>)}</div>}</main>;
}
