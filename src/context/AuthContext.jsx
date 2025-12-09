import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState(
    localStorage.getItem("indoorgml_token") || localStorage.getItem("token")
  );

  useEffect(() => {
    // 토큰이 있으면 사용자 정보 확인
    if (token) {
      checkAuth();
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const checkAuth = async () => {
    try {
      const data = await authService.getCurrentUser(token);

      if (data.success) {
        setUser(data.user);
        // localStorage에 사용자 정보 저장
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        // 토큰이 유효하지 않으면 로그아웃
        logout();
      }
    } catch (error) {
      console.error("인증 확인 오류:", error);
      // 로컬 스토리지에서 사용자 정보 확인 (로컬 모드일 경우)
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setUser(user);
        } catch (e) {
          logout();
        }
      } else {
        logout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    // 기존 키와 새 키 모두 저장 (호환성)
    localStorage.setItem("token", authToken);
    localStorage.setItem("indoorgml_token", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("indoorgml_current_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    // 모든 관련 키 제거
    localStorage.removeItem("token");
    localStorage.removeItem("indoorgml_token");
    localStorage.removeItem("user");
    localStorage.removeItem("indoorgml_current_user");
  };

  const value = {
    user,
    token,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
