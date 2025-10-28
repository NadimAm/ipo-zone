"use client"

import { useEffect ,useState } from "react"



export default function FilterButton({onFilterChange}) {
    const [filter ,setFilter] = useState("all")
  
     useEffect(()=>{
  const saved =localStorage.getItem("ipoFilter")
  if(saved){setFilter(saved);
    onFilterChange?.(saved);
  }
  },[onFilterChange])
 
 useEffect(() => {
    localStorage.setItem("ipoFilter", filter);
    onFilterChange?.(filter);
  }, [filter, onFilterChange]);

 

  return (
    <div className="flex justify-center mb-4 space-x-4">
        <button onClick={()=>setFilter("all")}
            className={`px-4 py-2 rounded shadow-xl ${
          filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}>All</button>
        <button onClick={()=>setFilter("mainboard")}   className={`shadow-xl px-4 py-2 rounded ${
          filter === "mainboard" ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}>Mainboard</button>
        <button onClick={()=>setFilter("sme")}   className={`shadow-xl px-4 py-2 rounded ${
          filter === "sme" ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}>SME</button>
    </div>
  )
}
