"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/SupaBaseClient";
import PanCardPage from "@/components/PanRender";
import { useRouter } from "next/navigation";

export default function PanWrapper() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setUser(data.session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    fetchUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  // 🔹 Handle redirect inside useEffect, not inline in render
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  if (loading) return <p className="text-center mt-16">Loading...</p>;

  // If no user, don't render anything (redirect will happen)
  if (!user) return null;

  return <PanCardPage user={user} />;
}
