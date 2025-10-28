"use client";

import { useEffect, useState, useMemo } from "react";
import { useIpoContext } from "../context/IpoContext";
import ExpandedCard from "@/components/Expandedcard";
import IpoCard from "@/components/ipocard";

export default function Allotted() {
  const [selectedIpo, setSelectedIpo] = useState(null);
  const [board, setBoard] = useState("mainboard");
  const { updatedData } = useIpoContext();

  // Load board from localStorage and listen for changes
  const loadBoard = () => {
    const saved = localStorage.getItem("board");
    if (saved === "all" || saved === "mainboard") setBoard(saved);
  };

  useEffect(() => {
    loadBoard();
    window.addEventListener("board-changed", loadBoard);
    return () => window.removeEventListener("board-changed", loadBoard);
  }, []);

  // Memoize allotted IPOs so it updates when updatedData or board changes
  const allotted = useMemo(() => {
    if (!updatedData || updatedData.length === 0) return [];

    return updatedData
      .filter((ipo) => ipo.Status?.toLowerCase() === "allotted")
      .filter((ipo) => {
        const type = ipo.Type?.trim().toLowerCase();
        if (board === "mainboard") return type === "mainboard";
        if (board === "all") return true; // include all IPO types
        return false;
      })
  }, [updatedData, board]);

  // If data is not yet ready, show a friendly message
  if (!updatedData || updatedData.length === 0)
    return <p className="mt-20 text-center text-gray-600">Loading allotted IPOs...</p>;

  if (allotted.length === 0)
    return <p className="mt-20 text-center text-gray-600">No allotted IPOs found for the selected board.</p>;

  return (
    <div className="relative mt-12">
      <div className="flex flex-wrap gap-4 bg-gray-100 p-4 justify-center">
        {allotted.map((ipo) => (
          <IpoCard key={ipo.COMPANY} ipo={ipo} onClick={() => setSelectedIpo(ipo)} />
        ))}
      </div>

      {/* Expanded card modal */}
      <ExpandedCard ipo={selectedIpo} onClose={() => setSelectedIpo(null)} />
    </div>
  );
}
