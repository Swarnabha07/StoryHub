import UserPage from "@/components/page/UserPage";
import { getServerSession } from "next-auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { fetchUser } from "@/actions/useractions";
import { getSignedProfileImage } from "@/actions/getSignedProfileImage";

export async function generateMetadata({ params }) {
  const { username } = await params;

  const currentUser = await fetchUser(username);

  if (currentUser.error) {
    return {
      title: "Profile Not Found",
      description: "The requested StoryHub profile could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const displayName =
    currentUser.name?.trim() || currentUser.username?.trim() || username;

  const usernameValue = currentUser.username?.trim() || username;

  const description =
    currentUser.bio?.trim() ||
    `Explore ${displayName}'s stories and profile on StoryHub.`;

  const canonicalUsername = encodeURIComponent(usernameValue);

  return {
    title: `${displayName} (@${usernameValue})`,
    description,

    alternates: {
      canonical: `/profile/${canonicalUsername}`,
    },

    openGraph: {
      type: "profile",
      title: `${displayName} (@${usernameValue})`,
      description,
      url: `/profile/${canonicalUsername}`,
      siteName: "StoryHub",
    },

    twitter: {
      card: "summary",
      title: `${displayName} (@${usernameValue})`,
      description,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Page({ params }) {
  const { username } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/posts/user/${username}`,
    {
      cache: "no-store",
    },
  );

  const { posts } = await res.json();

  const session = await getServerSession(authOptions);

  let bookmarkedSet = new Set();
  let followingSet = new Set();

  if (session?.user?.id) {
    await connectDB();

    const user = await User.findById(session.user.id).select(
      "bookmarks following",
    );

    if (user?.bookmarks) {
      bookmarkedSet = new Set(user.bookmarks.map((id) => id.toString()));
    }

    if (user?.following) {
      followingSet = new Set(user.following.map((id) => id.toString()));
    }
  }

  const currentUser = await fetchUser(username);

  if (currentUser.error) {
    return (
      <div className="min-h-screen bg-[#FFFDF9]">
        <UserPage
          currentUser={null}
          posts={posts}
          bookmarkedIds={[...bookmarkedSet]}
          followingIds={[...followingSet]}
        />
      </div>
    );
  }

  const images = await getSignedProfileImage(currentUser._id);

  return (
    <div className="min-h-screen bg-[#FFFDF9]">
      <UserPage
        posts={posts}
        currentUser={currentUser}
        images={images}
        bookmarkedIds={[...bookmarkedSet]}
        followingIds={[...followingSet]}
      />
    </div>
  );
}
