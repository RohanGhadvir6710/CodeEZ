import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import User from "@/models/User";
import connectDB from "@/db/connectDb";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
    // SIGN IN CALLBACK
    async signIn({ user, account }) {
      if (account.provider === "github") {
        await connectDB(); //  Ensure DB is connected

        // Check user existence using user.email
        const currentUser = await User.findOne({ email: user.email });

        if (!currentUser) {
          const newUser = new User({
            email: user.email,
            username: user.email.split("@")[0],
          });
          await newUser.save();
        }
      }

      return true;
    },

    // SESSION CALLBACK
    async session({ session }) {
      await connectDB();
      const dbUser = await User.findOne({ email: session.user.email });

      if (dbUser) {
        session.user.name = dbUser.username;
        session.user.id = dbUser._id; //  Optional but useful
      }

      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET, // Required to avoid [NO_SECRET]
});

export { handler as GET, handler as POST };
