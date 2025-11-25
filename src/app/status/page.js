"use client"

import IpoCheckButton from "@/components/checkButton";
import { useEffect, useState ,Suspense } from "react";
import { supabase } from "../lib/SupaBaseClient";
import { useSearchParams } from "next/navigation";




 function StatusContent() {
    const [uid, setUid] = useState(null);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const ipo = searchParams.get("ipo")

    useEffect(() => {
        const getUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (data?.user) setUid(data.user.id);
        };
        getUser();
    }, []);

    useEffect(() => {

        const fetchResult = async () => {
            if (!uid || !ipo) return;
            const { data: allpans } = await supabase.from("pan").select("pan_number , pan_name").eq("user_id", uid)

            const { data: statusRows } = await supabase.from("status").select("pan_number , status , allotted_shares")
                .eq("UID", uid).eq("ipo_name", ipo);

            const murgedRows = allpans.map((p) => {
                const status = statusRows.find((s) => s.pan_number === p.pan_number)
                return {
                    pan_number: p.pan_number,
                    pan_name: p.pan_name,
                    status: status?.status || "Not Checked",
                    allotted_shares: status?.allotted_shares || "",
                };
            });
            const statusPriority = {
                "Allotted": 1,
                "Not Allotted": 2,
                "Not Applied": 3,
                "Not AAvailable":4
            }
            murgedRows.sort((a, b) => {
                return (statusPriority[a.status] || 5) - (statusPriority[b.status] || 5)
            })

            setRows(murgedRows)
            setLoading(false)
        }
        fetchResult();
    }, [uid, ipo])






    return (
        <div className="mt-20 pb-20">
            <h1 className=" font-bold text-center text-2xl">Allotment Status for {ipo}</h1>
            <div className="flex flex-col items-center">
                <IpoCheckButton uid={uid} ipo={{ COMPANY: ipo, Status: "allotted" }} />
                {rows.map((r) => (
                    <div
                        key={r.pan_number}
                        className="flex justify-between items-center w-full md:w-130 p-5 ml-4 mr-4 mt-4 border-2 border-gray-200"
                    >
                        <div>
                            <div className="font-semibold">{r.pan_name}</div>
                            <div >{r.pan_number}</div>
                        </div>
                        <div className="text-right">
                            <div
                                className={`font-semibold ${r.status.toLowerCase() === "allotted"
                                    ? "text-green-600"
                                    : r.status.toLowerCase() === "not checked"
                                        ? "text-gray-500":
                                        r.status.toLowerCase()=== "not available"
                                        ? "text-yellow-500"
                                        : "text-red-500"
                                    }`}
                            >
                                {r.status}
                            </div>
                            <div className="text-green-600">{r.allotted_shares?`${r.allotted_shares} Shares`:""}</div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default function StatusPage() {
  return (
    <Suspense fallback={<div className="mt-20 text-center">Loading page Please Wait...</div>}>
      <StatusContent />
    </Suspense>
  );
}