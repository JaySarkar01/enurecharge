import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import User from "@/lib/models/user";

export async function POST(req) {
    await dbConnect();
    try {
        const { phone } = await req.json();
        
        // Use findOne() instead of find(), and await the result
        const userExists = await User.findOne({ mobileNumber: phone });

        if (!userExists) {
            return NextResponse.json({ success: false, message: "User not found in the database" }, { status: 404 });
        }

        return NextResponse.json({ success: true, user: userExists }, { status: 200 });
    } catch (error) {
        console.error("Error checking user:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}



