import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginRequest, getCurrentUser } from "../api/apiAuth";

export function useAuth() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const login = async ({ email, password }) => {
    setError("");
    setIsSubmitting(true);

    try {
      const token = await loginRequest({ email, password });
      localStorage.setItem("token", token);

      const user = await getCurrentUser();
      localStorage.setItem("user", JSON.stringify(user));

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

  return { login, error, isSubmitting };
}