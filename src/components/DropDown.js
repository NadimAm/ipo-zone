"use client";
import { supabase } from "@/app/lib/SupaBaseClient";
import { useState, useEffect, useRef } from "react";

export default function DropDown({ user }) {
  const [dropDown, setDropDown] = useState(false);
  const menuRef = useRef(null);

  // ✅ Handle outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setDropDown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Logout function
  const handleLogout = async () => {
    const {error} = await supabase.auth.signOut()
    localStorage.removeItem("watchlist"); // clear watchlist
    window.location.reload(); // refresh app state
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Hamburger button */}
      <button
        onClick={() => setDropDown(!dropDown)}
        className="flex flex-col justify-between w-8 h-6 focus:outline-none cursor-pointer"
      >
        <span className="block w-8 h-1 bg-white rounded"></span>
        <span className="block w-8 h-1 bg-white rounded"></span>
        <span className="block w-8 h-1 bg-white rounded"></span>
      </button>

      {/* Dropdown menu */}
      {dropDown && (
        <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 z-50">
          {user ? (
            <div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
              >
                Logout
              </button>

              {/* PAN Card button */}
              <button
                
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
              ><a href="/pan">
                PAN Card</a>
              </button>
            </div>
          ) : (
            <a
              href="/login"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Login
            </a>
          )}
        </div>
      )}
    </div>
  );
}
