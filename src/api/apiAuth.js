import apiInstance from "./apiInstance";

export const register = (data) =>
  apiInstance.post("/auth/register", data).then((res) => res.data);

export const login = (credentials) =>
  apiInstance.post("/auth/login", credentials).then((res) => {
    const authHeader = res.headers["authorization"] || res.headers["Authorization"];
    const token = authHeader ? authHeader.replace("Bearer ", "") : null;
    if (!token) {
      throw new Error("No token returned by the server");
    }
    return token;
  });

export const getCurrentUser = () =>
  apiInstance.get("/auth/me").then((res) => res.data);

export const updateProfile = (data) =>
  apiInstance.put("/auth/me", data).then((res) => res.data);
