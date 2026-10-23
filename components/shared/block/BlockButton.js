"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function BlockButton({
  userId,
  initialIsBlocked = false,
  onBlockChange,
  className = "",
}) {
  const [isBlocked, setIsBlocked] = useState(initialIsBlocked);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsBlocked(initialIsBlocked);
  }, [initialIsBlocked]);

  const handleToggleBlock = async () => {
    if (!userId || isLoading) return;

    const nextIsBlocked = !isBlocked;
    setIsLoading(true);

    try {
      const response = await fetch(
        `/api/users/${encodeURIComponent(userId)}/block`,
        {
          method: nextIsBlocked ? "POST" : "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            `Failed to ${nextIsBlocked ? "block" : "unblock"} this user.`,
        );
      }

      setIsBlocked(nextIsBlocked);
      onBlockChange?.(nextIsBlocked, data);

      toast.success(
        data.message ||
          `User ${nextIsBlocked ? "blocked" : "unblocked"} successfully.`,
      );
    } catch (error) {
      console.error("Block/unblock user error:", error);

      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggleBlock}
      disabled={!userId || isLoading}
      aria-busy={isLoading}
      className={`inline-flex items-center justify-center rounded-full border px-2.5 py-1 md:px-5 md:py-1 text-xs md:text-lg font-medium shrink-0 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
        isBlocked
          ? "border-[#C5A572] bg-[#FFFDF9] text-[#5A2A27] hover:bg-[#f5eee5]"
          : "border-[#5A2A27] bg-[#5A2A27] text-white hover:bg-[#46201e]"
      } ${className}`}
    >
      {isLoading
        ? isBlocked
          ? "Unblocking..."
          : "Blocking..."
        : isBlocked
          ? "Unblock"
          : "Block"}
    </button>
  );
}
