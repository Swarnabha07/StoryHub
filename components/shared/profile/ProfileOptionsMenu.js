"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function ProfileOptionsMenu({ currentUser }) {
  const router = useRouter();
  const { data: session } = useSession();

  const [isBlocked, setIsBlocked] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const sessionUserId = session?.user?.id;
  const profileUserId = currentUser?._id;

  const canBlockUser =
    Boolean(sessionUserId) &&
    Boolean(profileUserId) &&
    String(sessionUserId) !== String(profileUserId);

  useEffect(() => {
    if (!canBlockUser) {
      setIsBlocked(null);
      return;
    }

    const controller = new AbortController();

    async function fetchBlockStatus() {
      setIsBlocked(null);

      try {
        const response = await fetch(
          `/api/users/${encodeURIComponent(profileUserId)}/block`,
          {
            method: "GET",
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok || data.success !== true) {
          throw new Error(data.message || "Failed to check block status.");
        }

        setIsBlocked(Boolean(data.isBlocked));
      } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Fetch block status error:", error);
        setIsBlocked(null);
      }
    }

    fetchBlockStatus();

    return () => controller.abort();
  }, [canBlockUser, profileUserId]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      toast.success("Link copied to clipboard", {
        containerId: "ui",
      });
    } catch (error) {
      console.error("Copy profile link error:", error);

      toast.error("Failed to copy profile link. Please try again.", {
        containerId: "ui",
      });
    }
  }, []);

  const handleBlockUser = useCallback(async () => {
    if (!canBlockUser || !profileUserId || isBlocked !== false || isLoading) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `/api/users/${encodeURIComponent(profileUserId)}/block`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Failed to block this user.");
      }

      // Display the success toast before navigating away.
      toast.success(data.message || "User blocked successfully.", {
        containerId: "ui",
      });

      // Leave the blocked user's profile.
      router.replace("/");
    } catch (error) {
      console.error("Block user error:", error);

      toast.error(error.message || "Something went wrong. Please try again.", {
        containerId: "ui",
      });

      setIsLoading(false);
    }
  }, [canBlockUser, profileUserId, isBlocked, isLoading, router]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Profile options"
          className="cursor-pointer rounded-xl border border-gray-400 px-1.5 py-0.5 transition-all duration-300 hover:border-gray-950 hover:bg-gray-200"
        >
          <svg
            className="h-6 w-6 md:h-10 md:w-10"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            fill="#1f1f1f"
            aria-hidden="true"
          >
            <path d="M207.86-432Q188-432 174-446.14t-14-34Q160-500 174.14-514t34-14Q228-528 242-513.86t14 34Q256-460 241.86-446t-34 14Zm272 0Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-500 514-513.86t14 34Q528-460 513.86-446t-34-14Zm272 0Q732-432 718-446.14t-14-34Q704-500 718.14-514t34-14Q772-528 786-513.86t14 34Q800-460 785.86-446t-34-14Z" />
          </svg>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onSelect={copyLink}>
          Copy link to Profile
        </DropdownMenuItem>

        {canBlockUser && isBlocked !== true && (
          <>
            <DropdownMenuSeparator />

            <DropdownMenuItem
              disabled={isBlocked !== false || isLoading}
              onSelect={(event) => {
                // Keep the menu open while the request is processing.
                event.preventDefault();
                handleBlockUser();
              }}
              className="cursor-pointer text-red-600 focus:text-red-600"
            >
              {isBlocked === null
                ? "Checking status..."
                : isLoading
                  ? "Blocking..."
                  : "Block User"}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
