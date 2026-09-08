import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import LibraryPageClient from "@/components/page/LibraryPageClient";

export const metadata = {
  title: "Library",
  description: "View and manage your bookmarked stories on StoryHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LibraryPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/");
  }

  let bookmarkedSet = new Set();

  if (session?.user?.id) {
    await connectDB();
    const user = await User.findById(session.user.id).select("bookmarks");

    if (user?.bookmarks) {
      bookmarkedSet = new Set(user.bookmarks.map((id) => id.toString()));
    }
  }

  return <LibraryPageClient bookmarkedIds={[...bookmarkedSet]} />;
}
