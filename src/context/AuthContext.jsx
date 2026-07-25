import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  login as loginRequest,
  register as registerRequest,
  getCurrentUser,
} from "../api/apiAuth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const syncFromStorage = () => {
      setToken(localStorage.getItem("token"));
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    };
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  const login = async ({ email, password }) => {
    setError("");
    setIsSubmitting(true);

    try {
      const newToken = await loginRequest({ email, password });
      localStorage.setItem("token", newToken);
      setToken(newToken);

      const currentUser = await getCurrentUser();
      localStorage.setItem("user", JSON.stringify(currentUser));
      setUser(currentUser);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message?.[0] ||
          "Invalid email or password. Check your credentials and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const register = async ({ name, email, password }) => {
    setError("");
    setIsSubmitting(true);

    try {
      await registerRequest({ name, email, password });
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setError(
        err.response?.data?.message?.[0] ||
          "Could not create your account. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
    error,
    isSubmitting,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}