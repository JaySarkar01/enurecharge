import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/dbConnect';
import User from '@/lib/models/user';
import Customer from '@/lib/models/customer';
import Distributer from '@/lib/models/distributer';
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PUT(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);

  if (!session || !session.user || !session.user.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }



  const { currentPassword, newPassword } = await req.json();
  const userId = session.user.id;

  if (!currentPassword || !newPassword) {
    return NextResponse.json({sucess:false, message: 'All fields are required' }, { status: 400 });
  }

  try {
  // Find the user
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return NextResponse.json({ success: false, message: 'Incorrect current password' }, { status: 400 });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update in User model
    user.password = hashedPassword;
    await user.save();

    // Update in Customer model (if exists)
    await Customer.findOneAndUpdate({ userId }, { password: hashedPassword });

    // Update in Distributer model (if exists)
    await Distributer.findOneAndUpdate({ userId }, { password: hashedPassword });

    return NextResponse.json({ success: true, message: 'Password updated successfully' }, { status: 200 });
  } catch (error) {
    console.error("Error updating password:", error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
