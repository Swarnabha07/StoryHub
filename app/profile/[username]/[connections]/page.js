import { getServerSession } from "next-auth";
import { getUserConnections } from "@/lib/connections/getFollowersOrFollowing";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { fetchUser } from "@/actions/useractions";
import ProfileNotFound from "@/components/shared/profile/ProfileNotFound";
import ConnectionsClient from "@/components/page/ConnectionsClient";
import { getMutualFollowers } from "@/lib/connections/getMutualFollowers";
import { redirect } from "next/navigation";
import { getSuggestedUsers } from "@/lib/connections/getSuggestedUsers";
import { attachProfileImages } from "@/lib/attachProfileImages";

const connectionTypes = {
  followers: "Followers",
  following: "Following",
  mutuals: "Mutual Followers",
  suggested: "Suggested Users",
};

export async function generateMetadata({ params }) {
  const { username, connections } = await params;

  const connectionTitle = connectionTypes[connections];

  if (!connectionTitle) {
    return {
      title: "Profile Not Found",
      description: "The requested StoryHub profile page could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const session = await getServerSession(authOptions);
  const profileUser = await fetchUser(username, session?.user?.id);

  if (profileUser.error) {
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
    profileUser.name?.trim() || profileUser.username?.trim() || username;

  return {
    title: `${connectionTitle} | ${displayName}`,
    description: `View ${connectionTitle.toLowerCase()} for ${displayName} on StoryHub.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ConnectionsPage({ params }) {
  const session = await getServerSession(authOptions);

  // if (!session) {
  //   redirect("/");
  // }

  const { username, connections } = await params;

  if (!connectionTypes[connections]) {
    return <ProfileNotFound />;
  }

  const profileUser = await fetchUser(username, session?.user?.id);

  if (profileUser.error) {
    return <ProfileNotFound />;
  }

  let result;

  if (connections === "followers" || connections === "following") {
    result = await getUserConnections({
      username,
      type: connections,
      viewerId: session?.user?.id,
      limit: 10,
    });
  } else if (connections === "mutuals") {
    result = await getMutualFollowers({
      username,
      viewerId: session?.user?.id,
      limit: 10,
    });
  } else if (connections === "suggested") {
    result = await getSuggestedUsers({
      viewerId: session?.user?.id,
      limit: 10,
    });
  }

  if (!result) {
    return <ProfileNotFound />;
  }

  const usersWithImages = await attachProfileImages(result.users);

  return (
    <ConnectionsClient
      initialUsers={usersWithImages}
      nextCursor={result.nextCursor}
      initialHasMore={result.hasMore}
      type={connections}
      profileUser={{
        username: profileUser.username,
        name: profileUser.name,
        typeCount:
          connections === "followers"
            ? profileUser.followersCount
            : connections === "following"
              ? profileUser.followingCount
              : result.mutualFollowersCount,
      }}
    />
  );
}
