import User from "@/models/User";

/**
 * Determines whether two users are allowed to interact with each other.
 *
 * Returns false if either user has blocked the other.
 */
export async function canUsersInteract(userId1, userId2) {
  try {
    // A user should not need to interact with themselves.
    if (userId1.toString() === userId2.toString()) {
      return true;
    }

    const users = await User.find({
      _id: { $in: [userId1, userId2] },
      isDeleted: false,
    })
      .select("_id blockedUsers")
      .lean();

    // Both users must exist and be active.
    if (users.length !== 2) {
      return false;
    }

    const user1 = users.find(
      (user) => user._id.toString() === userId1.toString(),
    );

    const user2 = users.find(
      (user) => user._id.toString() === userId2.toString(),
    );

    if (!user1 || !user2) {
      return false;
    }

    const user1BlockedUser2 = user1.blockedUsers.some(
      (blockedId) => blockedId.toString() === userId2.toString(),
    );

    const user2BlockedUser1 = user2.blockedUsers.some(
      (blockedId) => blockedId.toString() === userId1.toString(),
    );

    // If either user has blocked the other, interaction is not allowed.
    if (user1BlockedUser2 || user2BlockedUser1) {
      return false;
    }

    return true;
  } catch (error) {
    console.error("canUsersInteract error:", error);

    // Fail closed for access-control logic.
    return false;
  }
}
