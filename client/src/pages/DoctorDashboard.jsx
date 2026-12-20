import { useEffect, useState } from "react";
import api from "../services/api";


export default function DoctorDashboard(){
 const [items,setItems]=useState([]);
 const [error,setError]=useState("");

 async function load(){
    try{
        const r=await api.get("/appointments/doctor");
        setItems(r.data.appointments);
    }catch(e){
        setError(e.response?.data?.message||"Could not load appointments");
    }}

 useEffect(()=>{
    load();
},[]);

async function update(id,status){
    try{
        await api.patch(`/appointments/${id}/status`,{status});
        load();
    }catch(e){
        setError(e.response?.data?.message||"Update failed");
    }}
    
 return <main className="max-w-5xl mx-auto p-6"><h1 className="text-2xl font-bold mb-5">Doctor dashboard</h1>{error&&<p className="text-red-600">{error}</p>}{items.length===0?<p className="bg-white p-6 rounded-xl">No appointment requests yet.</p>:<div className="space-y-3">{items.map(a=><article key={a._id} className="bg-white border rounded-xl p-5"><div className="flex justify-between flex-wrap gap-3"><div><h2 className="font-bold">{a.patient?.name}</h2><p className="text-sm text-slate-500">{a.patient?.email}</p><p className="mt-2">{a.appointmentDate} at {a.timeSlot}</p><p className="text-sm capitalize">Status: {a.status}</p><p className="text-sm mt-1">{a.reason}</p></div><div className="flex gap-2 flex-wrap h-fit">{a.status==="pending"&&<><button onClick={()=>update(a._id,"confirmed")} className="bg-teal-700 text-white rounded-lg px-3 py-2">Accept</button><button onClick={()=>update(a._id,"rejected")} className="bg-red-50 text-red-700 rounded-lg px-3 py-2">Reject</button></>}{a.status==="confirmed"&&<button onClick={()=>update(a._id,"completed")} className="bg-slate-100 rounded-lg px-3 py-2">Mark completed</button>}</div></div></article>)}</div>}</main>;
}
