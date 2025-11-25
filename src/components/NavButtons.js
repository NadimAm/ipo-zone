import Link from "next/link"



export default function NavButtons() {
  return (
    <div className="md:hidden flex mt-16  gap-5 justify-center p-5 flex-wrap">
        <button className="bg-blue-500 text-white p-2 rounded-sm shadow-2xl"><Link href={"/"}>Home</Link></button>
        <button className="bg-blue-500 text-white p-2 rounded-sm shadow-2xl"><Link href={"/upcoming"}>Upcoming</Link></button>
        <button className="bg-blue-500 text-white p-2 rounded-sm shadow-2xl"><Link href={"/ongoing"}>Ongoing</Link></button>
        <button className="bg-blue-500 text-white p-2 rounded-sm shadow-2xl"><Link href={"/allotted"}>Allotted</Link></button>
        <button className="bg-blue-500 text-white p-2 rounded-sm shadow-2xl"><Link href={"/watchlist"}>Watchlist</Link></button>
        
    </div>
  )
}
