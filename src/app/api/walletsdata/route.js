import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Wallet from '@/lib/models/wallet';

export async function GET(req) {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.id) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    if(session?.user?.role ==="admin"){
      const wallets = await Wallet.find().populate("customerId", "name");
      if(!wallets){
        return NextResponse.json({ success: false, message: 'No wallets found' }, { status: 404 });
      }
      return NextResponse.json({success:true,wallets},{ status: 200 });
    }
}
