"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

function ReportItemModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    dateLostFound: "",
    status: "lost",
  });
  const [photo, setPhoto] = useState(null);
  const router = useRouter();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const form = new FormData();
    Object.keys(formData).forEach((key) => {
      form.append(key, formData[key]);
    });
    if (photo) form.append("photo", photo);

    try {
      await axios.post("https://lost-found-backend-1.onrender.com/api/items", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Item reported successfully ✅");
      setFormData({
        title: "",
        description: "",
        category: "",
        location: "",
        dateLostFound: "",
        status: "lost",
      });
      setPhoto(null);
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to report item");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 m-4 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">📤</span> Report Lost/Found Item
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              name="title"
              id="title"
              onChange={handleChange}
              required
              placeholder="Enter item title"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              onChange={handleChange}
              required
              placeholder="Describe the item"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
              rows="4"
            />
          </div>
       <label htmlFor="category" className="block text-sm font-medium text-gray-700">
  Category
</label>
<select
  name="category"
  id="category"
  value={formData.category || ""} // ← controlled value from state
  onChange={handleChange}
  required
  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
>
  <option value="" disabled>
    -- Select category --
  </option>
  <option value="Electronics">Electronics</option>
  <option value="Clothing">Clothing</option>
  <option value="Books">Books</option>
  <option value="Stationery">Stationery</option>
  <option value="Wallet">Wallet</option>
  <option value="ID Card">ID Card</option>
  <option value="Keys">Keys</option>
  <option value="Bag">Bag</option>
  <option value="Accessories">Accessories</option>
  <option value="Others">Others</option>
</select>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              name="location"
              id="location"
              onChange={handleChange}
              required
              placeholder="Where was it lost/found?"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
          </div>
          <div>
            <label htmlFor="dateLostFound" className="block text-sm font-medium text-gray-700">
              Date Lost/Found
            </label>
            <input
              type="date"
              name="dateLostFound"
              id="dateLostFound"
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              name="status"
              id="status"
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
            >
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>
          <div>
            <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
              Photo (optional)
            </label>
            <input
              type="file"
              name="photo"
              id="photo"
              onChange={handleFileChange}
              accept="image/*"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

function ImageViewerModal({ isOpen, onClose, imageSrc, imageAlt }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
      <div className="relative max-w-4xl w-full p-4">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white hover:text-gray-300 transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />
      </div>
    </div>
  );
}

export default function UserDashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState({ src: "", alt: "" });
  const [statusFilter, setStatusFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const router = useRouter();

  const fetchItems = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      let query = "";
      if (statusFilter) query += `status=${statusFilter}&`;
      if (locationFilter) query += `location=${locationFilter}&`;
      if (dateFilter) query += `date=${dateFilter}&`;

      const res = await axios.get(`https://lost-found-backend-1.onrender.com/api/items?${query}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setItems(res.data);
    } catch (err) {
      console.error(err);
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [statusFilter, locationFilter, dateFilter]);

  const handleClaim = async (itemId) => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(`https://lost-found-backend-1.onrender.com/api/items/${itemId}/claim`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setItems(prev =>
        prev.map(item =>
          item._id === itemId ? { ...item, isClaimed: true } : item
        )
      );
      alert("Item claimed successfully ✅");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to claim item");
    }
  };

  const handleReportItem = () => {
    setIsReportModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleImageClick = (src, alt) => {
    setSelectedImage({ src, alt });
    setIsImageModalOpen(true);
  };

  const reportedItems = items.filter(item => !item.isClaimed || item.reportedBy?.email === localStorage.getItem("email"));
  const claimedItems = items.filter(item => item.isClaimed && item.reportedBy?.email !== localStorage.getItem("email"));

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Loading your items...</p>
      </div>
    );

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-200 to-green-100'} flex`}>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-gray-100 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-30 shadow-lg`}
      >
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-100 mb-8">Lost & Found</h2>
          <nav className="space-y-2">
            <a
              href="/dashboard/user"
              className="flex items-center p-3 rounded-lg text-gray-100 hover:bg-gray-700 transition-colors duration-200 hover:text-white font-medium text-sm"
            >
              <span className="mr-3 text-lg">🏠</span>
              <span>Dashboard</span>
            </a>
            <button
              onClick={handleReportItem}
              className="flex items-center p-3 rounded-lg text-gray-100 hover:bg-gray-700 transition-colors duration-200 hover:text-white font-medium text-sm w-full text-left"
            >
              <span className="mr-3 text-lg">📝</span>
              <span>Report Item</span>
            </button>
            <a
              href="/my-items"
              className="flex items-center p-3 rounded-lg bg-gray-700 text-white font-medium text-sm"
            >
              <span className="mr-3 text-lg">📋</span>
              <span>My Items</span>
            </a>
            <a
              href="/claimed-items"
              className="flex items-center p-3 rounded-lg text-gray-100 hover:bg-gray-700 transition-colors duration-200 hover:text-white font-medium text-sm"
            >
              <span className="mr-3 text-lg">🎉</span>
              <span>Claimed Items</span>
            </a>
            <button
              onClick={handleLogout}
              className="w-full flex items-center p-3 rounded-lg hover:bg-red-600 transition-colors duration-200 text-gray-100 hover:text-white font-medium text-sm"
            >
              <span className="mr-3 text-lg">🚪</span>
              <span>Logout</span>
            </button>
          </nav>
          <div className="mt-6">
            <label className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-100">Dark Mode</span>
              <div className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDarkMode}
                  onChange={toggleDarkMode}
                  className="sr-only peer"
                /></div>
                <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-black transition-colors duration-200"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 peer-checked:translate-x-5"></div>
              </label>
            </div>
          </div>
        </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-4 sm:p-6 lg:p-8">
        <button
          className="md:hidden mb-6 p-2 bg-gray-800 text-white rounded-md"
          onClick={toggleSidebar}
        >
          {isSidebarOpen ? "Close Menu" : "Open Menu"}
        </button>

        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter Items</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
                >
                  <option value="">All</option>
                  <option value="lost">Lost</option>
                  <option value="found">Found</option>
                </select>
              </div>
              <div>
                <label htmlFor="locationFilter" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  id="locationFilter"
                  placeholder="e.g., Library"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
                />
              </div>
              <div>
                <label htmlFor="dateFilter" className="block text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  type="date"
                  id="dateFilter"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
                />
              </div>
            </div>
          </div>

          {/* Report New Item Button */}
          <div className="mb-8">
            <button
              onClick={handleReportItem}
              className="bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition-colors duration-200"
            >
            Report New Item
            </button>
          </div>

          {/* Report Item Modal */}
          <ReportItemModal
            isOpen={isReportModalOpen}
            onClose={() => setIsReportModalOpen(false)}
          />

          {/* Image Viewer Modal */}
          <ImageViewerModal
            isOpen={isImageModalOpen}
            onClose={() => setIsImageModalOpen(false)}
            imageSrc={selectedImage.src}
            imageAlt={selectedImage.alt}
          />

          {/* Section 1: Reported Items */}
          <h1 id="my-items" className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">📋</span> My Reported Items
          </h1>
          {reportedItems.length === 0 ? (
            <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
              You haven't reported any items yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {reportedItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {item.photoUrl && (
                    <img
                      src={`https://lost-found-backend-1.onrender.com/${item.photoUrl}`}
                      alt={item.title}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => handleImageClick(`https://lost-found-backend-1.onrender.com/${item.photoUrl}`, item.title)}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                    <div className="grid grid-cols-1 gap-1 text-sm text-gray-600 mb-3">
                      <p>
                        <strong>Status:</strong>{" "}
                        <span className={item.status === "lost" ? "text-red-600" : "text-green-600"}>
                          {item.status}
                        </span>
                      </p>
                      <p><strong>Category:</strong> {item.category}</p>
                      <p><strong>Location:</strong> {item.location}</p>
                      <p><strong>Date:</strong> {new Date(item.dateLostFound).toLocaleDateString()}</p>
                      <p>
                        <strong>Verified:</strong>{" "}
                        {item.isVerified ? (
                          <span className="text-green-600">✅ Yes</span>
                        ) : (
                          <span className="text-red-600">❌ No</span>
                        )}
                      </p>
                      <p>
                        <strong>Claimed:</strong>{" "}
                        {item.isClaimed ? (
                          <span className="text-blue-600">🎉 Claimed</span>
                        ) : (
                          <span className="text-gray-600">❌ Not claimed</span>
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() => handleClaim(item._id)}
                      disabled={item.isClaimed}
                      className={`mt-2 w-full px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                        item.isClaimed
                          ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      Claim This Item
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Section 2: Claimed Items */}
          <h1 id="claimed-items" className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">🎉</span> My Claimed Items
          </h1>
          {claimedItems.length === 0 ? (
            <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
              You haven't claimed any items yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {claimedItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {item.photoUrl && (
                    <img
                      src={`https://lost-found-backend-1.onrender.com/${item.photoUrl}`}
                      alt={item.title}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => handleImageClick(`https://lost-found-backend-1.onrender.com/${item.photoUrl}`, item.title)}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                    <div className="grid grid-cols-1 gap-1 text-sm text-gray-600 mb-3">
                      <p>
                        <strong>Status:</strong>{" "}
                        <span className={item.status === "lost" ? "text-red-600" : "text-green-600"}>
                          {item.status}
                        </span>
                      </p>
                      <p><strong>Category:</strong> {item.category}</p>
                      <p><strong>Location:</strong> {item.location}</p>
                      <p><strong>Date:</strong> {new Date(item.dateLostFound).toLocaleDateString()}</p>
                      <p>
                        <strong>Verified:</strong>{" "}
                        {item.isVerified ? (
                          <span className="text-green-600">✅ Yes</span>
                        ) : (
                          <span className="text-red-600">❌ No</span>
                        )}
                      </p>
                      <p>
                        <strong>Claimed:</strong>{" "}
                        <span className="text-blue-600">🎉 Claimed</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}