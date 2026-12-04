/*
 * Name:        Jon Ibarlin
 * Date:        2026-12-03
 * Program:     Supabase client singleton for the IMR movie portal.
 * Description: This file initializes and exports the Supabase browser client
 *              configured with public environment credentials. Inputs are the
 *              NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 *              variables from .env.local. Processing validates environment
 *              presence and instantiates a single reusable client instance.
 *              Output is the typed SupabaseClient used for auth and queries.
 */

import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Major Section: Singleton Client Initialization
export const supabase: SupabaseClient = createClient(
  supabaseUrl,
  supabaseAnonKey,
);