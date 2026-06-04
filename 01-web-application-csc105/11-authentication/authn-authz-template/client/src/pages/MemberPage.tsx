import Navbar from "../components/Navbar";

export default function MemberPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">👤</span>
          <h1 className="text-2xl font-bold text-gray-800">Member Area</h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 mb-6 text-sm text-green-700">
          This page is only accessible by users with the <strong>Member</strong> role.
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-3">Member Content</h2>
          <p className="text-sm text-gray-400">
            {/* TODO: add member-specific features here */}
            No content configured yet.
          </p>
        </div>
      </main>
    </div>
  );
}
