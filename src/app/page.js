"use client"

import { useEffect, useState } from "react";
import IPOTable from "@/components/table";
import FilterButton from "@/components/FilterButton";




export default function Home() {
  const [filter ,setFilter] = useState("all")

  useEffect(() => {
  const saved = localStorage.getItem("ipoFilter");
  if (saved && saved.trim() !== "") {
    setFilter(saved.toLowerCase()); // normalize
  } else {
    setFilter("all"); // fallback to "all"
  }
}, []);




  return (
    <div  className=" bg-white dark:bg-black transition-colors">
      <div className="mt-4 md:mt-12 "
      ><h3 className="text-5xl font-bold text-center px-2 py-3 text-gray-800 dark:text-gray-100">
       Live IPO Data</h3></div>
        
      <div >
      <FilterButton onFilterChange={setFilter} />  
     <IPOTable filter={filter} />
      
      </div>
    </div>
  );
}