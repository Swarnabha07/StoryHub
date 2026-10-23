import User from "@/models/User";

/**
 * Returns all user IDs that should be hidden from the current user.
 *
 * This includes:
 * - Users blocked by the current user
 * - Users who have blocked the current user
 */
export async function getBlockedUserIds(userId) {
  const [currentUser, usersWhoBlockedCurrentUser] = await Promise.all([
    User.findOne({
      _id: userId,
      isDeleted: false,
    })
      .select("blockedUsers")
      .lean(),

    User.find({
      blockedUsers: userId,
      isDeleted: false,
    })
      .select("_id")
      .lean(),
  ]);

  const blockedByCurrentUser = currentUser?.blockedUsers || [];

  const blockedCurrentUser = usersWhoBlockedCurrentUser.map((user) => user._id);

  return [
    ...new Set(
      [...blockedByCurrentUser, ...blockedCurrentUser].map((id) =>
        id.toString(),
      ),
    ),
  ];
}
