"use client";

import Image from "next/image";
import Link from "next/link";
import BlockButton from "./BlockButton";

export default function BlockedUserItem({ user, onUnblocked, className = "" }) {
  if (!user?._id || !user?.username) {
    return null;
  }

  const handleBlockChange = (isBlocked) => {
    // This component represents users who are already blocked.
    // Remove the user from the parent's list after a successful unblock.
    if (!isBlocked) {
      onUnblocked?.(user._id);
    }
  };

  return (
    <div
      className={`group flex items-center justify-between gap-3 ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-6">
        <Link
          href={`/profile/${user.username}`}
          className="shrink-0"
          aria-label={`View ${user.name || user.username}'s profile`}
        >
          <Image
            src={user.profileImageUrl || "/defaultAvatar.png"}
            width={40}
            height={40}
            className="h-[42px] w-[42px] rounded-full border border-[#e8e2dd] bg-white object-cover md:h-[52px] md:w-[52px] lg:h-[62px] lg:w-[62px]"
            alt={user.username}
            unoptimized
          />
        </Link>

        <div className="min-w-0">
          <Link
            href={`/profile/${user.username}`}
            className="block max-w-[150px] truncate text-xs font-medium text-[#1f1f1f] transition-colors duration-200 group-hover:text-[#5A2A27] md:max-w-none md:text-xl"
          >
            {user.name || user.username}
          </Link>

          <p className="max-w-[150px] truncate text-[11px] text-[#6b625e] md:max-w-none md:text-lg">
            @{user.username}
          </p>
        </div>
      </div>

      <BlockButton
        userId={user._id}
        initialIsBlocked={true}
        onBlockChange={handleBlockChange}
        className="shrink-0"
      />
    </div>
  );
}
