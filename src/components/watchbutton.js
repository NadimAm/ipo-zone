"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/app/lib/SupaBaseClient";
import { addToWatchlist, removeFromWatchlist } from "@/app/lib/watchlist";
import { Heart } from "lucide-react";

export default function WatchButton({ ipo, onRemove, watchlist }) {
  const [inWatchlist, setInWatchlist] = useState(false);
  const [text, setText] = useState("Add to Watchlist");
  const [loading, setLoading] = useState(false);

  // ✅ Check if IPO is in watchlist (localStorage first)
  useEffect(() => {
    const list = watchlist ?? JSON.parse(localStorage.getItem("watchlist") || "[]");
    const exists = list.some(
      w => w.ipo_name?.trim().toLowerCase() === ipo.COMPANY?.trim().toLowerCase()
    );

    setInWatchlist(exists);
    setText(exists ? "Added to Watchlist" : "Add to Watchlist");
  }, [watchlist, ipo.COMPANY]);

  // ✅ Toggle watchlist status
  const handleToggle = async (e) => {
    e.stopPropagation();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setText("Please log in");
      setLoading(false);
      return;
    }

    // Read current watchlist from localStorage
    const currentList = JSON.parse(localStorage.getItem("watchlist") || "[]");

    if (inWatchlist) {
      // Remove instantly
      setInWatchlist(false);
      setText("Add to Watchlist");
      onRemove && onRemove(ipo.COMPANY);

      // Update localStorage
      const newList = currentList.filter(
        w => w.ipo_name?.trim().toLowerCase() !== ipo.COMPANY?.trim().toLowerCase()
      );
      localStorage.setItem("watchlist", JSON.stringify(newList));

      // Sync with Supabase
      const res = await removeFromWatchlist(ipo.COMPANY);
      if (res.error) console.error("Error removing:", res.error);

    } else {
      // Add instantly
      setInWatchlist(true);
      setText("Added to Watchlist");

      // Update localStorage
      const newList = [...currentList, { ipo_name: ipo.COMPANY }];
      localStorage.setItem("watchlist", JSON.stringify(newList));

      // Sync with Supabase
      const res = await addToWatchlist(ipo.COMPANY);
      if (res.error) console.error("Error adding:", res.error);
    }

    setLoading(false);
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
    >
      <Heart
        size={24}
        fill={inWatchlist ? "currentColor" : "none"} 
        className={`transition-colors duration-200 ${inWatchlist ? "text-red-500" : "text-gray-400"}`}
      />
      <span className="text-sm font-medium">{text}</span>
    </button>
  );
}
