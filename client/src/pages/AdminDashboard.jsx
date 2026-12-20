import { useEffect, useState } from "react";
import api from "../services/api";
export default function AdminDashboard(){

 const [doctors,setDoctors]=useState([]);
 const [counts,setCounts]=useState({});
 const [error,setError]=useState("");

 async function load(){
    try{
        const [d,c]=await Promise.all([api.get("/admin/doctors/pending"),api.get("/admin/overview")]);
        setDoctors(d.data.doctors);
        setCounts(c.data.counts);
    }catch(e)
    {
        setError(e.response?.data?.message||"Admin access failed");
    }}


 useEffect(()=>{
    load();
},[]);

 async function approve(id){
    try{
        await api.patch(`/admin/doctors/${id}/approve`);
        load();
    }catch(e){
        setError(e.response?.data?.message||"Approval failed");
    }}
    
 return <main className="max-w-5xl mx-auto p-6"><h1 className="text-2xl font-bold mb-5">Admin dashboard</h1>{error&&<p className="text-red-600">{error}</p>}<div className="grid grid-cols-3 gap-3 mb-6">{Object.entries(counts).map(([k,v])=><div key={k} className="bg-white border rounded-xl p-4"><p className="text-2xl font-bold">{v}</p><p className="capitalize text-slate-500 text-sm">{k}</p></div>)}</div><h2 className="font-bold text-xl mb-3">Pending doctor approvals</h2>{doctors.length===0?<p className="bg-white p-5 rounded-xl">No pending doctors.</p>:doctors.map(d=><div key={d._id} className="bg-white border rounded-xl p-4 mb-3 flex justify-between items-center gap-3"><div><b>Dr. {d.user?.name}</b><p className="text-sm text-slate-500">{d.specialization} · {d.city}</p></div><button onClick={()=>approve(d._id)} className="bg-teal-700 text-white px-3 py-2 rounded-lg">Approve</button></div>)}</main>;
}
