// API 설정 - 나중에 백엔드가 준비되면 이 부분만 변경하면 됩니다
// Vite에서는 import.meta.env를 사용합니다
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

// 인증 모드 설정 (기본값: localStorage 사용)
// 환경변수로 설정하거나 런타임에 변경 가능
let USE_LOCAL_STORAGE = import.meta.env.VITE_USE_LOCAL_STORAGE !== "false"; // 기본값: true

// localStorage 키
const STORAGE_KEYS = {
  USERS: "indoorgml_users",
  CURRENT_USER: "indoorgml_current_user",
  TOKEN: "indoorgml_token",
};

// 로컬 스토리지에서 사용자 목록 가져오기
const getUsersFromStorage = () => {
  try {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("사용자 목록 로드 오류:", error);
    return [];
  }
};

// 로컬 스토리지에 사용자 목록 저장
const saveUsersToStorage = (users) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  } catch (error) {
    console.error("사용자 목록 저장 오류:", error);
  }
};

// 로컬 스토리지 기반 회원가입
const registerLocal = async (userData) => {
  const users = getUsersFromStorage();

  // 이메일 중복 확인
  const existingUser = users.find(
    (u) => u.email === userData.email.toLowerCase()
  );
  if (existingUser) {
    throw new Error("이미 사용 중인 이메일입니다");
  }

  // 새 사용자 생성 (비밀번호는 평문으로 저장 - 실제로는 해시화해야 함)
  const newUser = {
    id: Date.now().toString(), // 임시 ID
    email: userData.email.toLowerCase(),
    name: userData.name,
    password: userData.password, // 실제로는 해시화해야 하지만 프론트엔드에서는 평문 저장
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsersToStorage(users);

  // 토큰 생성 (간단한 임시 토큰)
  const token = btoa(
    JSON.stringify({ userId: newUser.id, email: newUser.email })
  );

  return {
    success: true,
    message: "회원가입이 완료되었습니다",
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
    },
  };
};

// API 기반 회원가입
const registerAPI = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "회원가입에 실패했습니다");
  }

  return data;
};

// 로컬 스토리지 기반 로그인
const loginLocal = async (email, password) => {
  const users = getUsersFromStorage();
  const user = users.find(
    (u) => u.email === email.toLowerCase() && u.password === password
  );

  if (!user) {
    throw new Error("이메일 또는 비밀번호가 올바르지 않습니다");
  }

  // 토큰 생성
  const token = btoa(JSON.stringify({ userId: user.id, email: user.email }));

  return {
    success: true,
    message: "로그인 성공",
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  };
};

// API 기반 로그인
const loginAPI = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "로그인에 실패했습니다");
  }

  return data;
};

// 사용자 정보 조회 (로컬)
const getCurrentUserLocal = async (token) => {
  try {
    const decoded = JSON.parse(atob(token));
    const users = getUsersFromStorage();
    const user = users.find((u) => u.id === decoded.userId);

    if (!user) {
      throw new Error("사용자를 찾을 수 없습니다");
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      },
    };
  } catch (error) {
    throw new Error("유효하지 않은 토큰입니다");
  }
};

// 사용자 정보 조회 (API)
const getCurrentUserAPI = async (token) => {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "사용자 정보 조회에 실패했습니다");
  }

  return data;
};

// Auth Service - 환경에 따라 로컬 또는 API 사용
export const authService = {
  // 회원가입
  register: async (userData) => {
    if (USE_LOCAL_STORAGE) {
      return await registerLocal(userData);
    } else {
      return await registerAPI(userData);
    }
  },

  // 로그인
  login: async (email, password) => {
    if (USE_LOCAL_STORAGE) {
      return await loginLocal(email, password);
    } else {
      return await loginAPI(email, password);
    }
  },

  // 현재 사용자 정보 조회
  getCurrentUser: async (token) => {
    if (USE_LOCAL_STORAGE) {
      return await getCurrentUserLocal(token);
    } else {
      return await getCurrentUserAPI(token);
    }
  },
};

// 설정 변경 함수 (런타임에 변경 가능)
export const setAuthMode = (useLocalStorage) => {
  USE_LOCAL_STORAGE = useLocalStorage;
  console.log("인증 모드 변경:", useLocalStorage ? "로컬 스토리지" : "API");
};

// 현재 인증 모드 확인
export const getAuthMode = () => {
  return USE_LOCAL_STORAGE ? "local" : "api";
};
