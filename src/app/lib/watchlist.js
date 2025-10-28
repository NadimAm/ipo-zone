import { supabase } from "./SupaBaseClient";

// Add IPO to watchlist
export async function addToWatchlist(ipoName) {
  const result = await supabase.auth.getUser();
  const user = result?.data?.user;

  if (!user) {
    return { error: "Login to add to Watchlist" };
  }

  // Check if IPO already exists
  const { data: existing, error: selectError } = await supabase
    .from("watchlist")
    .select("id")
    .eq("user_id", user.id)
    .eq("ipo_name", ipoName);

  if (selectError) {
    return { error: selectError.message };
  }

  if (existing && existing.length > 0) {
    return { error: "IPO already added" };
  }

  const { data: ipoData, error: ipoError } = await supabase
    .from("ipos")
    .select("id")
    .eq("COMPANY", ipoName)
    .limit(1)
    .single();

    if (ipoError) {
    console.warn("IPO not found in ipos table:", ipoError.message);
  }


  const ipo_id = ipoData?.id ?? null;

  // Insert IPO
  const { error: insertError } = await supabase.from("watchlist").insert([
    { user_id: user.id, ipo_name: ipoName ,ipo_id },
  ]);

  if (insertError) {
    return { error: insertError.message };
  }

  return { success: "IPO added to Watchlist" };
}

// Get watchlist
export async function getWatchlist() {
  const result = await supabase.auth.getUser();
  const user = result?.data?.user;

  if (!user) return [];

  const { data, error } = await supabase
    .from("watchlist")
    .select(`id, ipo_name,ipo_id,ipos:ipos!inner(*)`).eq("user_id", user.id)
    .order("created_at", { ascending: false }); // removed order by created_st

  if (error) {
    console.error("Error fetching watchlist:", error.message);
    return [];
  }

  return data.map((w)=>({...w.ipos,watchlist_id:w.id,ipo_name:w.ipo_name}))
}

// Remove IPO from watchlist
export async function removeFromWatchlist(ipoName) {
  const result = await supabase.auth.getUser();
  const user = result?.data?.user;

  if (!user) {
    return { error: "You must be logged in to remove IPOs from watchlist." };
  }

  const { error } = await supabase
    .from("watchlist")
    .delete()
    .eq("user_id", user.id)
    .eq("ipo_name", ipoName);

  if (error) {
    return { error: error.message };
  }

  return { success: "IPO removed from your watchlist!" };
}
