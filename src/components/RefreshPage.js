import { useState } from "react";



export default function RefreshPage() {
const [spinning , setSpinnig] = useState(false)

const handleRefresh=()=>{
  if (spinning) return ;
  setSpinnig(true)
  setTimeout(()=>{window.location.reload()},300)
  
}

  return (
    <button
    title="refresh"
    className=" cursor-pointer transition text-2xl"
    onClick={handleRefresh}
    ><span className={`inline-block ${spinning ? "spin-once":""} `}>⚡</span></button>
   
  )
}
