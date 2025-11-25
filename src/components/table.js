"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import EntryOption from "./EntryOption";
import ExpandedCard from "./Expandedcard";
import { formatDateToDayMonth } from "@/utils/sortByDate";
import RefreshPage from "./RefreshPage";
import { supabase } from "@/app/lib/SupaBaseClient";
import { useIpoContext } from "@/app/context/IpoContext";

function determineIPOType(ipo) {
  if (
    ipo.ExchangePlatform === "SME" ||
    (ipo.COMPANY && ipo.COMPANY.toLowerCase().includes("sme")) ||
    ipo.SECURITYTYPE === "SME"
  ) {
    return "SME";
  }
  return "Mainboard";
}

export default function IPOTable({ filter }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [entries, setEntries] = useState(50);
  const [page, setPage] = useState(0);
  const [selectedIpo, setSelectedIpo] = useState(null);
  const scrollRef = useRef(null);
  const { updatedData, setUpdatedData } = useIpoContext();
  const [board, setBoard] = useState("all")



  // Fetch data once on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: ipoData, error } = await supabase
          .from("ipos")
          .select("*")
          .order("Listing", { ascending: false });

        if (error) {
          console.error(error);
          setError("Failed to fetch IPO Data");
        } else {
          setData(ipoData);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch IPO Data");
      }
    };

    fetchData();
  }, []);

  // Compute updatedData with Staitus & Type
  useEffect(() => {
    if (data.length === 0) return;

    const now = new Date();

    const computedData = data.map((ipo) => {
      let status = "Upcoming";
      const openDate = ipo.Open ? new Date(ipo.Open) : null;
      const closeDate = ipo.Close ? new Date(ipo.Close) : null;
      const boADtDate = ipo.BoADt ? new Date(ipo.BoADt) : null;

      if (openDate && closeDate) {
        const closeStart = new Date(closeDate);
        closeStart.setHours(10, 0, 0, 0);

        const closeEnd = new Date(closeDate);
        closeEnd.setHours(17, 0, 0, 0);

        const afterCloseNextDayMorning = new Date(closeEnd);
        afterCloseNextDayMorning.setDate(afterCloseNextDayMorning.getDate() + 1);
        afterCloseNextDayMorning.setHours(5, 0, 0, 0);

        const allotmentConfirmed = boADtDate ? new Date(boADtDate) : null;
        if (allotmentConfirmed) {
          allotmentConfirmed.setDate(allotmentConfirmed.getDate() + 1);
          allotmentConfirmed.setHours(5, 0, 0, 0);
        }

        if (now < openDate) status = "Upcoming";
        else if (now >= openDate && now < closeStart) status = "Open";
        else if (now >= closeStart && now <= closeEnd) status = "Closing Today";
        else if (now > closeEnd && (!afterCloseNextDayMorning || now < afterCloseNextDayMorning))
          status = "Closed";
        else if (
          allotmentConfirmed &&
          now >= afterCloseNextDayMorning &&
          now < allotmentConfirmed
        )
          status = "Allotment will be updated soon";
        else if (allotmentConfirmed && now >= allotmentConfirmed) status = "Allotted";
      }

      return {
        ...ipo,
        Status: status,
        Type: determineIPOType(ipo),
      };
    });

    setUpdatedData(computedData);
  }, [data, setUpdatedData]);

  // Sort updatedData
  const sortedData = useMemo(() => {
    if (!updatedData || updatedData.length === 0) return [];

    const statusOrder = {
      "Upcoming": 1,
      "Open": 2,
      "Closing Today": 3,
      "Closed": 4,
      "Allotment will be updated soon": 5,
      "Allotted": 6,
    };

    return [...updatedData].sort(
      (a, b) => (statusOrder[a.Status] || 999) - (statusOrder[b.Status] || 999)
    );
  }, [updatedData]);


  // Filter & Search
  const filteredData = useMemo(() => {
    const normalizedFilter = filter?.toLowerCase() || "all";
    return sortedData.filter((ipo) => {
      const type = ipo.Type?.toLowerCase();
      const name = ipo.COMPANY?.toLowerCase() || "";

      const matchesType = normalizedFilter === "all" || type === normalizedFilter;
      const matchesSearch = name.includes(search.toLowerCase());
      const matchesBoard = board === "all" ? true : board === "mainboard" ? type === "mainboard" : type === "sme";

      return matchesBoard && matchesType && matchesSearch;
    });
  }, [sortedData, filter, search, board]);

  // Scroll reset
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
  }, [filter]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768 && scrollRef.current) {
        scrollRef.current.scrollLeft = 0;
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setPage(0);
  }, [filter, search, entries]);

  const headers = [
    { key: "COMPANY", label: "Company Name" },
    { key: "GMP", label: "GMP" },
    { key: "Sub", label: "Subscription" },
    { key: "PRICERANGE", label: "Issue Price" },
    { key: "Lot", label: "Equity Lot" },
    { key: "IPOSize", label: "Issue Size" },
    { key: "Open", label: "Open Date" },
    { key: "Close", label: "Close Date" },
    { key: "BoADt", label: "Announcement" },
    { key: "Listing", label: "Listing" },
    { key: "Status", label: "IPO Status" },
    { key: "Type", label: "IPO type" },
  ];

  if (error) return <p className="p-4 text-red-500">{error}</p>;
  if (!updatedData || updatedData.length === 0)
    return <p className="p-4 mt-20">Loading, please wait...</p>;

  const start = page * entries;
  const end = start + entries;
  const visibleRows = filteredData.slice(start, end);

  return(
    <div>
      {/* Search & Controls */}
      <div className="flex items-center justify-between flex-col">
        <div className="flex gap-5 m-5   ">
          <input
            type="text"
            placeholder="🔍 Search IPO..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-60 md:w-80  px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
          />
          </div>
          <div>
          <button
            onClick={() => setSearch(searchInput)}
            className= "m-5 h-10 bg-blue-500 shadow-xl text-white rounded-sm w-30 font-semibold text-xl cursor-pointer hover:opacity-60"
          >
            Search
          </button>
          <button
            onClick={() => {
              setSearch("");
              setSearchInput("");
            }}
            className="h-10 bg-blue-500 shadow-xl text-white rounded-sm w-30 font-semibold text-xl cursor-pointer hover:opacity-60 "
          >
            Clear
          </button>
         
        </div>
        <div className="m-4">
          <RefreshPage /> <EntryOption entries={entries} setEntries={setEntries} />
        </div>
      </div>

      {/* Table */}
      <div
        ref={scrollRef}
        className="w-full overflow-x-auto p-4 "
        style={{ scrollBehavior: "smooth" }}
      >
        <table className="w-full min-w-[1200px] table-auto border-collapse border border-gray-400 text-center">
          <thead>
            <tr>
              {headers.map((header, i) => (
                <th
                  key={i}
                  className={`border border-gray-300 px-2 py-3 bg-blue-100 ${i === 0 ? "sticky left-0 z-30 w-[180px]" : ""
                    }`}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="no-wrap">
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={headers.length} className="py-4">
                  No IPOs found for selected filter.
                </td>
              </tr>
            ) : (
              visibleRows.map((row, i) => {
                const status = row.Status?.trim().toLowerCase();
                let rowbg = "bg-white";

                if (status === "open") rowbg = "bg-green-100";
                else if (status === "closed") rowbg = "bg-red-100";
                else if (status === "upcoming") rowbg = "bg-yellow-100";
                else if (status === "closing today") rowbg = "bg-green-100";
                else if (status === "allotment will be updated soon") rowbg = "bg-red-100";
                else if (status === "allotted") rowbg = "bg-blue-100";

                return (
                  <tr key={i}>
                    {headers.map((header, j) => (
                      <td
                        key={j}
                        className={`border border-gray-400 px-2 py-1 ${rowbg} ${j === 0 ? `sticky left-0 z-20 w-[180px]` : ""
                          }`}
                      >
                        {header.key === "COMPANY" ? (
                          <a
                            className="text-blue-600 hover:underline cursor-pointer"
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setSelectedIpo(row);
                            }}
                          >
                            {row[header.key] || "-"}
                          </a>
                        ) : ["Open", "Close", "BoADt", "Listing"].includes(header.key) ? (
                          formatDateToDayMonth(row[header.key])
                        ) : header.key === "GMP" ? (
                          <span
                            className={
                              parseFloat(row.GMP) > 0
                                ? "text-green-500"
                                : parseFloat(row.GMP) < 0
                                  ? "text-red-500"
                                  : "text-gray-400"
                            }
                          >
                            {row.GMP || "-"}
                          </span>
                        ) : header.key === "PRICERANGE" ? (
                          row["PRICERANGE"] || row["OfferPrice()"] || row["Price"] || "-"
                        ) : (
                          row[header.key] || "-"
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 my-4">
        {page > 0 && (
          <button
            onClick={() => setPage(page - 1)}
            className="px-6 py-2 mb-4 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
          >
            Previous {entries}
          </button>
        )}
        {(page + 1) * entries < filteredData.length && (
          <button
            onClick={() => setPage(page + 1)}
            className="px-6 py-2 mb-4 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition"
          >
            Next {entries}
          </button>
        )}
      </div>

      <ExpandedCard ipo={selectedIpo} onClose={() => setSelectedIpo(null)} />
    </div>
  );
}
