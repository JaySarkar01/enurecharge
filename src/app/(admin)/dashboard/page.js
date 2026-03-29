"use client";
import Dashboard_C from "@/app/_components/Dashboard_C";
import Image from "next/image";
// import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Pan_Banner_Activation from "@/app/_components/Pan_Banner_Activation";

export default function Page() {
  const { data: session, status } = useSession();
  const [isVerified, setIsVerified] = useState(null); //null this
  // console.log("isInsuranceVerifed:"+isVerified)
  const [banners, setBanners] = useState([]);
  useEffect(() => {
    if (session?.user?.isPanVerified !== undefined) {
      setIsVerified(session.user.isPanVerified);
    }
    if (isVerified) {
      fetchBanners();
    }
  }, [session, isVerified]);

  const fetchBanners = async () => {
    try {
      const response = await fetch("/api/promotional-banners");
      const data = await response.json();
      console.log(data);
      setBanners(data.data);
    } catch (error) {
      console.error("Failed to fetch banners:", error);
    }
  };
  const router = useRouter();
  // ✅ Check if the user is a distributor
  let Flage = false;
  if (session?.user?.role === "distributer") {
    Flage = true;
  }
  if (status === "loading") return <p>Loading...</p>;

  return (
    <>
      <div className=" p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          className={`flex justify-center h-full transition duration-200 ${
            Flage
              ? "opacity-50 cursor-not-allowed pointer-events-none"
              : "cursor-pointer"
          }`}
        >
          <Dashboard_C
            imageSrc="/Images/icons8-card-exchange.gif"
            text="PAN"
            fun={() => {
              if (!Flage) {
                router.push("/pan");
              }
            }}
          />
        </div>

        <div
          className={`flex justify-center h-[200px] transition duration-200 ${
            Flage
              ? "opacity-50 cursor-not-allowed pointer-events-none"
              : "cursor-pointer"
          }`}
        >
          <Dashboard_C
            imageSrc="/Images/icons8-insurance.gif"
            text="Insurance"
            fun={() => {
              if (!Flage) {
                router.push("/insurance");
              }
            }}
          />
        </div>
      </div>
      {isVerified === false ? (
        <Pan_Banner_Activation />
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {banners.map((banner) => (
            <div key={banner._id} className="border p-4 rounded shadow-md">
              <Image
                src={`/api/uploads${banner.image.replace("/uploads", "")}`} // Corrected path
                alt={banner.title}
                width={400}
                height={400}
                className="w-full h-40 object-fill rounded"
                priority // Ensures the image loads faster
              />

              <h3 className="text-lg font-semibold mt-2">{banner.title}</h3>
              {/* {banner.link && ( 
                <a
                  href={banner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                >
                  Sale
                </a>
              )}*/}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
