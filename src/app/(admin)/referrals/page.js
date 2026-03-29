"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export default function ReferralsPage() {
  const { data: session, status } = useSession();
  const [referrals, setReferrals] = useState([]); // All fetched referrals
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(""); // Error message
  const [searchTerm, setSearchTerm] = useState(""); // Search input text
  const [page, setPage] = useState(1); // Current page index

  useEffect(() => {
    if (status !== "authenticated") return;
    const fetchReferrals = async () => {
      setLoading(true);
      try {
        const url = `/api/refferals?role=${session.user.role}&userID=${session.user.id}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(res.statusText);
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        setReferrals(json.data);
        console.log("🚀 referrals payload:", json.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchReferrals();
  }, [session, status]);

  // While session is loading or unauthenticated
  if (status === "loading") {
    return <p className="p-4">Loading session...</p>;
  }
  if (!session) {
    return <p className="p-4">Please sign in to view referrals.</p>;
  }
  // While referrals are loading or if error
  if (loading) {
    return <p className="p-4">Loading referrals...</p>;
  }
  if (error) {
    return <p className="p-4 text-red-500">Error: {error}</p>;
  }

  // Filter referrals by search term (matches distributor or customer name)
  const filteredReferrals = referrals.filter((ref) => {
    const distName = ref.distributorId?.name || "";
    const custName = ref.createdBy?.name || "";

    return (
      distName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      custName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Pagination logic
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredReferrals.length / itemsPerPage);
  const hasNextPage = page < totalPages;
  const startIndex = (page - 1) * itemsPerPage;
  const currentReferrals = filteredReferrals.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Handlers
  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // reset to first page on new search
  };

  return (
    <div className="p-4">
      {/* Search box and pagination controls */}
      <div className="flex flex-col sm:flex-row sm:justify-between mb-4">
        <input
          type="text"
          className="border border-gray-300 p-2 rounded-md mb-2 sm:mb-0 sm:w-1/3"
          placeholder="Search by distributor or customer"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <div className="flex space-x-2">
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-gray-700">
            Page {page} of {totalPages || 1}
          </span>
          <button
            onClick={handleNext}
            disabled={!hasNextPage}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Referrals Table */}
      <div className="shadow overflow-x-auto border-b border-gray-200 sm:rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Distributor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created At
              </th>
            </tr>
          </thead>
          <tbody>
            {currentReferrals.length > 0 ? (
              currentReferrals.map((ref) => (
                <tr key={ref._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {ref.distributorId?.name || "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {ref.createdBy?.name || "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{ref.points}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(ref.createdAt).toISOString().split("T")[0]}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  No referrals found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
