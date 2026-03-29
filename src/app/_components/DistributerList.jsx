"use client";
import { useEffect, useState } from "react";

const DistributorList = ({ onEditClick }) => {
  const [distributors, setDistributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDistributors = async () => {
      try {
        const res = await fetch("/api/distributor");
        const data = await res.json();
        if (data.success) {
          setDistributors(data.data);
        } else {
          setError("Failed to fetch distributors");
        }
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDistributors();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-pulse text-gray-500">Loading distributors...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-red-400 p-4 border border-red-100 rounded bg-red-50">{error}</div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
    
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Mobile</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {[...distributors].reverse().map((dist) => (
              <tr key={dist._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">{dist.name}</td>
                <td className="px-6 py-4">{dist.mobileNumber}</td>
                <td className="px-6 py-4">{dist.email}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    dist.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                  }`}>
                    {dist.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => onEditClick(dist)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DistributorList;