import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-lg">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">IndoorGML Editor</a>
        </div>
        <div className="flex-none">
          <button className="btn btn-ghost" onClick={handleLogout}>
            로그아웃
          </button>
        </div>
      </div>

      <div className="container mx-auto p-8">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">대시보드</h2>
            {user && (
              <div className="mb-4">
                <p className="text-lg">
                  환영합니다,{" "}
                  <span className="font-bold text-primary">{user.name}</span>님!
                </p>
                <p className="text-sm text-base-content/70">
                  이메일: {user.email}
                </p>
              </div>
            )}
            <p>IndoorGML 에디터를 시작하세요.</p>
            <div className="card-actions justify-end mt-4">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/editor")}
              >
                에디터 시작
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
