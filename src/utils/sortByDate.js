

export default function sortByDate(ipos){
return [...ipos].sort((a,b)=>{
 const dateA = a.Open ? new Date(a.Open) : null
 const dateB = b.Open ? new Date(b.Open) : null

 if(!dateA & !dateB) return 0
 if(!dateA)return 1
 if(!dateB)return -1
 return dateA - dateB
})
}

export function formatDateToDayMonth(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" }); // "Oct"
  return `${day}-${month}`;
}

export function formatDateToDay(dateStr) {
 if (!dateStr) return "-";

  const date = new Date(dateStr);
  if (isNaN(date)) return "-";

  const weekday = date.toLocaleDateString("en-US", { weekday: "short" }); // e.g., "Wed"
  const day = date.getDate(); // day number

  return `${weekday}, ${day}`; // e.g., "Wed, Oct 8"
}

export function MonthYear(dateStr) {
  if (!dateStr) return "-";

  const date = new Date(dateStr);
  if (isNaN(date)) return "-";

  const month = date.toLocaleDateString("en-US", { month: "short" }); // e.g., "Oct"
  const year = date.getFullYear(); // e.g., 2025

  return `${month}-${year}`; // e.g., "Oct-2025"
}