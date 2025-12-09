import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function InEditor() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const iframeRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    // 기존 에디터 HTML 로드
    if (iframeRef.current) {
      iframeRef.current.src = "/editor.html";
    }
  }, []);

  return (
    <div className="min-h-screen bg-base-200">
      {/* 상단 네비게이션 바 */}
      <div className="navbar bg-base-100 shadow-lg">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">IndoorGML Editor</a>
        </div>
        <div className="flex-none gap-2">
          {user && (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
                  <span className="text-lg font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <ul
                tabIndex={0}
                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
              >
                <li>
                  <a className="justify-between">
                    프로필
                    <span className="badge">New</span>
                  </a>
                </li>
                <li>
                  <a>설정</a>
                </li>
                <li>
                  <a onClick={handleLogout}>로그아웃</a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* 기존 IndoorGML Editor iframe */}
      <div className="h-[calc(100vh-64px)]">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          title="IndoorGML Editor"
          allow="fullscreen"
        />
      </div>
    </div>
  );
}

export default InEditor;
