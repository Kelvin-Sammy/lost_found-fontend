"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import{jwtDecode} from 'jwt-decode';

export default function LoginPage() {
  const router = useRouter();

  // ✅ Redirect if already logged in
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       router.push('/admin/users'); // already logged in
//     }
//   }, []);
const handleLoginRedirect = () => {
    router.push('/register');
  };


  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    try {
    const res = await axios.post('https://lost-found-backend-1.onrender.com/api/login', formData);

    const token = res.data.token;

    // ✅ Save token
    localStorage.setItem('token', token);

    // ✅ Decode token to get role
    const decoded = jwtDecode(token); // contains: userId, email, role

    // ✅ Redirect based on role
    if (decoded.role === 'admin') {
      router.push('/dashboard/admin');
    } else {
      router.push('/dashboard/user');
    }
  } catch (err) {
    console.error(err.response?.data || err.message);
    setError(err.response?.data?.message || 'Login failed');
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-green-100 flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center">
            <span className="mr-2"></span> Lost & Found Login
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Welcome back! Sign in to manage lost and found items.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email (Zetech)
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              required
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              required
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
              placeholder="Enter your password"
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-200"
          >
            Login
          </button>
          <p className="text-gray-600 text-sm text-center mt-4">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="text-blue-600 font-medium hover:underline"
            >
              Register here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}