import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import Script from "next/script";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pan Card Application",
  description: "This is a Pan Card Creation and Renewal Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <Script
          id="otpless-sdk"
          src="https://otpless.com/v4/headless.js"
          data-appid={process.env.NEXT_PUBLIC_OTPLESS_APP_ID}
          strategy="lazyOnload"
          onLoad={() => console.log('OTPless SDK Loaded')}
        /> */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
