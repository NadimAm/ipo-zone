
'use client';

import ExpandedCard from '@/components/Expandedcard';
import IpoCard from '@/components/ipocard';
import { useIpoContext } from '../context/IpoContext';


import { useEffect, useState,useMemo } from 'react';


export default function UpcomingPage() {
  
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [board, setBoard] = useState("mainboard")
  const { updatedData } = useIpoContext();


  const loadBoard = () => {
    const saved = localStorage.getItem("board")
    if (saved === "all" || saved === "mainboard") {
      setBoard(saved)
    }
  }



  useEffect(() => {
    loadBoard();
    window.addEventListener("board-changed", loadBoard)
    return ()=> window.removeEventListener("board-changed", loadBoard)
  }, [])


  const upData = useMemo(() => {
      if (!updatedData) return [];
      return updatedData
        .filter((ipo) => ipo.Status?.toLowerCase() === "upcoming")
        .filter((ipo) => {
      const type = ipo.Type?.trim().toLowerCase();
      if (board === "mainboard") return type === "mainboard";
      if (board === "all") return true; // include all IPO types
      return false;
    })}, [updatedData, board]);
  
    if (!updatedData || updatedData.length === 0)
      return <p className="mt-20">Loading Please Wait...</p>;

  return (
    <div className='relative mt-12'>
      {upData.length===0 ? (
      <p className="mt-20 text-center text-lg ">
        No upcoming IPOs available
      </p>
    ) : (
      <div className="flex flex-wrap bg-gray-100 gap-4 p-4 sm:grid-cols-1 justify-center items-center">
        {upData.map((ipo) => (
          <IpoCard key={ipo.COMPANY} ipo={ipo} onClick={() => setSelectedIpo(ipo)} />
        ))}
      </div>)};
      {/* Global Modal for expanded card */}
      <ExpandedCard ipo={selectedIpo} onClose={() => setSelectedIpo(null)} />
    </div>
  );
  }