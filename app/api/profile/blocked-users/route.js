import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import User from "@/models/User";
import { authOptions } from "../../auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import { attachProfileImages } from "@/lib/attachProfileImages";

export async function GET(request) {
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

    const { searchParams } = request.nextUrl;

    const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const requestedLimit = Number.parseInt(
      searchParams.get("limit") || "10",
      10,
    );

    const page =
      Number.isSafeInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1;

    // Keep page sizes bounded.
    const limit =
      Number.isSafeInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 50)
        : 10;

    const user = await User.findOne({
      _id: session.user.id,
      isDeleted: false,
    })
      .select("blockedUsers")
      .lean();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 },
      );
    }

    // The stored array is oldest to newest.
    // Reverse it so pagination always starts with the newest blocked user.
    const orderedIds = (user.blockedUsers || [])
      .filter(Boolean)
      .map((blockedUserId) => String(blockedUserId))
      .reverse();

    // Resolve valid, non-deleted users while preserving the original array order.
    const populatedUsers = orderedIds.length
      ? await User.find({
          _id: { $in: orderedIds },
          isDeleted: false,
        })
          .select("name username bio profileImagePath")
          .lean()
      : [];

    const usersById = new Map(
      populatedUsers.map((blockedUser) => [
        String(blockedUser._id),
        blockedUser,
      ]),
    );

    const validUsers = orderedIds
      .map((id) => usersById.get(id))
      .filter((blockedUser) => blockedUser && blockedUser.username);

    const totalUsers = validUsers.length;
    const totalPages = Math.ceil(totalUsers / limit);
    const startIndex = (page - 1) * limit;

    const pageUsers = validUsers.slice(startIndex, startIndex + limit);

    const updatedUsers = await attachProfileImages(pageUsers);

    return NextResponse.json(
      {
        success: true,
        blockedUsers: updatedUsers || [],
        pagination: {
          page,
          limit,
          totalUsers,
          totalPages,
          hasMore: startIndex + pageUsers.length < totalUsers,
          nextPage:
            startIndex + pageUsers.length < totalUsers ? page + 1 : null,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get blocked users error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while fetching blocked users.",
      },
      { status: 500 },
    );
  }
}
