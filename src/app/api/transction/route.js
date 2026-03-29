import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/lib/models/user';
import Customer from '@/lib/models/customer';
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Transaction from '@/lib/models/transction';
import Wallet from '@/lib/models/wallet';
import { v4 as uuidv4 } from 'uuid';
import { revalidatePath } from "next/cache";



export async function addorminus(customerId, walletId, ammount, type,client_txn_id) {
  const userWallet = await Wallet.findOne({ customerId: customerId });
  let cumilative = 0
  if (type === "debit") {
    const walletbal = userWallet.ammount
    if (walletbal < ammount) {
      return {
        status: false,
        message: "Insufficient balance",
        error: "Insuficient balance in your wallet"
      }
    }
    cumilative = walletbal - ammount
  }
  try {
    const transaction = await Transaction.create({
      customerId,
      ammount,
      type,
      status: "Success",
      walletId,
      remark: "Success",
      cumilative,
      client_txn_id,
    });
    userWallet.ammount = transaction.cumilative;
    await userWallet.save();
    if (type === "credit") {
      return {
        status: "success",
        message: "Transaction is in Pending",
        transaction: transaction
      }
    } else {
      return {
        status: "success",
        message: "Transaction(recharge) successfull",
        transaction: transaction
      }
    }
  } catch (error) {
    return {
      status: "failed",
      message: "Transaction failed",
      error: error
    }
  }


}

export async function PUT(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);

  if (!session || !session.user || !session.user.id) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  const { ammount, type } = await req.json();
  if (!ammount || ammount <= 0) {
    return NextResponse.json({ success: false, message: "Invalid amount" }, { status: 400 });
  }
  const Ammount = String(ammount);
  const name = session?.user?.name
  const mobilenumber = session?.user?.mobileNumber
  const client_txn_id = "txn_" + uuidv4();

  const userId = session.user.id;
  const user = await User.findById(userId);
  const customer = await Customer.findOne({ userId: userId });
  const userWallet = await Wallet.findOne({ customerId: customer?._id });

  if (!user || !customer) {
    return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
  }
  if (!userWallet) {
    return NextResponse.json({ success: false, message: "Wallet not found" }, { status: 404 });
  }

  // const data ={
  //   "key": process.env.PAYMENT_GATEWAY_KEY,
  //   "client_txn_id": client_txn_id,
  //   "amount": Ammount,
  //   "p_info": "Test Product",
  //   "customer_name": name,
  //   "customer_mobile": mobilenumber,
  //   "redirect_url": "http://localhost:3000/ps"
  // }
  if (type === "credit") {
    // console.log("Ammount :" + Ammount)
    // console.log("ammount: " + ammount)

    if(ammount === 38 && user.isPanVerified===false && userWallet.ammount>=38){
      console.log("Pan verification process started");
      const type= "debit"
      const res = await addorminus(customer._id, userWallet._id, ammount, type, client_txn_id);
      if (res.status === "success") {
        user.isPanVerified= true;
        await user.save();
        revalidatePath("/");
        return NextResponse.json({ success: true, message: res.message, transaction: res.transaction }, { status: 200 });
      }
      return NextResponse.json({ success: false, message: res.message, error: res.error }, { status: 400 })
    }

    if(ammount === 50 && user.isInsuranceVerified===false && userWallet.ammount>=50){
      const type="debit"
      const res = await addorminus(customer._id, userWallet._id, ammount, type, client_txn_id);
      if (res.status === "success") {
        user.isInsuranceVerified= true;
        await user.save();
        revalidatePath("/");
        return NextResponse.json({ success: true, message: res.message, transaction: res.transaction }, { status: 200 });
      }
      return NextResponse.json({ success: false, message: res.message, error: res.error }, { status: 400 })
    }

    try {
      const response = await fetch("https://api.ekqr.in/api/create_order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "key": process.env.PAYMENT_GATEWAY_KEY,
          "client_txn_id": client_txn_id,
          "amount": Ammount,
          "p_info": "A Product",
          "customer_name": name,
          "customer_mobile": mobilenumber,
          "redirect_url": "http://emurecharge.in",
          "customer_email": "ram@gmail.com",
          "udf1": "user defined field 1",
          "udf2": "user defined field 2",
          "udf3": "user defined field 3"
        })
      });

      // console.log(JSON.stringify({
      //   "key": process.env.PAYMENT_GATEWAY_KEY, 
      //     "client_txn_id": client_txn_id,
      //     "amount": Ammount,
      //     "p_info": "A Product",
      //     "customer_name": name,
      //     "customer_mobile": mobilenumber,
      //     "redirect_url": "http://emurecharge.in",
      //     "customer_email": "ram@gmail.com",
      //     "udf1": "user defined field 1",
      //     "udf2": "user defined field 2",
      //     "udf3": "user defined field 3"
      // }))



      const result = await response.json();
      console.log("API Response:", result);
      if (result.status) {
        // Redirect user to payment URL
        const userWallet_ammount= userWallet.ammount
        const cumilative= userWallet_ammount+ammount

        const transaction = await Transaction.create({
          customerId: customer._id,
          ammount: Ammount,  
          type,
          status: "pending",
          walletId: userWallet._id,
          remark: "scuccess",
          cumilative: cumilative,  
          orderId: result.data.order_id,
          transactionId: client_txn_id
        });


        return NextResponse.json({
          success: true,
          message: "Transaction Pending",
          url: result.data.payment_url,
          transaction: transaction
        }, { status: 200 });
      } else {
        console.error("Payment Order Failed:");
        return NextResponse.json({ success: false, message: "payment order failed", error: result.msg }, { status: 400 })
      }
    } catch (error) {
      console.error("Payment Order Failed:");
      return NextResponse.json({ success: false, message: "payment order failed", error: "something went wrong"}, { status: 500 })
    }
    
  }


  try {
   if (type === "debit") {
      const res = await addorminus(customer._id, userWallet._id, ammount, type,client_txn_id);
      if (res.status === "success") {
        return NextResponse.json({ success: true, message: res.message, transaction: res.transaction }, { status: 200 });
      }
      return NextResponse.json({ success: false, message: res.message, error: res.error }, { status: 400 })
    }
  } catch (error) {
    console.error("Transaction Error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}


export async function GET(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session || !session.user || !session.user.id) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, {
      status:
        401
    });
  }
  try {
    if (session.user.role === "admin") {
      const allTrans = await Transaction.find({})
        .populate("customerId", "name -_id")
        .sort({ _id: -1 }); // Sorting in descending order (latest first)

      return NextResponse.json({ success: true, data: allTrans });
    } else if (session.user.role === "customer") {
      // console.log(session.user.id)
      const customer = await Customer.findOne({ userId: session.user.id });
      // const wallet = Wallet.findOne({customerId:customer._id})
      // console.log("wakket"+wallet)
      const customerTrans = await Transaction.find({ customerId: customer._id }).populate("customerId", "name -_id").sort({ _id: -1 });;
      // console.log(customerTrans)
      return NextResponse.json({ success: true, data: customerTrans });
    }
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }

}
