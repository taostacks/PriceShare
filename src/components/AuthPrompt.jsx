import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { LogIn, UserPlus, X } from "lucide-react";

const AuthPromptContext = createContext(null);

export function AuthPromptProvider({ children }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const [prompt, setPrompt] = useState(null);

  const showAuthPrompt = useCallback((options = {}) => {
    setPrompt(options);
  }, []);

  const closePrompt = useCallback(() => {
    const fallbackPath = prompt?.fallbackPath;
    setPrompt(null);
    if (fallbackPath) navigate(fallbackPath, { replace: true });
  }, [navigate, prompt]);

  const goToAuthPage = (path) => {
    setPrompt(null);
    navigate(path);
  };

  useEffect(() => {
    if (!prompt) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePrompt();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closePrompt, prompt]);

  return (
    <AuthPromptContext.Provider value={{ showAuthPrompt }}>
      {children}
      {prompt && (
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) closePrompt();
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(5px)",
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-prompt-title"
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "400px",
              padding: "32px 26px 26px",
              borderRadius: "20px",
              border: `1px solid ${theme.cardBorder}`,
              background: theme.card,
              color: theme.text,
              textAlign: "center",
              boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
              fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
            }}
          >
            <button
              type="button"
              onClick={closePrompt}
              aria-label="Close sign-in prompt"
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                display: "grid",
                placeItems: "center",
                width: "34px",
                height: "34px",
                border: 0,
                borderRadius: "10px",
                background: theme.input,
                color: theme.textMuted,
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
            <div style={{ fontSize: "34px", marginBottom: "12px" }}>🔐</div>
            <h2 id="auth-prompt-title" style={{ margin: "0 0 8px", fontSize: "22px" }}>
              Join PriceShare
            </h2>
            <p style={{ margin: "0 0 24px", color: theme.textMuted, fontSize: "14px", lineHeight: 1.5 }}>
              Sign up or log in to continue.
            </p>
            <div style={{ display: "grid", gap: "10px" }}>
              <button
                type="button"
                onClick={() => goToAuthPage("/signup")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "13px",
                  border: 0,
                  borderRadius: "11px",
                  background: theme.accent,
                  color: "#07110b",
                  fontSize: "14px",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                <UserPlus size={17} /> Sign up
              </button>
              <button
                type="button"
                onClick={() => goToAuthPage("/login")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "12px",
                  border: `1px solid ${theme.cardBorder}`,
                  borderRadius: "11px",
                  background: "transparent",
                  color: theme.text,
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <LogIn size={17} /> Log in
              </button>
            </div>
          </section>
        </div>
      )}
    </AuthPromptContext.Provider>
  );
}

export function useAuthPrompt() {
  const context = useContext(AuthPromptContext);
  if (!context) throw new Error("useAuthPrompt must be used inside <AuthPromptProvider>");
  return context;
}
