
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth, useClerk } from "@clerk/react";
import API, { setClerkTokenGetter } from "../../axiosConfig";

const AppAuthContext = createContext(null);

function AppAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isLoaded: clerkLoaded, isSignedIn, getToken } = useAuth();
  const { signOut } = useClerk();
  const [clerkBridgeReady, setClerkBridgeReady] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await API.get("/auth/me");
      setUser(data);
      return data;
    } catch (error) {
      if (error.response?.status === 401) setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!clerkLoaded) return;
    setClerkTokenGetter(getToken);
    setClerkBridgeReady(true);

    refreshUser().catch(() => {});

    return () => setClerkTokenGetter(null);
  }, [clerkLoaded, getToken, isSignedIn, refreshUser]);

  const loginTraditional = useCallback(async (credentials) => {
    const { data } = await API.post("/auth/login", credentials);
    setUser(data.user);
    return data.user;
  }, []);

  const registerTraditional = useCallback(async (payload) => {
    const { data } = await API.post("/auth/register", payload);
    return data;
  }, []);

  const verifyRegistrationOtp = useCallback(async (payload) => {
    const { data } = await API.post("/auth/register/verify-otp", payload);
    setUser(data.user);
    return data.user;
  }, []);

  const resendRegistrationOtp = useCallback(async (email) => {
    const { data } = await API.post("/auth/register/resend-otp", { email });
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await API.post("/auth/logout");
    } catch {
      // Continue with local/provider logout even if the server is unavailable.
    }

    if (isSignedIn) {
      await signOut({ redirectUrl: "/" });
    }

    setUser(null);
  }, [isSignedIn, signOut]);

  const value = useMemo(
    () => ({
      user,
      loading: loading || !clerkLoaded || !clerkBridgeReady,
      isAuthenticated: Boolean(user),
      authProvider: "clerk",
      refreshUser,
      loginTraditional,
      registerTraditional,
      verifyRegistrationOtp,
      resendRegistrationOtp,
      logout,
    }),
    [user, loading, clerkLoaded, clerkBridgeReady, refreshUser, loginTraditional, registerTraditional, verifyRegistrationOtp, resendRegistrationOtp, logout],
  );

  if (!clerkLoaded || !clerkBridgeReady) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", backgroundColor: "var(--bg-main)" }}>
        <span style={{ width: 40, height: 40, border: "4px solid var(--border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin .8s linear infinite" }} />
      </div>
    );
  }

  return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}

export function useAppAuth() {
  const context = useContext(AppAuthContext);
  if (!context) {
    throw new Error("useAppAuth must be used inside AppAuthProvider.");
  }
  return context;
}

export default AppAuthProvider;
