"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function UserStatsPage() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
 

const handleBack = () => {
  router.push("/dashboard/admin"); // or "/dashboard/user" depending on role
};

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    axios.get("https://lost-found-backend-1.onrender.com/api/admin/user-stats", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setStats(res.data))
    .catch(err => {
      console.error("Error fetching stats:", err.response?.data || err.message);
    })
    .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading user stats...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
        <button
  onClick={handleBack}
  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
>
  ⬅️ Back to Dashboard
</button>

      <h1 className="text-2xl font-bold mb-4">User & Item Reporting Stats</h1>
      {stats.length === 0 ? (
        <p>No reporting data available.</p>
      ) : (
        <div className="overflow-auto">
          <table className="w-full bg-white shadow rounded">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-right">Total Reported</th>
                <th className="p-3 text-right">Lost</th>
                <th className="p-3 text-right">Found</th>
                <th className="p-3 text-right">Claimed</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((u, idx) => (
                <tr key={idx} className="border-t last:border-b">
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.role}</td>
                  <td className="p-3 text-right">{u.totalReported}</td>
                  <td className="p-3 text-right">{u.lostCount}</td>
                  <td className="p-3 text-right">{u.foundCount}</td>
                  <td className="p-3 text-right">{u.claimedCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
