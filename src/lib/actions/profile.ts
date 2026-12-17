"use server";

import { createClient } from "../supabase/server";
import { cookies } from "next/headers";

export async function getCurrentUserProfile() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching profile: ", error);
    return null;
  }

  return profile;
}
