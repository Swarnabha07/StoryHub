"use server";

import User from "@/models/User";
import { connectDB } from "@/lib/db";
import { canUsersInteract } from "@/lib/block/canUsersInteract";

export const fetchUser = async (username, viewerId = null) => {
  await connectDB();

  const user = await User.findOne({
    username,

    isDeleted: false,
  }).select("_id name username bio followersCount followingCount");

  if (!user) {
    return {
      error: "user not found",
    };
  }

  // If a viewer is provided, prevent blocked users from accessing
  // each other's profiles.
  if (viewerId) {
    const canInteract = await canUsersInteract(viewerId, user._id);

    if (!canInteract) {
      return {
        error: "user not found",
      };
    }
  }

  return user.toObject({
    flattenObjectIds: true,
  });
};
