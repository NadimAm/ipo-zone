"use client"

import Link from "next/link";
import NavbarToggle from "./BoardSwitch";
import DropDown from "./DropDown";
import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/SupaBaseClient";




export default function Navbar() {
const [user , setUser] = useState()

useEffect(()=>{
  supabase.auth.getUser().then(({data})=>{setUser(data.user)})
  
},[])

  return (
    <nav className=" flex justify-between  px-2 py-2  bg-blue-500 fixed top-0 left-0 right-0 z-40 ">
      <div className="ml-2 text-4xl font-bold text-gray-100 italic  ">IPO-Zone</div>
      <div className="flex items-center gap-5 " >
        <div className="hidden md:flex items-center gap-5">
    
          
        <Link href={'/'} className="text-gray-200 text-xl font-semibold  ">Home</Link>
        <Link href={'/upcoming'} className="text-gray-200 text-xl font-semibold  ">Upcoming</Link>
        <Link href={'/ongoing'} className="text-gray-200 text-xl font-semibold ">Ongoing</Link>
        <Link href={'/allotted'} className="text-gray-200 text-xl font-semibold ">Allotted</Link>
        <Link href={'/watchlist'} className="text-gray-200 text-xl font-semibold ">Watchlist</Link>
      </div>
      
      <NavbarToggle />
      <DropDown user={user}/>
      
      
      </div>
    </nav>

  )
}
