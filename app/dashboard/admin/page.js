"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AdminDashboard() {
    const [items, setItems] = useState([]);
    const [users, setUsers] = useState([]);
    const [loadingStats, setLoadingStats] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return router.push("/login");

        // Fetch unverified items
        axios
            .get("https://lost-found-backend-1.onrender.com/api/items", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                const unverified = res.data.filter((item) => !item.isVerified);
                setItems(unverified);
            })
            .catch((err) => {
                console.error(err);
                router.push("/login");
            });

        // Fetch reporting stats
        axios
            .get("https://lost-found-backend-1.onrender.com/api/admin/reporting-stats", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setUsers(res.data))
            .catch((err) =>
                console.error("Error fetching stats:", err.response?.data || err.message)
            )
            .finally(() => setLoadingStats(false));
    }, []);

    const handleVerify = async (id) => {
        const token = localStorage.getItem("token");
        try {
            await axios.post(
                `https://lost-found-backend-1.onrender.com/api/items/${id}/verify`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setItems((prev) => prev.filter((item) => item._id !== id));
            alert("Item verified ✅");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to verify");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };
    const handleDelete = async (id) => {
        const confirmDelete = confirm("Are you sure you want to delete this item?");
        if (!confirmDelete) return;

        const token = localStorage.getItem("token");
        try {
            await axios.delete(`https://lost-found-backend-1.onrender.com/api/items/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setItems((prev) => prev.filter((item) => item._id !== id));
            alert("Item deleted");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to delete item");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 w-64 bg-blue-800 text-white transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } md:translate-x-0 transition-transform duration-300 ease-in-out z-30 shadow-lg`}
            >
                <div className="p-6">
                    <h2 className="text-2xl font-bold mb-8">Admin Dashboard</h2>
                    <nav className="space-y-2">
                        <a
                            href="#verify-items"
                            className="flex items-center p-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <span className="mr-2"></span> Verify Items
                        </a>
                        <a
                            href="/dashboard/admin/userstats"
                            className="flex items-center p-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <span className="mr-2"></span> User Stats
                        </a>
                        <a
                            href="/items"
                            className="flex items-center p-3 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <span className="mr-2">👥</span> view items
                        </a>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center p-3 rounded-lg hover:bg-red-600 transition-colors text-left"
                        >
                            <span className="mr-2">🚪</span> Logout
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 p-4 sm:p-6 lg:p-8">
                <button
                    className="md:hidden mb-6 p-2 bg-blue-600 text-white rounded-md"
                    onClick={toggleSidebar}
                >
                    {isSidebarOpen ? "Close Menu" : "Open Menu"}
                </button>

                <div className="max-w-7xl mx-auto">
                    {/* 🔍 Section 1: Unverified Items */}
                    <h1 id="verify-items" className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                        <span className="mr-2"></span> Admin: Verify Items
                    </h1>
                    {items.length === 0 ? (
                        <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
                            All items are verified 
                        </p>
                    ) : (
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left table-auto">
                                    <thead className="bg-gray-600 text-white sticky top-0">
                                        <tr>
                                            <th className="px-6 py-4 text-sm font-semibold">Image</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Title</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Description</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Category</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Status</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Location</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Date</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Reported By</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Action</th>
                                             <th className="px-6 py-4 text-sm font-semibold">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.map((item, index) => (
                                            <tr
                                                key={item._id}
                                                className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                                    } hover:bg-blue-50 transition-colors duration-200`}
                                            >
                                                <td className="px-6 py-4">
                                                    {item.photoUrl ? (
                                                        <img
                                                            src={`https://lost-found-backend-1.onrender.com/${item.photoUrl}`}
                                                            alt={item.title}
                                                            className="w-12 h-12 rounded-full object-cover border border-gray-200"
                                                        />
                                                    ) : (
                                                        <span className="text-gray-500 text-sm">No Image</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{item.description}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{item.category}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{item.status}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{item.location}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">
                                                    {new Date(item.dateLostFound).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">
                                                    {item.reportedBy?.email || "N/A"}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => handleVerify(item._id)}
                                                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                                                    >
                                                        Verify
                                                    </button>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button onClick={() => handleDelete(item._id)} style={{ marginLeft: '1rem', color: 'white' }} className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200">
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 📊 Section 2: Reporting Stats */}
                    <hr className="my-10 border-gray-200" />
                    <h2 id="user-stats" className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <span className="mr-2"></span> Reporting Stats per User
                    </h2>
                    {loadingStats ? (
                        <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
                            Loading reporting stats...
                        </p>
                    ) : users.length === 0 ? (
                        <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
                            No user data available.
                        </p>
                    ) : (
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left table-auto">
                                    <thead className="bg-blue-700 text-white sticky top-0">
                                        <tr>
                                            <th className="px-6 py-4 text-sm font-semibold">Email</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Role</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Total Reported</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Claimed</th>
                                            <th className="px-6 py-4 text-sm font-semibold">Verified</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((u, index) => (
                                            <tr
                                                key={index}
                                                className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                                    } hover:bg-blue-50 transition-colors duration-200`}
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900">{u.email}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{u.role}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{u.totalReported}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{u.claimedCount}</td>
                                                <td className="px-6 py-4 text-gray-600 text-sm">{u.verifiedCount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}