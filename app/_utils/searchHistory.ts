import { createClient } from "@/_utils/supabase/client";

export type SearchHistoryItem = {
  id: string;
  flightType: "domestic" | "international";
  from: string;
  to: string;
};

const STORAGE_KEY = "bilito-search-history";
const MAX_HISTORY_ITEMS = 25;

function isSearchHistoryItem(value: unknown): value is SearchHistoryItem {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Record<string, unknown>;

  return (
    (item.flightType === "domestic" || item.flightType === "international") &&
    typeof item.from === "string" &&
    item.from.trim().length > 0 &&
    typeof item.to === "string" &&
    item.to.trim().length > 0
  );
}

export function getGuestSearchHistory(): SearchHistoryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed) || !parsed.every(isSearchHistoryItem)) {
      const normalized = Array.isArray(parsed)
        ? parsed.filter(isSearchHistoryItem).map((item) => ({
            ...item,
            id: item.id || crypto.randomUUID(),
          }))
        : [];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }

    const normalized = parsed.map((item) => ({
      ...item,
      id: item.id || crypto.randomUUID(),
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));

    return normalized;
  } catch {
    clearGuestSearchHistory();
    return [];
  }
}

export function addGuestSearchHistory(item: Omit<SearchHistoryItem, "id">) {
  if (typeof window === "undefined") return;

  try {
    const history = getGuestSearchHistory();
    const lastItem = history.at(-1);

    if (
      lastItem &&
      lastItem.flightType === item.flightType &&
      lastItem.from === item.from &&
      lastItem.to === item.to
    ) {
      return;
    }

    const updatedHistory = [
      ...history,
      { ...item, id: crypto.randomUUID() },
    ].slice(-MAX_HISTORY_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error("Failed to save guest search history:", error);
  }
}

export function removeGuestSearchHistory(id: string) {
  const history = getGuestSearchHistory().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function clearGuestSearchHistory() {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export async function getUserSearchHistory(
  userId: string,
): Promise<SearchHistoryItem[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("search_history")
    .select("id, flight_type, from_city, to_city")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(MAX_HISTORY_ITEMS);

  if (error) throw error;

  return data.map((item) => ({
    id: item.id,
    flightType: item.flight_type,
    from: item.from_city,
    to: item.to_city,
  }));
}

export async function removeUserSearchHistory(userId: string, id: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("search_history")
    .delete()
    .eq("user_id", userId)
    .eq("id", id);

  if (error) throw error;
}

export async function clearUserSearchHistory(userId: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("search_history")
    .delete()
    .eq("user_id", userId);

  if (error) throw error;
}
