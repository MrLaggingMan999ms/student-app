import { useState, useEffect } from "react";

export function useAuth() {
  const [isAuth, setIsAuth] = useState(false);
  
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('isAuthenticated');
    if (savedAuth === 'true') {
      setIsAuth(true);
    }
  }, []);

  const login = (username, password) => {
    if (username === "admin" && password === "123") {
      setIsAuth(true);
      sessionStorage.setItem('isAuthenticated', 'true');
      return true;
    } else {
      setIsAuth(false);
      sessionStorage.removeItem('isAuthenticated');
      return false;
    }
  };

  const logout = () => {
    setIsAuth(false);
    sessionStorage.removeItem('isAuthenticated');
  };

  return { isAuth, login, logout };
}