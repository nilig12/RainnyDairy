import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/lib/models/User";

export const authOptions = {
  providers: [
    // ── Email + Password ──
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({ email: credentials.email });
        if (!user || !user.password) throw new Error("Invalid email or password");
        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) throw new Error("Invalid email or password");
        return { id: user._id.toString(), name: user.name, email: user.email, role: user.role, avatar: user.avatar };
      },
    }),

    // ── Google ──
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // ── GitHub ──
    GitHubProvider({
      clientId:     process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    // Save/update OAuth users in MongoDB on first sign-in
    async signIn({ user, account }) {
      if (account?.provider === "google" || account?.provider === "github") {
        try {
          await connectDB();
          const existing = await User.findOne({ email: user.email });
          if (!existing) {
            await User.create({
              name:   user.name,
              email:  user.email,
              avatar: user.image || "",
              [`${account.provider}Id`]: user.id,
            });
          }
        } catch (err) {
          console.error("MongoDB save error:", err.message);
          // Still allow login even if DB save fails
        }
      }
      return true;
    },

    // Add role + id to JWT
    async jwt({ token, user }) {
      if (user) {
        token.id   = user.id;
        token.role = user.role || "user";
      }
      return token;
    },

    // Expose id + role in session
    async session({ session, token }) {
      session.user.id   = token.id;
      session.user.role = token.role;
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error:  "/login",
  },

  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
