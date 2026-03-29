import dbConnect from "@/lib/dbConnect";
import customers from "@/lib/models/customer"; // Ensure path is correct
import users from "@/lib/models/user"; // Ensure path is correct
import { NextResponse } from "next/server";


// ✅ PUT: Toggle isPanVerified and isInsuranceVerified based on customer.userId
export async function PUT(req, { params }) {
  await dbConnect();
  const { userId } = await params;

  try {
    // Fetch the customer by _id
    const customer = await customers.findById(userId);
    if (!customer || !customer.userId) {
      return NextResponse.json({ error: "Customer or linked user not found" }, { status: 404 });
    }

    // Find the user document using customer.userId
    const user = await users.findById(customer.userId);
    if (!user) {
      return NextResponse.json({ error: "Linked user not found" }, { status: 404 });
    }

    // Toggle the verification flags
    // user.isPanVerified = !user.isPanVerified;
    user.isInsuranceVerified = !user.isInsuranceVerified;

    await user.save();

    return NextResponse.json(
      {
        success: true,
        message: "Verification status toggled",
        data: {
          isPanVerified: user.isPanVerified,
          
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT toggle error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
