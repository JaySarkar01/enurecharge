import dbConnect from "@/lib/dbConnect";
import Distributer from "@/lib/models/distributer";
import User from "@/lib/models/user";
import { hash } from "bcryptjs";
import Customer from "@/lib/models/customer";

export async function GET() {
  try {
    await dbConnect();
    const distributors = await Distributer.find({}, "name mobileNumber email status").lean();

    return new Response(
      JSON.stringify({ success: true, data: distributors }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    console.log("Connecting to database...");
    await dbConnect();
    console.log("✅ Connected to database");

    const body = await req.json();
    const { name, mobileNumber, password, email, status, createdBy } = body;

    if (!name || !mobileNumber || !password || !email) {
      return new Response(
        JSON.stringify({ success: false, message: "❌ Missing required fields" }),
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ mobileNumber });
    if (existingUser) {
      return new Response(
        JSON.stringify({ success: false, message: "User already exists in the database" }),
        { status: 400 }
      );
    }

    const hashedPassword = await hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      mobileNumber,
      password: hashedPassword,
      role: "distributer",
    });

    console.log("✅ User Created:", newUser);

    // Create customer
    const newCustomer = await Customer.create({
      name,
      mobileNumber,
      password: hashedPassword,
      userId: newUser._id,
      createdBy
    });

    // Create distributor
    const newDistributer = await Distributer.create({
      name,
      mobileNumber,
      password: hashedPassword,
      email,
      status,
      userId: newUser._id,
    });

    console.log("✅ Distributer Created:", newDistributer);

    return new Response(
      JSON.stringify({ success: true, data: newDistributer }),
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error creating user and distributer:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Internal Server Error",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}
