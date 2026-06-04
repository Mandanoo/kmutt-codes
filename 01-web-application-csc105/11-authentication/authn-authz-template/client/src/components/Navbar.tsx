import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { logoutUser } from "../apis/authApi";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
  try {
    await logoutUser();  // tell the server to clear the cookie
  } finally {
    logout();            // always clear local state regardless of server response
    navigate("/login");
  }
}

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <span className="font-bold text-gray-800">AuthTemplate</span>
        <Link to="/user-info" className="text-sm text-gray-600 hover:text-blue-600">
          User Info
        </Link>
        {user?.role === "Admin" && (
          <Link to="/admin" className="text-sm text-gray-600 hover:text-blue-600">
            Admin
          </Link>
        )}
        {user?.role === "Member" && (
          <Link to="/member" className="text-sm text-gray-600 hover:text-blue-600">
            Member
          </Link>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">{user?.email}</span>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
          {user?.role}
        </span>
        <button
          onClick={handleLogout}
          className="text-sm text-red-500 hover:text-red-700 font-medium"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
