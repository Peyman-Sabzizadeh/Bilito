"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/_providers/AuthProvider";
import {
  clearGuestSearchHistory,
  clearUserSearchHistory,
  getGuestSearchHistory,
  getUserSearchHistory,
  removeGuestSearchHistory,
  removeUserSearchHistory,
  type SearchHistoryItem,
} from "@/_utils/searchHistory";

export default function useSearchHistory() {
  const { user } = useAuth();

  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let requestId = 0;

    const loadHistory = async () => {
      const currentRequestId = ++requestId;

      try {
        const data = user
          ? await getUserSearchHistory(user.id)
          : getGuestSearchHistory().reverse();

        if (isMounted && currentRequestId === requestId) {
          setHistory(data);
        }
      } catch (error) {
        console.error("Failed to fetch search history:", error);

        if (isMounted && currentRequestId === requestId) {
          setHistory([]);
        }
      } finally {
        if (isMounted && currentRequestId === requestId) {
          setIsLoading(false);
        }
      }
    };

    void loadHistory();

    const handleHistoryUpdate = () => {
      void loadHistory();
    };

    window.addEventListener("search-history-updated", handleHistoryUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener("search-history-updated", handleHistoryUpdate);
    };
  }, [user]);

  const removeItem = async (id: string) => {
    try {
      if (user) {
        await removeUserSearchHistory(user.id, id);
      } else {
        removeGuestSearchHistory(id);
      }

      setHistory((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Failed to remove search history:", error);
    }
  };

  const clearAll = async () => {
    try {
      if (user) {
        await clearUserSearchHistory(user.id);
      } else {
        clearGuestSearchHistory();
      }

      setHistory([]);
    } catch (error) {
      console.error("Failed to clear search history:", error);
    }
  };

  return { history, isLoading, removeItem, clearAll };
}
