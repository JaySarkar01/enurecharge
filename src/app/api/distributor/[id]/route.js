import dbConnect from "@/lib/dbConnect";
import Distributer from "@/lib/models/distributer";
import { hash } from "bcryptjs";

export async function PUT(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const { name, mobileNumber, password, email, status } = body;

    const updateData = {
      name,
      mobileNumber,
      email,
      status,
    };

    if (password) {
      updateData.password = await hash(password, 10);
    }

    const updated = await Distributer.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updated) {
      return new Response(JSON.stringify({ success: false, message: "Distributor not found" }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify({ success: true, data: updated }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: error.message }), {
      status: 500,
    });
  }
}
