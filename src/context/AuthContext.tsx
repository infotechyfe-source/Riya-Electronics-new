"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loginUser: (email: string, password: string) => Promise<any>;
  signupUser: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // ✅ Load session on refresh
  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getUser();

      if (data.user) {
        setUser({
          id: data.user.id,
          name: data.user.email?.split("@")[0] || "User",
          email: data.user.email || "",
        });
      }
    };

    getSession();

    // 🔄 Listen for login/logout
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            name: session.user.email?.split("@")[0] || "User",
            email: session.user.email || "",
          });
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ✅ LOGIN (RETURN FULL RESPONSE)
  const loginUser = async (email: string, password: string) => {
    const res = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (res.error) {
      throw res.error;
    }

    if (!res.data || !res.data.user) {
      throw new Error("User not found or email not verified");
    }

    return res; // ✅ IMPORTANT: return full object
  };

  // ✅ SIGNUP + PROFILE
  const signupUser = async (email: string, password: string) => {
    const res = await supabase.auth.signUp({
      email,
      password,
    });

    if (res.error) {
      throw res.error;
    }

    // ⚠️ If email confirmation ON → user may be null
    if (res.data?.user) {
      const { error: profileError } = await supabase
        .from("profiles")
        .insert([
          {
            id: res.data.user.id,
            role: "user",
          },
        ]);

      if (profileError) {
        throw profileError;
      }
    }

    return res; // ✅ consistent return
  };

  // 🚪 LOGOUT
  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, signupUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};