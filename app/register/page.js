"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [isPasswordStrong, setIsPasswordStrong] = useState(false);
  const [isPasswordMatch, setIsPasswordMatch] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'password') {
      setIsPasswordStrong(validatePassword(value));
    }
    if (name === 'confirmPassword' || name === 'password') {
      setIsPasswordMatch(formData.password === value && name === 'confirmPassword' || value === formData.confirmPassword);
    }
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Username validation
    if (formData.username.length < 3) {
      setMessage('Username must be at least 3 characters long');
      return;
    }

    // Email validation
    if (!formData.email.endsWith('@zetech.ac.ke')) {
      setMessage('Please use your university email.');
      return;
    }

    // Password strength validation
    if (!validatePassword(formData.password)) {
      setMessage('Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters');
      return;
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('https://lost-found-backend-1.onrender.com/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Registration successful! redirecting to login ....');
        setFormData({ username: '', email: '', password: '', confirmPassword: '' });
        setIsPasswordStrong(false);
        setIsPasswordMatch(false);
        router.push('/login');
      } else {
        setMessage(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setMessage('Server error');
    }
  };

  const handleLoginRedirect = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-green-100 flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center justify-center">
            <span className="mr-2"></span> Register
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Join the Lost & Found system with your Zetech email.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              University Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your university email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
          </div>
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
            {isPasswordStrong && (
              <span className="absolute right-3 top-10 text-green-500">✔</span>
            )}
          </div>
          <div className="relative">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
            />
            {isPasswordMatch && formData.confirmPassword && (
              <span className="absolute right-3 top-10 text-green-500">✔</span>
            )}
          </div>
          {message && (
            <p className={`text-sm text-center ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-medium hover:bg-green-700 transition-colors duration-200"
          >
            Register
          </button>
          <p className="text-gray-600 text-sm text-center mt-4">
            Already have an account?{' '}
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="text-blue-600 font-medium hover:underline"
            >
              Login here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}