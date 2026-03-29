import dbConnect from "@/lib/dbConnect";
import Customer from "@/lib/models/customer";
import TransRes from "@/lib/models/trans_res";
import Transaction from "@/lib/models/transction";
import User from "@/lib/models/user";
import Wallet from "@/lib/models/wallet";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req) {
    await dbConnect();

    try {
        
        const bodyText = await req.text();
        const formattedText = bodyText.replace(/\r\n/g, "&");
        const params = new URLSearchParams(formattedText);
        const data = Object.fromEntries(params.entries());
        const resString = JSON.stringify(data);
        const res_from_hook = await TransRes.create({
            response: resString,
            date: Date.now()
        });
        await res_from_hook.save();
        // Ensure `status` exists and is "success"
        if (data.status && data.status.trim() === "success") {
            // console.log(`Transaction successful: ₹${data.amount} received from ${data.customer_name}`);
            // console.log(data.client_txn_id);
            const amount = Number(data.amount.trim()); 

            const transaction = await Transaction.findOne({
                transactionId: data.client_txn_id
            });

            if (!transaction) {
                return NextResponse.json({ success: false, message: "Transaction Not Found" }, { status: 400 });
            }

            // const transactions = await Transaction.find({ customerId: transaction.customerId });
            // const len_of_Trans = transactions.length;
            // if (len_of_Trans === 1) {

            // const customer = await Customer.findById(transaction.customerId)

            // if (!customer) {
            //     return NextResponse.json({ success: false, message: "Customer Not Found" }, {
            //         status
            //             : 400
            //     });
            // }

            // const user = await User.findById(customer.userId)

            // if (!user) {
            //     return NextResponse.json({ success: false, message: "User Not Found" }, {
            //         status
            //             : 400
            //     });
            // }

            //     user.isVerified = true
            //     await user.save()

            // const trans_create = await Transaction.create({
            //       customerId:customer._id,
            //       ammount:amount,
            //       type:"debit",
            //       status: "success",
            //       walletId:transaction.walletId,
            //       remark: "success",
            //       cumilative:0,
            //     });

            //     await trans_create.save();

            //     if(trans_create){
            //         //update the session.user.isVerified true 
            //         revalidatePath("/");
            //         return NextResponse.json({ success: true, message: "User Verified", trans:trans_create }, {
            //             status: 200
            //             });
            //     }

            // return NextResponse.json({ success: true, message: "User Verified but debit transaction has not been initiated", trans:trans_create }, {
            //     status: 404
            //     });
            // }

            const customer = await Customer.findById(transaction.customerId)

            if (!customer) {
                return NextResponse.json({ success: false, message: "Customer Not Found" }, {
                    status
                        : 400
                });
            }

            const user = await User.findById(customer.userId)

            if (!user) {
                return NextResponse.json({ success: false, message: "User Not Found" }, {
                    status
                        : 400
                });
            }

            if (data.amount == 38 && user.isPanVerified === false) {

               
                const userWallet = await Wallet.findById(transaction.walletId);
                if (!userWallet) {
                    return NextResponse.json({ success: false, message: "User Wallet Not Found" }, { status: 400 });
                }
                // let cumilative=0
                // if(userWallet.ammount===0){
                //     cumilative=0;
                // }
                // cumilative= userWallet.ammount-data.amount

                const trans_create = await Transaction.create({
                    customerId: customer._id,
                    ammount: data.amount,
                    type: "debit",
                    status: "success",
                    walletId: transaction.walletId,
                    remark: "Activate Pan",
                    cumilative: userWallet.ammount,
                    orderId: data.id,
                    transactionId: data.upi_txn_id
                });
                
                user.isPanVerified = true;
                await user.save();

                revalidatePath("/");

                return NextResponse.json(
                    { success: true, message: "User Verified", trans: trans_create },
                    { status: 200 }
                );
            }


            if (data.amount == 50 && user.isInsuranceVerified === false) {
                user.isInsuranceVerified = true;
                await user.save();
                const userWallet = await Wallet.findById(transaction.walletId);
                if (!userWallet) {
                    return NextResponse.json({ success: false, message: "User Wallet Not Found" }, { status: 400 });
                }

                const trans_create = await Transaction.create({
                    customerId: customer._id,
                    ammount: data.amount,
                    type: "debit",
                    status: "success",
                    walletId: transaction.walletId,
                    remark: "Activate Banner and Insurance",
                    cumilative: userWallet.ammount,
                    orderId: data.id,
                    transactionId: data.upi_txn_id //not our created transaction Id it's a UPI Transaction id
                });

                revalidatePath("/");

                return NextResponse.json(
                    { success: true, message: "User Verified", trans: trans_create },
                    { status: 200 }
                );
            }



            const userWallet = await Wallet.findById(transaction.walletId);
            if (!userWallet) {
                return NextResponse.json({ success: false, message: "User Wallet Not Found" }, { status: 400 });
            }


            transaction.status = "Success";
            transaction.cumilative = userWallet.ammount + amount;

            await transaction.save(); // Save transaction update

            userWallet.ammount = transaction.cumilative;
            await userWallet.save(); // Save wallet update

            return NextResponse.json({ success: true, message: data.remark }, { status: 200 });

        } else {
            console.log("Transaction failed or pending.");
            return NextResponse.json({ success: false, message: data.remark || "Transaction failed" }, { status: 400 });
        }

    } catch (error) {
        console.error("Error processing webhook:", error);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}
