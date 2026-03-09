import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; // adjust path if needed
import connectDB from "@/db/connectDb";
import User from "@/models/User";

export async function POST(req) {
  await connectDB();

  // Get current session user
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const { algorithmName } = await req.json();

  // Update user’s view count and log the algorithm
  await User.findOneAndUpdate(
    { email: session.user.email },
    {
      $inc: { simulationsViewed: 1 },
      $push: { viewedSimulations: { algorithmName } },
    }
  );

  return new Response(JSON.stringify({ message: "Simulation count updated" }), { status: 200 });
}
