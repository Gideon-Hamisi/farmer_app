import { useState } from "react";

export default function useAuth() {
  const [user, setUser] = useState(null);

  const login = () => setUser({ name: "Farmer" });
  const logout = () => setUser(null);

  return { user, login, logout };
}
