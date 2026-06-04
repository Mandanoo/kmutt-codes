import Navbar from "../components/Navbar";
import InfoRow from "../components/InfoRow";
import { useAuth } from "../contexts/AuthContext";

export default function UserInfoPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Profile</h1>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-blue-600 h-24 flex items-end px-6 pb-4">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 text-xl font-bold shadow">
              {user?.username[0].toUpperCase()}
            </div>
          </div>

          <div className="p-6 space-y-4">
            <InfoRow label="Username" value={user?.username} />
            <InfoRow label="Student ID" value={user?.student_id} />
            <InfoRow label="Email" value={user?.email} />
            <InfoRow
              label="Role"
              value={
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                  {user?.role}
                </span>
              }
            />
          </div>
        </div>
      </main>
    </div>
  );
}
