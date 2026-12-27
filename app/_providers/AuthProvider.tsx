"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/_utils/supabase/client";
import type { Profile } from "@/_types/profile";
import {
  clearGuestSearchHistory,
  getGuestSearchHistory,
} from "@/_utils/searchHistory";

type AuthContextType = {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
  initialUser: User | null;
  initialProfile: Profile | null;
};

export default function AuthProvider({
  children,
  initialUser,
  initialProfile,
}: AuthProviderProps) {
  const [supabase] = useState(() => createClient());

  const [user, setUser] = useState<User | null>(initialUser);
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [isLoading, setIsLoading] = useState(false);

  const currentUserIdRef = useRef<string | null>(initialUser?.id ?? null);
  const isSyncingHistoryRef = useRef(false);

  const refreshProfile = useCallback(async () => {
    const userId = user?.id;

    if (!userId) {
      setProfile(null);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("name, phone, gender, national_id, wallet_balance_toman")
      .eq("id", userId)
      .maybeSingle();

    if (currentUserIdRef.current !== userId) return;

    if (error) {
      console.error("Failed to fetch user profile:", error.message);
      return;
    }

    setProfile(data);
  }, [supabase, user?.id]);

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async (userId: string) => {
      const { data, error } = await supabase
        .from("profiles")
        .select("name, phone, gender, national_id, wallet_balance_toman")
        .eq("id", userId)
        .maybeSingle();

      if (!isMounted || currentUserIdRef.current !== userId) return;

      if (error) {
        console.error("Failed to fetch user profile:", error.message);
        return;
      }

      setProfile(data);
    };

    const syncGuestSearchHistory = async (userId: string) => {
      if (isSyncingHistoryRef.current) return;

      const history = getGuestSearchHistory();

      if (!history.length) return;

      isSyncingHistoryRef.current = true;

      try {
        const rows = history.map((item) => ({
          user_id: userId,
          flight_type: item.flightType,
          from_city: item.from,
          to_city: item.to,
        }));

        const { error } = await supabase.from("search_history").insert(rows);
        if (error) throw error;
        clearGuestSearchHistory();
        window.dispatchEvent(new Event("search-history-updated"));
      } catch (error) {
        console.error("Failed to sync guest search history:", error);
      } finally {
        isSyncingHistoryRef.current = false;
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const nextUser = session?.user ?? null;

      if (event === "SIGNED_OUT") {
        currentUserIdRef.current = null;
        setUser(null);
        setProfile(null);
        setIsLoading(false);
        return;
      }

      if (event === "INITIAL_SESSION") {
        currentUserIdRef.current = nextUser?.id ?? null;
        setUser(nextUser);
        if (!nextUser) {
          setProfile(null);
        } else {
          if (nextUser.id !== initialUser?.id) {
            setProfile(null);
            setTimeout(() => {
              void loadProfile(nextUser.id);
            }, 0);
          }
          setTimeout(() => {
            void syncGuestSearchHistory(nextUser.id);
          }, 0);
        }

        setIsLoading(false);
        return;
      }

      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        currentUserIdRef.current = nextUser?.id ?? null;
        setUser(nextUser);

        if (!nextUser) {
          setProfile(null);
        } else {
          setProfile(null);
          setTimeout(() => {
            void loadProfile(nextUser.id);
          }, 0);
          setTimeout(() => {
            void syncGuestSearchHistory(nextUser.id);
          }, 0);
        }
      }

      if (event === "TOKEN_REFRESHED" && nextUser) {
        setUser(nextUser);
      }

      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase, initialUser?.id]);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        isAuthenticated: Boolean(user),
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
