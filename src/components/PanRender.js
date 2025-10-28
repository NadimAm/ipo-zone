"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/app/lib/SupaBaseClient";

export default function PanCardPage({ user }) {
  const [panNumbers, setPanNumbers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  const [showDialog, setShowDialog] = useState(false);
  const [newPan, setNewPan] = useState("");

  // Focus input when dialog opens
  useEffect(() => {
    if (showDialog && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showDialog]);

  // Fetch PANs when user changes
  useEffect(() => {
    if (!user) {
      setPanNumbers([]);
      localStorage.removeItem("userPans");
      return;
    }

    const storedPans = localStorage.getItem("userPans");
    if (storedPans) setPanNumbers(JSON.parse(storedPans));

    fetchPans(user.id);
  }, [user]);

  // Fetch PANs from Supabase
  const fetchPans = async (userId) => {
    setLoading(true);
    const { data, error } = await supabase.from("pan").select("*").eq("user_id", userId);
    if (error) setMessage(<span className="text-red-500 mb-2">{error.message}</span>);
    else {
      setPanNumbers(data || []);
      localStorage.setItem("userPans", JSON.stringify(data || []));
    }
    setLoading(false);
  };

  // Add PAN
  const addPan = async () => {
    const panValue = newPan.toUpperCase();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

    // Validate
    if (!panRegex.test(panValue)) {
      setMessage(<span className="text-red-500 mb-2">Invalid PAN format!</span>);
      setShowDialog(false);
      setNewPan("");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    // Check duplicate locally
    if (panNumbers.some((p) => p.pan_number === panValue)) {
      setMessage(<span className="text-red-500 mb-2">PAN already exists!</span>);
      setShowDialog(false);
      setNewPan("");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.from("pan")
        .insert({ user_id: user.id, pan_number: panValue })
        .select();

      if (error) {
        if (error.code === "23505") {
          setMessage(<span className="text-red-500 mb-2">PAN already exists!</span>);
        } else {
          setMessage(<span className="text-red-500 mb-2">{error.message}</span>);
        }
      } else {
        const updatedPans = [...panNumbers, data[0]];
        setPanNumbers(updatedPans);
        localStorage.setItem("userPans", JSON.stringify(updatedPans));
        setMessage(<span className="text-green-500 mb-2">PAN added successfully!</span>);
      }
    } finally {
      setLoading(false);
      setShowDialog(false);
      setNewPan("");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Delete PAN
  const deletePan = async (id) => {
    if (!id) return;
    setLoading(true);
    const { error } = await supabase.from("pan").delete().eq("id", id);
    if (error) setMessage(<span className="text-red-500 mb-2">{error.message}</span>);
    else {
      const updatedPans = panNumbers.filter((p) => p.id !== id);
      setPanNumbers(updatedPans);
      localStorage.setItem("userPans", JSON.stringify(updatedPans));
      setMessage(<span className="text-red-500 mb-2">PAN deleted successfully!</span>);
    }
    setLoading(false);
    setTimeout(() => setMessage(""), 3000);
  };

  // If no user, render nothing (wrapper handles login)
  if (!user) return null;

  return (
    <div className="max-w-md mx-auto mt-16 p-4 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">My PAN Cards</h1>

      {/* Add PAN Button */}
      

      {/* Modal */}
      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 backdrop-blur-sm bg-white/30"></div>
          <div className="bg-white p-6 rounded shadow-md w-80 relative z-10">
            <h2 className="text-xl font-bold mb-4">Add PAN</h2>
            <input
              type="text"
              value={newPan}
              ref={inputRef}
              onChange={(e) => setNewPan(e.target.value.toUpperCase())}
              placeholder="Enter PAN"
              className="w-full p-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowDialog(false);
                  setNewPan("");
                }}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={addPan}
                className="px-4 py-2 rounded bg-blue-500 text-white"
                disabled={loading}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      {message && <div className="mb-2">{message}</div>}

      {/* PAN list */}
      <ul>
        {panNumbers.map((pan) => (
          <li key={pan.id} className="flex flex-col  mb-2">
            <span>{pan.pan_name}</span>
            <div className="flex justify-between items-center mb-2">
            <span>{pan.pan_number}</span>
            <button
              onClick={() => deletePan(pan.id)}
              className="hover:text-xl"
            >
              &#x1F5D1; 
            </button>
            </div>
          </li>
        ))}
      </ul>

      {loading && <p>Loading...</p>}

      <div className="text-center mb-4">
        <button
          onClick={() => setShowDialog(true)}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add PAN
        </button>
      </div>
    </div>
  );
}
