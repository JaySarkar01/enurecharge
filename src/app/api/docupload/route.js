import fs from "fs";
import path from "path";
import { writeFile } from "fs/promises";
import { v4 as uuidv4 } from "uuid";
import dbConnect from "@/lib/dbConnect";
import Document from "@/lib/models/document";
import { NextResponse } from "next/server";
import Customer from "@/lib/models/customer";
import Wallet from "@/lib/models/wallet";
import Price from "@/lib/models/price";
import { addorminus } from "../transction/route";
import Refferals from "@/lib/models/refferals";

export async function POST(req) {
  await dbConnect();
  try {
    const formData = await req.formData();
    const type = await formData.get("type");
    const category = await formData.get("category");
    const panOption = await formData.get("panOption");
    // const ammount = await formData.get("ammount");
    let ammount;

    // Extract form data fields
    const userId = await formData.get("userId");
    const customer = await Customer.findOne({ userId });
    const userWallet = await Wallet.findOne({ customerId: customer._id });
    const price = await Price.findOne();

    if (!price) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Price document not found in database.",
        }),
        { status: 500 }
      );
    }

    console.log("category :" + category);
    console.log("category :" + panOption);
    console.log("price : " + price);
    let pointsValue = 0;

    if (panOption === "New PAN Card") {
      ammount = price.newPenPrice;
      pointsValue = price.R_panPrice;
    } else if (panOption === "PAN Card Renewal") {
      ammount = price.renewalPenPrice;
      pointsValue = price.R_panPrice;
    } else {
      ammount = price.insurancePrice;
      pointsValue = price.R_insurancePrice;
    }

    console.log("ammount: " + ammount);
    const res = await addorminus(customer._id, userWallet._id, ammount, type);
    if (res.status === false || res.status === "failed") {
      return NextResponse.json(
        { success: false, message: res.message, error: res.error },
        { status: 400 }
      );
    }

    const name = formData.get("name");
    const email = formData.get("email");
    const dob = formData.get("dob");
    const fatherName = formData.get("fatherName");
    const mobile = formData.get("mobile");
    const status = formData.get("status");
    const remark = formData.get("remark") || "";
    const createdBy = formData.get("createdBy");
    const bikeNo = formData.get("bikeNo");

    // Extract files
    const photo = formData.get("photo");
    const fomeFront = formData.get("fomeFront");
    const signImage = formData.get("signImage");
    const fomeBack = formData.get("fomeBack");
    const aadharFront = formData.get("aadharFront"); // ✅ Now declared
    const previousPanImage = formData.get("previousPanImage");
    const blueBookImage = formData.get("blueBookImage");
    const receiptImage = formData.get("receipt");



    if (name && mobile) {
      try {
        await Refferals.create({
          name,
          mobileNumber: mobile,
          distributorId: customer.createdBy, // Assuming customer._id is the distributor ID
          createdBy,
          points: pointsValue,
        });
      } catch (refferalErr) {
        console.warn(
          "⚠️ Failed to save refferal (may already exist):",
          refferalErr.message
        );
        // You can skip throwing error here if duplicate is allowed to fail silently
      }
    }
    // Function to save a file and return its path
    async function saveFile(file, subDir) {
      if (!file || file.size === 0) return ""; // If no file uploaded, return empty string

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Get file extension
      const ext = path.extname(file.name).toLowerCase();
      const fileName = `${uuidv4()}${ext}`; // Generate unique filename
      const folderPath = path.join(process.cwd(), "uploads", subDir);

      // Create directory if it doesn't exist
      if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
      }

      const filePath = path.join(folderPath, fileName);
      await writeFile(filePath, buffer);

      return `/uploads/${subDir}/${fileName}`; // Relative path for frontend
    }

    // Save files
    const photoPath = await saveFile(photo, "photo");
    const signPath = await saveFile(signImage, "sign");
    const fomeBackPath = await saveFile(fomeBack, "fomeBackBack");
    const aadharFrontPath = await saveFile(aadharFront, "aadharfront");
    const blueBookPath = await saveFile(blueBookImage, "bluebook");
    const previousPanImagePath = await saveFile(
      previousPanImage,
      "previouspan"
    );
    const fomeFrontPath = await saveFile(fomeFront, "fomeFrontimage");
    const receiptPath = await saveFile(receiptImage, "receipt");
    // Create document in MongoDB
    const newDoc = await Document.create({
      category,
      name,
      dob,
      fatherName,
      panOption,
      mobile,
      status: status || "Pending",
      remark,
      createdBy,
      photo: photoPath,
      email,
      bikeNo,
      previousPanImage: previousPanImagePath,
      fomeFront: fomeFrontPath,
      fomeBack: fomeBackPath,
      signImage: signPath,
      blueBookImage: blueBookPath,
      receiptImage: receiptPath,
      aadharFront: aadharFrontPath,
    });

    return new Response(JSON.stringify({ success: true, data: newDoc }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error processing form submission:", error);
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

export async function GET(req) {
  try {
    await dbConnect(); // Ensure database connection

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");
    const userID = searchParams.get("userID");

    if (!role || !userID) {
      return NextResponse.json(
        { success: false, message: "Missing role or userID" },
        { status: 400 }
      );
    }

    let documents = [];

    if (role === "admin") {
      // ✅ Fetch all documents for admin
      documents = await Document.find({})
        .populate("createdBy", "name")
        .sort({ createdAt: -1 });
    } else if (role === "customer") {
      // ✅ Fetch documents created by the user (customer)
      documents = await Document.find({ createdBy: userID }).sort({
        createdAt: -1,
      });
    } else {
      return NextResponse.json(
        { success: false, message: "Invalid role" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: true, data: documents },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error fetching data:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
