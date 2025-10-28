// checkButton.jsx
import { useState } from "react";

export default function IpoCheckButton({ uid, ipo }) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleCheckAllotment = async () => {
    if (!uid) return; // Don't send request if uid is null
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/check_allotments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid, ipo_name: ipo?.COMPANY }), // Use COMPANY, not Name
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || "Something went wrong");
      }
     
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err.message);
      alert(err.message);
    } finally {
      setLoading(false);
      window.location.reload()
    }
  };



  // Disable if not allotted, loading, or uid not ready
  const disabled = loading || !uid;  // || !isAllotted 

  return (
    <div className="flex flex-col items-center">
      <button
        disabled={disabled}
        onClick={handleCheckAllotment}
        className={`mt-4 w-32 h-10 rounded-sm font-semibold shadow-sm
          ${!disabled
            ? "bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
      >
        {loading ? "Checking..." : "Check"}
      </button>
    </div>
  );
}
