"use client";

import { createContext, useContext, useEffect, useState } from "react";

const IpoContext = createContext();

 export default function IpoProvider({ children }) {
  const [updatedData, setUpdatedData] = useState([]);

  // 🟢 Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("ipoData");
    if (savedData) {
      try {
        setUpdatedData(JSON.parse(savedData));
      } catch (err) {
        console.error("Failed to parse localStorage IPO data:", err);
      }
    }
  }, []);

  // 🔵 Save to localStorage whenever updatedData changes
  useEffect(() => {
    if (updatedData && updatedData.length > 0) {
      localStorage.setItem("ipoData", JSON.stringify(updatedData));
      window.dispatchEvent(new Event("ipo-data-updated"));
    }
  }, [updatedData]);

  return (
    <IpoContext.Provider value={{ updatedData, setUpdatedData }}>
      {children}
    </IpoContext.Provider>
  );
}

export function useIpoContext() {
  return useContext(IpoContext);
}
