import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session, User } from "@supabase/supabase-js";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      if (event === "SIGNED_IN" && session?.user) {
        // Supabase also fires SIGNED_IN when an existing session is restored on page
        // load or tab focus. Log only once per real sign-in (last_sign_in_at changes
        // only on an actual login), so the audit log has no duplicate rows.
        const key = `ct_login_logged:${session.user.id}:${session.user.last_sign_in_at ?? ""}`;
        let already = false;
        try { already = localStorage.getItem(key) === "1"; } catch { /* storage unavailable */ }
        if (!already) {
          try { localStorage.setItem(key, "1"); } catch { /* storage unavailable */ }
          // server ignores this for non-admins; recorded in the protected audit log
          setTimeout(() => { supabase.rpc("log_session_event" as any, { _event: "login" }).then(() => {}); }, 0);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    // Signing out only ends this session; Super Admin ownership lives on the server.
    try { await supabase.rpc("log_session_event" as any, { _event: "logout" }); } catch { /* ignore */ }
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
