'use client'
import React, { useEffect, useState } from 'react'
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Page = () => {

  const [wallets, setWallets] = useState([]); 
  
  const { data: session, status } = useSession();
    const router = useRouter();
  
    useEffect(() => {
        if (session?.user?.role === "customer" || session?.user?.role === "distributor") {
            router.push("/dashboard"); // Redirect based on role
            return;
          }
      const fetchWallets = async () => {
        try {
          const res = await fetch("/api/walletsdata"); // Adjust API endpoint
          const data = await res.json();
          if (data.success) {
            setWallets(data.wallets);
          } else {
            console.error("Failed to fetch wallets");
          }
        } catch (error) {
          console.error("Error fetching students:", error);
        }
      };
  
      fetchWallets();
    }, []);
    if (status === "loading") return <p>Loading...</p>;
    return (
      <div className="border border-gray-300 rounded-lg shadow-md p-2 mt-2">
        <div className="overflow-x-auto md:overflow-x-scroll">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                {[
                  "Name",
                  "Wallet Balance"
                ].map((heading, index) => (
                  <th
                    key={index}
                    className="border border-gray-300 px-4 py-2 whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {wallets.map((item, index) => (
                <tr
                  key={index}
                >
                  <td className="px-4 py-2">{item?.customerId?.name}</td>
                  <td className="px-4 py-2">{item?.ammount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
}

export default Page
