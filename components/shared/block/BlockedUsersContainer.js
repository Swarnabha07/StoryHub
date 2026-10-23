"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import BlockedUserItem from "./BlockedUserItem";

export default function BlockedUsersContainer() {
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [totalBlockedUsers, setTotalBlockedUsers] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBlockedUsers = useCallback(async (signal) => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(
        "/api/profile/blocked-users?page=1&limit=3",
        {
          method: "GET",
          cache: "no-store",
          signal,
        },
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to load blocked users.");
      }

      const recentUsers = (
        Array.isArray(data.blockedUsers) ? data.blockedUsers : []
      ).filter((user) => user && user._id && user.username);

      setBlockedUsers(recentUsers);

      const totalUsers = data.pagination?.totalUsers;

      if (Number.isFinite(totalUsers) && totalUsers >= 0) {
        setTotalBlockedUsers(totalUsers);
      } else {
        // Fallback for API responses without pagination metadata.
        setTotalBlockedUsers(recentUsers.length);
      }
    } catch (err) {
      if (err.name === "AbortError") return;

      console.error("Fetch blocked users error:", err);
      setError(
        err.message || "Something went wrong while loading blocked users.",
      );
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchBlockedUsers(controller.signal);

    return () => controller.abort();
  }, [fetchBlockedUsers]);

  const handleUnblocked = useCallback(() => {
    // Refresh the first page so another blocked user fills the vacancy.
    // The total count and "View all" visibility are refreshed as well.
    fetchBlockedUsers();
  }, [fetchBlockedUsers]);

  return (
    <section className="w-full border-b border-[#d3d3d3] py-10 md:px-4">
      <div className="mb-10 flex items-center gap-3">
        {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5eee5] text-[#5A2A27]">
          <ShieldBan size={20} />
        </div> */}
        <div>
          <h2 className="text-lg font-bold md:text-2xl">Blocked users</h2>
          <p className="mt-1 text-sm text-[#6b625e]">
            Manage the people you have blocked on StoryHub.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4" aria-label="Loading blocked users">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex animate-pulse items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#eee7df]" />
                <div className="space-y-2">
                  <div className="h-3 w-28 rounded bg-[#eee7df]" />
                  <div className="h-3 w-20 rounded bg-[#f3eee8]" />
                </div>
              </div>
              <div className="h-8 w-16 rounded-full bg-[#eee7df]" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="py-3">
          <p className="text-sm text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => {
              const controller = new AbortController();
              fetchBlockedUsers(controller.signal);
            }}
            className="mt-2 text-sm font-medium text-[#5A2A27] underline"
          >
            Try again
          </button>
        </div>
      ) : blockedUsers.length === 0 ? (
        <p className="rounded-lg bg-[#faf7f2] px-4 py-5 text-sm text-[#6b625e]">
          You haven&apos;t blocked anyone yet.
        </p>
      ) : (
        <div className="space-y-4">
          {blockedUsers.map((user) => (
            <BlockedUserItem
              key={user._id}
              user={user}
              onUnblocked={handleUnblocked}
            />
          ))}
        </div>
      )}

      {!isLoading && !error && totalBlockedUsers > 3 && (
        <div className="mt-5 border-t border-[#eee5dc] pt-4">
          <Link
            href="/settings/blocked-users"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5A2A27] transition-colors hover:text-[#46201e] hover:underline md:text-sm"
          >
            <span>View all blocked users</span>
            <ArrowDownRight size={16} />
          </Link>
        </div>
      )}
    </section>
  );
}
