'use client';

import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { FiLock, FiKey } from "react-icons/fi";
import { ImSpinner2 } from "react-icons/im";

export default function Settings() {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);
    
    if (!formData.currentPassword || !formData.newPassword) {
      toast.error("Both fields are required.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`/api/passchange`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success || result.sucess) {
        toast.success("Password updated successfully!");
        setSuccess(result.message || "Password updated!");
        setFormData({ currentPassword: '', newPassword: '' });
      } else {
        toast.error("Password update failed!");
        setError(result.message || "Unknown error occurred.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
      setError("Server error.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 min-h-[80vh] bg-gray-50 dark:bg-[#121212] transition-colors duration-300">
      <Toaster position="top-center" />

      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 sm:p-8 w-full">
        <h2 className="text-3xl font-bold text-center sm:text-left mb-6 text-gray-900 dark:text-white">
          Account Settings
        </h2>

        <div className="space-y-5">
          {/* Current Password */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
              <FiLock /> Current Password
            </label>
            <input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              placeholder="Enter your current password"
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          {/* New Password */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
              <FiKey /> New Password
            </label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter your new password"
              className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className={`w-full p-3 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300 flex justify-center items-center gap-2 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <ImSpinner2 className="animate-spin" />
                Updating...
              </>
            ) : (
              "Update Password"
            )}
          </button>

          {/* Error/Success Messages */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          {success && <p className="text-green-500 text-sm mt-2">{success}</p>}
        </div>
      </div>
    </div>
  );
}
