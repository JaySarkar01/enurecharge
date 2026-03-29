import dbConnect from "@/lib/dbConnect";
import Documents from "@/lib/models/document";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

// Disable body parsing for file uploads (optional if using edge or Next.js 14+)
export const config = {
  api: {
    bodyParser: false,
  },
};

// ✅ GET: Fetch document by ID
export async function GET(_, { params }) {
  await dbConnect();
  const { id } = params;

  if (!id) {
    return NextResponse.json({ error: "Document ID is required" }, { status: 400 });
  }

  try {
    const doc = await Documents.findById(id);
    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: doc }, { status: 200 });
  } catch (err) {
    console.error("GET error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// ✅ PUT: Update status, remark, and optionally receipt file
export async function PUT(req, { params }) {
  await dbConnect();
  const { id } = params;

  try {
    const form = await req.formData();
    const status = form.get("status");
    const remark = form.get("remark");
    const receipt = form.get("receipt"); // File object

    if (!status && !remark && !receipt) {
      return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
    }

    const updateFields = {};
    if (status) updateFields.status = status;
    if (remark) updateFields.remark = remark;

    if (receipt && typeof receipt.name === "string") {
      const buffer = Buffer.from(await receipt.arrayBuffer());
      const filename = `${uuidv4()}-${receipt.name.replace(/\s+/g, "_")}`;
      const uploadDir = path.join(process.cwd(), "uploads", "receipt");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);

      updateFields.receipt = filename;
    }

    const updatedDocument = await Documents.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true }
    );

    if (!updatedDocument) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updatedDocument }, { status: 200 });
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json({ error: "Error updating document" }, { status: 500 });
  }
}
