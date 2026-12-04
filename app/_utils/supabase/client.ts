import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/_types/database";
import { supabaseKey, supabaseUrl } from "./config";

export const createClient = () =>
  createBrowserClient<Database>(supabaseUrl, supabaseKey);
