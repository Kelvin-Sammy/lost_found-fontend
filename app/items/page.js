"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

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

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState({ src: "", alt: "" });
  const router = useRouter();

  const fetchItems = async () => {
    try {
      let query = "";
      if (status) query += `status=${status}&`;
      if (location) query += `location=${location}&`;
      if (date) query += `date=${date}&`;

      const res = await axios.get(`https://lost-found-backend-1.onrender.com/api/items?${query}`);
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async (itemId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to claim items.");
      router.push("/login");
      return;
    }

    try {
      await axios.post(
        `https://lost-found-backend-1.onrender.com/api/items/${itemId}/claim`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Item claimed successfully!");
      fetchItems(); // Reload updated items
    } catch (err) {
      console.error("Error claiming item:", err);
      alert(err.response?.data?.message || "Failed to claim item.");
    }
  };

  const handleImageClick = (src, alt) => {
    setSelectedImage({ src, alt });
    setIsImageModalOpen(true);
  };

  useEffect(() => {
    fetchItems();
  }, [status, location, date]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-green-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <span className="mr-2">🔍</span> View Reported Items
        </h1>

        {/* Filters */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
              >
                <option value="">All</option>
                <option value="lost">Lost</option>
                <option value="found">Found</option>
              </select>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                id="location"
                placeholder="e.g., Library"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900"
              />
            </div>
          </div>
        </div>

        {/* Image Viewer Modal */}
        <ImageViewerModal
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          imageSrc={selectedImage.src}
          imageAlt={selectedImage.alt}
        />

        {/* Items List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-lg text-gray-600">Loading...</p>
          </div>
        ) : items.length === 0 ? (
          <p className="text-gray-600 text-lg bg-white p-6 rounded-lg shadow-sm">
            No items found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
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
                    <p><strong>Description:</strong> {item.description}</p>
                    <p><strong>Category:</strong> {item.category}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Date:</strong> {new Date(item.dateLostFound).toLocaleDateString()}</p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span className={item.status === "lost" ? "text-red-600" : "text-green-600"}>
                        {item.status}
                      </span>
                    </p>
                    <p>
                      <strong>Claimed:</strong>{" "}
                      {item.isClaimed ? (
                        <span className="text-blue-600">✅ Yes</span>
                      ) : (
                        <span className="text-gray-600">❌ No</span>
                      )}
                    </p>
                    <p>
                      <strong>Verified:</strong>{" "}
                      {item.isVerified ? (
                        <span className="text-green-600">✅ Yes</span>
                      ) : (
                        <span className="text-red-600">❌ No</span>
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
                    Claim this item
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}