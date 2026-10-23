import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import User from "@/models/User";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const currentUserId = session.user.id;
    const { id: targetUserId } = await params;

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user ID.",
        },
        { status: 400 },
      );
    }

    if (String(currentUserId) === String(targetUserId)) {
      return NextResponse.json({
        success: true,
        isBlocked: false,
      });
    }

    const targetUserExists = await User.exists({
      _id: targetUserId,
      isDeleted: false,
    });

    if (!targetUserExists) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    const blockedRelationship = await User.exists({
      _id: currentUserId,
      blockedUsers: targetUserId,
    });

    return NextResponse.json({
      success: true,
      isBlocked: Boolean(blockedRelationship),
    });
  } catch (error) {
    console.error("Check block status error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while checking block status.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request, { params }) {
  try {
    await connectDB();

    // Authenticate the current user
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const currentUserId = session.user.id;
    const { id } = await params;
    const targetUserId = id;

    // Prevent users from blocking themselves
    if (currentUserId === targetUserId) {
      return NextResponse.json(
        {
          success: false,
          message: "You cannot block yourself.",
        },
        { status: 400 },
      );
    }

    // Find the target user
    const targetUser = await User.findOne({
      _id: targetUserId,
      isDeleted: false,
    }).select("_id username");

    if (!targetUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    // Block the target user
    const updatedUser = await User.findByIdAndUpdate(
      currentUserId,
      {
        $addToSet: {
          blockedUsers: targetUserId,
        },
        $pull: {
          following: targetUserId,
          followers: targetUserId,
        },
      },
      {
        new: true,
      },
    ).select("blockedUsers followers following followersCount followingCount");

    if (!updatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    // Remove the reciprocal follow relationship from the target user
    await User.findByIdAndUpdate(targetUserId, {
      $pull: {
        following: currentUserId,
        followers: currentUserId,
      },
    });

    // Update counts for both users
    await User.bulkWrite([
      {
        updateOne: {
          filter: { _id: currentUserId },
          update: {
            $set: {
              followingCount: updatedUser.following.length,
              followersCount: updatedUser.followers.length,
            },
          },
        },
      },
      {
        updateOne: {
          filter: { _id: targetUserId },
          update: [
            {
              $set: {
                followingCount: {
                  $size: "$following",
                },
                followersCount: {
                  $size: "$followers",
                },
              },
            },
          ],
        },
      },
    ]);

    return NextResponse.json(
      {
        success: true,
        message: `@${targetUser.username} has been blocked.`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Block user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while blocking the user.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    // Authenticate the current user
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const currentUserId = session.user.id;
    const { id } = await params;
    const targetUserId = id;

    // Prevent users from trying to unblock themselves
    if (currentUserId === targetUserId) {
      return NextResponse.json(
        {
          success: false,
          message: "You cannot unblock yourself.",
        },
        { status: 400 },
      );
    }

    // Check whether the target user exists
    const targetUser = await User.findOne({
      _id: targetUserId,
      isDeleted: false,
    }).select("_id username");

    if (!targetUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    // Remove the target user from the current user's blocked list
    const updatedUser = await User.findByIdAndUpdate(
      currentUserId,
      {
        $pull: {
          blockedUsers: targetUserId,
        },
      },
      {
        new: true,
      },
    ).select("blockedUsers");

    if (!updatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: `@${targetUser.username} has been unblocked.`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Unblock user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while unblocking the user.",
      },
      { status: 500 },
    );
  }
}
