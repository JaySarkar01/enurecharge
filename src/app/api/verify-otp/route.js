import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const { phone, otp } = await req.json();

        if (!phone || !otp) {
            return NextResponse.json({ success: false, message: 'Phone and OTP are required' }, { status: 400 });
        }

        const response = await fetch('https://api.otpless.com/v1/auth/verify-otp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'client_id': process.env.OTPLESS_CLIENT_ID,
                'client_secret': process.env.OTPLESS_CLIENT_SECRET,
            },
            body: JSON.stringify({ phone, otp }),
        });

        const data = await response.json();

        if (data.success) {
            return NextResponse.json({ success: true }, { status: 200 });
        } else {
            return NextResponse.json({ success: false, message: 'Invalid OTP' }, { status: 401 });
        }
    } catch (error) {
        console.error('OTP Verification Error:', error);
        return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
    }
}
