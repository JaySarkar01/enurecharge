"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Table = () => {
  const [data, setData] = useState([]);
  const { data: session, status } = useSession();
  const router = useRouter();


  // ✅ Helper function to apply filtering based on role
  const filterDataByRole = (rawData) => {
    if (session?.user?.role === "distributer") {
      return rawData.filter((item) => item.createdBy === session.user.id);
    }
    return rawData; // admin or other roles get full data
  };

  // ✅ PAN Verification Handler
  const handleVerifyPan = async (userId) => {
    try {
      const res = await fetch(`/api/verifypan/${userId}`, {
        method: "PUT",
      });

      const result = await res.json();
      if (!res.ok)
        throw new Error(result.error || "Failed to toggle verification");

      // ✅ Refetch and apply filtering after update
      const response = await fetch(`/api/auth/signup`);
      const updated = await response.json();
      if (updated.success) {
        setData(filterDataByRole(updated.data)); // 👈 Filtering based on role
      }
    } catch (error) {
      console.error("Verification error:", error.message);
    }
  };

  // ✅ Insurance Verification Handler
  const handleVerifyInsur = async (userId) => {
    try {
      const res = await fetch(`/api/verifyinsur/${userId}`, {
        method: "PUT",
      });

      const result = await res.json();
      if (!res.ok)
        throw new Error(result.error || "Failed to toggle verification");

      // ✅ Refetch and apply filtering after update
      const response = await fetch(`/api/auth/signup`);
      const updated = await response.json();
      if (updated.success) {
        setData(filterDataByRole(updated.data)); // 👈 Filtering based on role
      }
    } catch (error) {
      console.error("Verification error:", error.message);
    }
  };

  // ✅ Initial data fetch and filtering
  useEffect(() => {
    if (!session) {
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(`/api/auth/signup`);
        const result = await response.json();

        if (result.success) {
          setData(filterDataByRole(result.data)); // 👈 Apply filtering here too
          console.log("Fetched Data:", filterDataByRole(result.data));
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [session, status, router]);


  // ✅ Check if the user is a distributor
  let Flage = false;
  if(session?.user?.role === "distributer") {
    Flage = true;
  }


  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Please log in</p>;

  return (
    <div className="overflow-x-auto p-4">
      <div className="w-full max-w-full overflow-x-auto">
        <table className="w-full table-auto bg-white border border-gray-300 shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="px-4 py-2 text-left whitespace-nowrap">Name</th>
              <th className="px-4 py-2 text-left whitespace-nowrap">Mobile Number</th>
              <th className="px-4 py-2 text-left whitespace-nowrap">Change Password</th>
              <th className="px-4 py-2 text-left whitespace-nowrap">Pan Verified</th>
              <th className="px-4 py-2 text-left whitespace-nowrap">Insurance Verified</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              const user = item.userId; // populated user object
              const isVerifiedPan = user?.isPanVerified;
              const isVerifiedInsur = user?.isInsuranceVerified;
              return (
                <tr key={index} className="border-t border-gray-300">
                  <td className="px-4 py-2 break-words max-w-[150px] overflow-hidden text-ellipsis">
                    {item.name}
                  </td>
                  <td className="px-4 py-2 break-words max-w-[150px] overflow-hidden text-ellipsis">
                    {item.mobileNumber}
                  </td>
                  <td className="px-4 py-2 break-words max-w-[200px]">
                    <button
                      onClick={() => router.push(`/changepass?id=${user?._id}`)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-200"
                    >
                      Change Password
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      disabled={Flage} // Disable button for distributors
                      onClick={() => handleVerifyPan(item._id)}
                      className={`px-3 py-1 rounded-md text-white transition duration-200
                        ${Flage ? "opacity-50 cursor-not-allowed" : ""} ${
                        isVerifiedPan
                          ? "bg-green-500 hover:bg-green-600"
                          : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {isVerifiedPan ? "Verified" : "Not Verified"}
                    </button>
                  </td>
                  <td>
                    <button
                      disabled={Flage} // Disable button for distributors
                      onClick={() => handleVerifyInsur(item._id)}
                      className={`px-3 ml-4 py-1 rounded-md text-white transition duration-200 ${Flage ? "opacity-50 cursor-not-allowed" : ""} ${
                        isVerifiedInsur
                          ? "bg-green-500 hover:bg-green-600"
                          : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {isVerifiedInsur ? "Verified" : "Not Verified"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
