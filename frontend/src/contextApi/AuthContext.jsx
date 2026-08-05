import { createContext, useEffect, useState } from "react";
// import api from "../Api/api";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err,setErr] = useState(null);


  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await api.get("/auth/getUser");
          setUser(res.data);
        } catch (err) {
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
          setErr(err.response.data.message);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, [token]);

  const login = (userdata) => {
    localStorage.setItem("token", userdata.accessToken);
    setToken(userdata.accessToken);
    setUser(userdata.user);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        err,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
