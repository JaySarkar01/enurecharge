import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Refferals from "@/lib/models/refferals";
import User from "@/lib/models/user"; // import User model

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const role = searchParams.get("role");
  const userID = searchParams.get("userID");

  if (!role || !userID) {
    return NextResponse.json(
      { success: false, data: null, message: "Missing role or userID" },
      { status: 400 }
    );
  }

  try {
    let data;

    if (role === "admin") {
      data = await Refferals.find()
        .populate("distributorId", "name") // from Users
        .populate("createdBy", "name");    // from Users
    } else if (role === "distributor" || role === "distributer") {
      // No need to fetch Distributor model anymore, directly filter by userID
      data = await Refferals.find({ distributorId: userID })
        .populate("distributorId", "name")
        .populate("createdBy", "name");
    } else {
      return NextResponse.json(
        { success: false, data: null, message: "Invalid role" },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { success: true, data, message: "Referrals fetched successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, data: null, message: "Server error" },
      { status: 500 }
    );
  }
}
