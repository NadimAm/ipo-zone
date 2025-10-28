"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/SupaBaseClient";
import { getWatchlist, removeFromWatchlist } from "../lib/watchlist";
import { useRouter } from "next/navigation";
import IpoCard from "@/components/ipocard";
import ExpandedCard from "@/components/Expandedcard";

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState([]);
  const [message, setMessage] = useState("");
  const [userLoggedIn, setUserLoggedIn] = useState(null); // null = loading
  const [loadingWatchlist, setLoadingWatchlist] = useState(true);
  const [selectedIpo, setSelectedIpo] = useState(null);
  const router = useRouter();

  // ✅ Load watchlist (cached + Supabase)
  useEffect(() => {
    const loadData = async () => {
      const cached = localStorage.getItem("watchlist");
      if (cached) {
        try {
          setWatchlist(JSON.parse(cached));
        } catch {
          console.error("Failed to load cached watchlist");
        }
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setUserLoggedIn(false);
        setLoadingWatchlist(false);
        return;
      }

      setUserLoggedIn(true);

      const freshData = await getWatchlist();
      const validData = Array.isArray(freshData) ? freshData : [];
      setWatchlist(validData);
      localStorage.setItem("watchlist", JSON.stringify(validData));
      setLoadingWatchlist(false);
    };

    loadData();
  }, []);

  // ✅ Remove from watchlist
  const handleRemove = async (ipoName) => {
    const res = await removeFromWatchlist(ipoName);
    if (res.error) {
      setMessage(res.error);
    } else {
      setMessage(res.success);
      const updatedWatchlist = watchlist.filter((ipo) => ipo.ipo_name !== ipoName);
      setWatchlist(updatedWatchlist);
      localStorage.setItem("watchlist", JSON.stringify(updatedWatchlist));
      setTimeout(() => setMessage(""), 4000);
    }
  };

  // ✅ Logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    localStorage.removeItem("watchlist");
    if (error) {
      setMessage("Error logging out: " + error.message);
    } else {
      setUserLoggedIn(false);
    }
  };

  // ✅ Loading + login states
  if (userLoggedIn === null) return <p className="p-6">Loading user...</p>;

  if (!userLoggedIn)
    return (
      <div className="p-6 text-center mt-20">
        <p className="text-xl mb-4">Please log in to use your watchlist.</p>
        <button
          onClick={() => router.push("/login")}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-700 text-white rounded-lg"
        >
          Go to Login
        </button>
      </div>
    );

  return (
    <div className="p-6 mt-20">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <button
          onClick={handleLogout}
          className="px-3 py-2 bg-blue-500 hover:bg-blue-700 text-white rounded-lg"
        >
          Logout
        </button>
      </div>

      {message && (
        <p
          className={`mb-4 ${
            message.toLowerCase().includes("removed") ||
            message.toLowerCase().includes("added") ||
            message.toLowerCase().includes("logout")
              ? "text-green-600"
              : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}

      {loadingWatchlist ? (
        <p>Loading watchlist...</p>
      ) : watchlist.length > 0 ? (
        <div>
          <div className="flex flex-wrap bg-gray-100 gap-4 p-4 sm:grid-cols-1 justify-center items-center">
            {watchlist.map((ipo, index) => (
              <IpoCard
                key={ipo.ipo_name || index}
                ipo={ipo}
                watchlist={watchlist}
                onClick={() => setSelectedIpo(ipo)}
                onRemove={handleRemove}
                hideStatus={true}
              />
            ))}
          </div>
          <ExpandedCard ipo={selectedIpo} 
          onClose={() => setSelectedIpo(null)}
          hideCheckButton={true} 
          />
        </div>
      ) : (
        <p>No IPOs saved yet.</p>
      )}
    </div>
  );
}
