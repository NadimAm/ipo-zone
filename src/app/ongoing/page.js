"use client";

import ExpandedCard from "@/components/Expandedcard";
import IpoCard from "@/components/ipocard";
import { useIpoContext } from "@/app/context/IpoContext";
import { useEffect, useState, useMemo } from "react";

export default function UpcomingPage() {
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [board, setBoard] = useState("mainboard");
  const { updatedData } = useIpoContext(); // 🔥 use cached IPO data from context

  // Load saved board selection
  const loadBoard = () => {
    const saved = localStorage.getItem("board");
    if (saved === "all" || saved === "mainboard") {
      setBoard(saved);
    }
  };

  useEffect(() => {
    loadBoard();
    window.addEventListener("board-changed", loadBoard);
    return () => window.removeEventListener("board-changed", loadBoard);
  }, []);

  // 🧠 Memoize filtered data
  const upcoming = useMemo(() => {
    if (!updatedData || updatedData.length === 0) return [];

    return updatedData
      .filter((ipo) => {
        const status = ipo.Status?.toLowerCase();
        return (
          status === "open" ||
          status === "closed" ||
          status === "closing today" ||
          status === "allotment will be updated soon"
        );
      })
      .filter((ipo) => {
      const type = ipo.Type?.trim().toLowerCase();
      if (board === "mainboard") return type === "mainboard";
      if (board === "all") return true; // include all IPO types
      return false; // fallback
    });
  }, [updatedData, board]);

  if (!updatedData || updatedData.length === 0)
    return <p className="mt-25 text-center text-gray-600">Loading Please Wait...</p>;

  if (upcoming.length === 0)
    return <p className="mt-20 text-center text-gray-600">No Upcoming IPOs Found</p>;

  return (
    <div className="relative mt-12">
      <div className="flex flex-wrap bg-gray-100 gap-4 p-4 sm:grid-cols-1 justify-center items-center">
        {upcoming.map((ipo) => (
          <IpoCard key={ipo.COMPANY} ipo={ipo} onClick={() => setSelectedIpo(ipo)} />
        ))}
      </div>

      {/* Global Modal for expanded card */}
      <ExpandedCard ipo={selectedIpo} onClose={() => setSelectedIpo(null)} />
    </div>
  );
}
