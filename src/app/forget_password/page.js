'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Script from 'next/script';

export default function ForgotPassword() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // Step 1: Phone Input, Step 2: OTP Input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.OTPless) {
      window.OTPlessInstance = new window.OTPless((eventCallback) => {
        const EVENTS_MAP = {
          ONETAP: () => {
            console.log('OTP Verified:', eventCallback.response.token);
            router.push('/dashboard'); // Redirect upon successful login
          },
          OTP_AUTO_READ: () => {
            console.log('Auto-read OTP:', eventCallback.response.otp);
            setOtp(eventCallback.response.otp); // Auto-fill OTP field
          },
          FAILED: () => {
            console.log('OTP Failed:', eventCallback.response);
            setError('OTP verification failed. Try again.');
          },
          FALLBACK_TRIGGERED: () => {
            console.log('Fallback Triggered:', eventCallback.response);
          },
        };
        if (eventCallback.responseType in EVENTS_MAP) {
          EVENTS_MAP[eventCallback.responseType]();
        }
      });
    }else{
      console.log('fired!')
    }
  }, []);

  const phoneAuth = () => {
    console.log("Attempting OTP request for:", phone); // Debugging line
    if (window.OTPlessInstance) {
      window.OTPlessInstance.initiate({
        channel: 'PHONE',
        phone,
        countryCode: '+91',
      });
      console.log("OTP request sent!");
    } else {
      console.error("OTPlessInstance is not available.");
    }
  };

  const checkNumber = async () => {
    if (!phone.match(/^\d{10}$/)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/check-number', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await response.json();
      if (data.success) {
        phoneAuth();
        console.log("Phone authentication initiated");
        setStep(2);
      } else {
        setError('Phone number not found.');
      }
    } catch (err) {
      setError('Something went wrong. Try again.');
    }
    setLoading(false);
  };

  const verifyOtp = async () => {
    if (!otp.match(/^\d{4,6}$/)) {
      setError('Please enter a valid OTP.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp, phone }),
      });

      const data = await response.json();
      if (data.success) {
        console.log('OTP Verified:', data.token);
        router.push('/dashboard'); // Redirect upon successful login
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Try again.');
    }

    setLoading(false);
  };

  return (
    <>
      {/* Load OTPless SDK */}
      <Script
        id="otpless-sdk"
        src="https://otpless.com/v4/headless.js"
        data-appid="L94ECPE61J935QPP8RHR"
      />

      <div className="flex justify-center items-center h-screen bg-gray-100 px-4">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4 text-center">Forgot Password</h2>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          
          {step === 1 ? (
            <>
              <Input
                type="text"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mb-4"
              />
              <Button onClick={checkNumber} disabled={loading} className="w-full">
                {loading ? 'Checking...' : 'Send OTP'}
              </Button>
            </>
          ) : (
            <>
              <Input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="mb-4"
              />
              <Button onClick={verifyOtp} disabled={loading} className="w-full">
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
