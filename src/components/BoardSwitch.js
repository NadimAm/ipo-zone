"use client"

import { useEffect, useState } from "react"

export default function NavbarToggle() {
  const [board, setBoard] = useState("mainboard")
 

  useEffect(() => {
    
    const saved = localStorage.getItem("board")
    if (saved === "all" || saved === "mainboard") {
      setBoard(saved)
    }
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("board")
    if (saved === "all" || saved === "mainboard") {
      setBoard(saved)
    }
  
    const handleBoardChange = () => {
      const newBoard = localStorage.getItem("board")
      if (newBoard === "all" || newBoard === "mainboard") {
        setBoard(newBoard)
      }
    }
  
    window.addEventListener("board-changed", handleBoardChange)
    return () => window.removeEventListener("board-changed", handleBoardChange)
  }, [])



  const isMainboard = board === "mainboard"

  const toggleBoard = () => {
    const newBoard = isMainboard ? "all" : "mainboard"
    setBoard(newBoard)
    localStorage.setItem("board", newBoard)

    // notify pages
    window.dispatchEvent(new Event("board-changed"))
  }

  return (
    <button
      onClick={toggleBoard}
      className={`relative inline-flex items-center h-8 rounded-full w-16 transition-colors duration-300 focus:outline-none ${
        isMainboard ? "bg-gray-400" : "bg-gray-600"
      }`}
    >
      <span
        className={`inline-block w-6 h-6 transform bg-white rounded-full shadow-md transition-transform duration-300 ${
          isMainboard ? "translate-x-1" : "translate-x-9"
        }`}
      />
    </button>
  )
}
