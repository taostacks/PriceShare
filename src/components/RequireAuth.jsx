import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useAuthPrompt } from "./AuthPrompt";

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const { showAuthPrompt } = useAuthPrompt();

  useEffect(() => {
    if (!loading && !user) showAuthPrompt({ fallbackPath: "/feed" });
  }, [loading, showAuthPrompt, user]);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        Loading…
      </div>
    );
  }

  return user ? children : null;
}

export default RequireAuth;
