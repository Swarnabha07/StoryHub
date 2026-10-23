"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, RefreshCw, ShieldBan, LoaderCircle } from "lucide-react";
import { Lora } from "next/font/google";

import Navbar from "../layout/Navbar";
import Sidebar from "../layout/Sidebar";
import { useStore } from "@/Store/store";
import BlockedUserItem from "@/components/shared/block/BlockedUserItem";

const lora = Lora({
  weight: "600",
  subsets: ["latin"],
});

const PAGE_LIMIT = 10;

export default function BlockedUsersPage() {
  const { isSidebarOpen, setIsSidebarOpen } = useStore();

  const [blockedUsers, setBlockedUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [loadMoreError, setLoadMoreError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [nextPage, setNextPage] = useState(2);
  const [hasMore, setHasMore] = useState(false);
  const [totalUsers, setTotalUsers] = useState(0);

  const observerTargetRef = useRef(null);
  const loadingMoreRef = useRef(false);

  const fetchBlockedUsers = useCallback(async (signal) => {
    try {
      setIsLoading(true);
      setError("");
      setLoadMoreError("");
      setBlockedUsers([]);
      setNextPage(2);
      setHasMore(false);
      setTotalUsers(0);

      const response = await fetch(
        `/api/profile/blocked-users?page=1&limit=${PAGE_LIMIT}`,
        {
          method: "GET",
          cache: "no-store",
          signal,
        },
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to fetch blocked users.");
      }

      const users = (
        Array.isArray(data.blockedUsers) ? data.blockedUsers : []
      ).filter((user) => user && user._id && user.username);

      setBlockedUsers(users);
      setTotalUsers(data.pagination?.totalUsers ?? users.length);
      setNextPage(data.pagination?.nextPage ?? 2);
      setHasMore(Boolean(data.pagination?.hasMore));
    } catch (err) {
      if (err.name === "AbortError") return;

      console.error("Fetch blocked users error:", err);

      setError(
        err.message || "Something went wrong while fetching blocked users.",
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
  }, [fetchBlockedUsers, retryCount]);

  const loadMoreUsers = useCallback(
    async (force = false) => {
      if (
        loadingMoreRef.current ||
        !hasMore ||
        isLoading ||
        error ||
        (loadMoreError && !force)
      ) {
        return;
      }

      loadingMoreRef.current = true;
      setIsLoadingMore(true);
      setLoadMoreError("");

      try {
        const response = await fetch(
          `/api/profile/blocked-users?page=${nextPage}&limit=${PAGE_LIMIT}`,
          {
            method: "GET",
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!response.ok || data.success === false) {
          throw new Error(data.message || "Failed to load more blocked users.");
        }

        const users = (
          Array.isArray(data.blockedUsers) ? data.blockedUsers : []
        ).filter((user) => user && user._id && user.username);

        // Avoid duplicates if another request or state update overlaps.
        setBlockedUsers((currentUsers) => {
          const existingIds = new Set(
            currentUsers.map((user) => String(user._id)),
          );

          return [
            ...currentUsers,
            ...users.filter((user) => !existingIds.has(String(user._id))),
          ];
        });

        setTotalUsers(data.pagination?.totalUsers ?? totalUsers);
        setNextPage(data.pagination?.nextPage ?? nextPage + 1);
        setHasMore(Boolean(data.pagination?.hasMore));
      } catch (err) {
        console.error("Load more blocked users error:", err);

        setLoadMoreError(
          err.message || "Couldn't load more users. Please try again.",
        );
      } finally {
        loadingMoreRef.current = false;
        setIsLoadingMore(false);
      }
    },
    [hasMore, isLoading, error, loadMoreError, nextPage, totalUsers],
  );

  useEffect(() => {
    const target = observerTargetRef.current;

    if (
      !target ||
      !hasMore ||
      isLoading ||
      isLoadingMore ||
      error ||
      loadMoreError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMoreUsers();
        }
      },
      {
        root: null,
        rootMargin: "0px 0px 250px 0px",
        threshold: 0,
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasMore, isLoading, isLoadingMore, error, loadMoreError, loadMoreUsers]);

  const handleUnblocked = (userId) => {
    setBlockedUsers((currentUsers) =>
      currentUsers.filter((user) => String(user._id) !== String(userId)),
    );

    setTotalUsers((currentTotal) => Math.max(0, currentTotal - 1));
  };

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Navbar />

      <div className="h-0.5 bg-black opacity-20" />

      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60"
              onClick={() => setIsSidebarOpen(false)}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            <Sidebar />
          </>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-8 px-2 py-4 md:gap-6 md:px-6 md:py-6">
        {/* Top navigation */}
        <div className="flex justify-start px-2 md:px-0">
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b625e] transition-colors hover:text-[#5A2A27] md:gap-2 md:text-sm"
          >
            <ArrowLeft size={16} />
            Back to Settings
          </Link>
        </div>

        {/* Page heading and blocked users list */}
        <div className="flex flex-col items-center gap-8 md:gap-10">
          <div className="flex w-full flex-col items-center">
            <h1
              className={`border-b border-[#a1a1a1] px-3 py-2 text-center text-2xl font-bold md:text-4xl ${lora.className}`}
            >
              Blocked Users
            </h1>
          </div>

          <div className="flex w-full flex-col items-center">
            {!isLoading && !error && totalUsers > 0 && (
              <p className="mb-4 w-full px-2 text-left text-xs text-[#5A2A27] md:w-3/4 md:text-sm">
                {totalUsers} {totalUsers === 1 ? "user" : "users"} blocked
              </p>
            )}

            <div className="w-full rounded-2xl bg-[#FFFDF9] px-2.5 py-0.5 transition-all duration-300 md:w-3/4 md:p-5">
              {isLoading ? (
                <div
                  className="flex flex-col gap-5 md:gap-8"
                  role="status"
                  aria-label="Loading blocked users"
                  aria-busy="true"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex animate-pulse items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3 md:gap-6">
                        <div className="h-[42px] w-[42px] shrink-0 rounded-full bg-[#eee7df] md:h-[52px] md:w-[52px] lg:h-[62px] lg:w-[62px]" />

                        <div className="space-y-2">
                          <div className="h-3 w-28 rounded bg-[#eee7df] md:w-36" />
                          <div className="h-3 w-20 rounded bg-[#f3eee8] md:w-28" />
                        </div>
                      </div>

                      <div className="h-7 w-16 shrink-0 rounded-full bg-[#eee7df] md:h-8 md:w-20" />
                    </div>
                  ))}

                  <span className="sr-only">Loading blocked users...</span>
                </div>
              ) : error ? (
                <div role="alert" className="px-2 py-8 text-center md:px-4">
                  <h2 className="text-base font-semibold text-[#1f1f1f] md:text-lg">
                    Couldn't load blocked users
                  </h2>

                  <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-[#6b625e] md:text-sm">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={() => setRetryCount((count) => count + 1)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C5A572] px-4 py-2 text-xs font-medium text-[#5A2A27] transition-colors hover:bg-[#f5eee5] md:text-sm"
                  >
                    <RefreshCw size={15} />
                    Try again
                  </button>
                </div>
              ) : blockedUsers.length === 0 ? (
                <div className="flex flex-col items-center px-4 py-10 text-center md:py-14">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5eee5] text-[#5A2A27] md:h-14 md:w-14">
                    <ShieldBan size={24} />
                  </div>

                  <h2 className="mt-4 text-base font-semibold text-[#1f1f1f] md:text-lg">
                    No blocked users
                  </h2>

                  <p className="mt-2 max-w-md text-xs leading-5 text-[#6b625e] md:text-sm md:leading-6">
                    You haven't blocked anyone yet. When you block someone on
                    StoryHub, you can manage them here.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-5 md:gap-8">
                  {blockedUsers.map((user) => (
                    <BlockedUserItem
                      key={user._id}
                      user={user}
                      onUnblocked={handleUnblocked}
                    />
                  ))}
                </div>
              )}

              {/* IntersectionObserver target and load-more state */}
              {!isLoading && !error && hasMore && (
                <div
                  ref={observerTargetRef}
                  className="flex min-h-16 items-center justify-center py-5"
                  aria-live="polite"
                >
                  {isLoadingMore && (
                    <div
                      className="flex items-center gap-2 text-sm text-[#6b625e]"
                      role="status"
                    >
                      <LoaderCircle
                        size={19}
                        className="animate-spin text-[#5A2A27]"
                      />
                      <span>Loading more users...</span>
                    </div>
                  )}

                  {loadMoreError && (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <p className="text-xs text-red-700 md:text-sm">
                        {loadMoreError}
                      </p>

                      <button
                        type="button"
                        onClick={() => loadMoreUsers(true)}
                        disabled={isLoadingMore}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#5A2A27] underline disabled:opacity-60 md:text-sm"
                      >
                        <RefreshCw size={14} />
                        Try again
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* {!isLoading && !error && !hasMore && blockedUsers.length > 0 && (
                <p className="py-6 text-center text-xs text-[#6b625e] md:text-sm">
                  You've reached the end of your blocked users.
                </p>
              )} */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
