import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/lib/models/user";
import Distributer from "@/lib/models/distributer";
import dbConnect from "@/lib/dbConnect";
import { compare } from "bcryptjs";
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        mobileNumber: {
          label: "Mobile Number",
          type: "text",
          required: true,
          name: "mobileNumber",
        },
        password: {
          label: "Password",
          type: "password",
          required: true,
          name: "password",
        },
      },

      async authorize(credentials) {
        console.log("Connecting to DB...");
        await dbConnect();

        const user = await User.findOne({
          mobileNumber: credentials.mobileNumber,
        });

        if (!user) {
          throw new Error("User not found");
        }

        // ✅ Only check status if user is a Distributer
        if (user.role === "distributer") {
          const distributor = await Distributer.findOne({ userId: user._id });

          if (!distributor || distributor.status !== "Active") {
            throw new Error("Your account is inactive. Please contact admin.");
          }
        }

        const isValid = await compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error("Invalid credentials");
        }

        return {
          id: user._id.toString(),
          name: user.name,
          mobileNumber: user.mobileNumber,
          role: user.role,
          isPanVerified: user.isPanVerified,
          isInsuranceVerified: user.isInsuranceVerified,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/", // Custom login page route
    // Redirect after sign-out
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.role = user.role;
        token.mobileNumber = user.mobileNumber;
        token.isPanVerified = user.isPanVerified;
        token.isInsuranceVerified = user.isInsuranceVerified;
      } else {
        // ✅ Fetch latest `isVerified` from the database
        await dbConnect();
        const updatedUser = await User.findById(token.id);
        if (updatedUser) {
          token.isPanVerified = updatedUser.isPanVerified;
          token.isInsuranceVerified = updatedUser.isInsuranceVerified;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.id,
          name: token.name,
          role: token.role,
          mobileNumber: token.mobileNumber,
          isPanVerified: token.isPanVerified,
          isInsuranceVerified: token.isInsuranceVerified,
        };
      }
      // console.log("🔹 Session Data:", session); // Debugging
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
