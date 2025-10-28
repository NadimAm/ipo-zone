// import { supabase } from "@/app/lib/SupaBaseClient";

// export async function GET() {
//   try {
//     // Fetch IPOs from Supabase
//     const { data: ipos, error } = await supabase
//       .from("ipos")
//       .select("*")
//       .order("Listing", { ascending: false });

//     if (error) {
//       console.error("Supabase fetch error:", error);
//       return new Response(JSON.stringify({ error: "Failed to fetch IPOs" }), {
//         status: 500,
//       });
//     }

//     const now = new Date();

//     // Map IPOs and determine status
//     const updatedData = ipos.map((ipo) => {
//       let status = "Upcoming";

//       const openDate = ipo.Open ? new Date(ipo.Open) : null;
//       const closeDate = ipo.Close ? new Date(ipo.Close) : null;
//       const boADtDate = ipo.BoADt ? new Date(ipo.BoADt) : null;

//       if (!openDate || !closeDate) {
//         status = "Upcoming";
//       } else {
//         const closeStart = new Date(closeDate);
//         closeStart.setHours(10, 0, 0, 0);

//         const closeEnd = new Date(closeDate);
//         closeEnd.setHours(17, 0, 0, 0);

//         const afterCloseNextDayMorning = new Date(closeEnd);
//         afterCloseNextDayMorning.setDate(afterCloseNextDayMorning.getDate() + 1);
//         afterCloseNextDayMorning.setHours(5, 0, 0, 0);

//         const allotmentConfirmed = new Date(boADtDate);
//         allotmentConfirmed.setDate(allotmentConfirmed.getDate() + 1);
//         allotmentConfirmed.setHours(5, 0, 0, 0);

//         if (now < openDate) status = "Upcoming";
//         else if (now >= openDate && now < closeStart) status = "Open";
//         else if (now >= closeStart && now <= closeEnd) status = "Closing Today";
//         else if (now > closeEnd && now < afterCloseNextDayMorning) status = "Closed";
//         else if (now >= afterCloseNextDayMorning && now < allotmentConfirmed)
//           status = "Allotment will be updated soon";
//         else if (now >= allotmentConfirmed) status = "Allotted";
//       }

//       return {
//         ...ipo,
//         Status: status,
//         Type: determineIPOType(ipo),
//       };
//     });

//     const statusOrder = {
//       "Upcoming": 1,
//       "Open": 2,
//       "Closing Today": 3,
//       "Closed": 4,
//       "Allotment will be updated soon": 5,
//       "Allotted": 6,
//     };

//     const sortedData = updatedData.sort((a,b)=>{
//       return (statusOrder[a.Status] || 999) - (statusOrder[b.Status]|| 999)
//     })

//     // Determine Mainboard or SME
//     function determineIPOType(ipo) {
//       if (
//         ipo.ExchangePlatform === "SME" ||
//         (ipo.COMPANY && ipo.COMPANY.toLowerCase().includes("sme")) ||
//         ipo.SECURITYTYPE === "SME"
//       ) {
//         return "SME";
//       }
//       return "Mainboard";
//     }

//     return new Response(JSON.stringify(sortedData), {
//       status: 200,
//       headers: { "Content-Type": "application/json" },
//     });
//   } catch (err) {
//     console.error("API error:", err);
//     return new Response(JSON.stringify({ error: "Server error" }), {
//       status: 500,
//     });
//   }
// }


export default function route() {
  return (
    <div>hello</div>
  )
}
