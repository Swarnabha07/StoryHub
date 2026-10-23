"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import Navbar from "../layout/Navbar";
import Sidebar from "../layout/Sidebar";
import { useStore } from "@/Store/store";
import { Lora } from "next/font/google";
import CommentItem from "../shared/comments/CommentItem";
import CommentEditor from "../shared/comments/CommentEditor";
import { useSession } from "next-auth/react";
import CommentsSkeletonList from "../shared/comments/CommentsSkeletonList";
import { useRouter, useSearchParams } from "next/navigation";
import PostNotFound from "../shared/posts/PostNotFound";

const lora = Lora({
  weight: "600",
  subsets: ["latin"],
});

export default function CommentsClient({ postId, postSlug, postAuthor }) {
  const [flatComments, setFlatComments] = useState([]);
  // const [treeComments, setTreeComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingComment, setEditingComment] = useState(null);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [tempHighlightId, setTempHighlightId] = useState(null);
  const [postNotFound, setPostNotFound] = useState(false);

  const { isSidebarOpen, setIsSidebarOpen } = useStore();
  const { data: session } = useSession();
  const loadMoreRef = useRef(null);
  const hasHighlighted = useRef(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const commentId = searchParams.get("comment");
  const highlightedCommentId = commentId;

  const treeComments = useMemo(() => {
    return buildCommentTree(flatComments);
  }, [flatComments]);

  //For fetching a single comment if comment id exists in params (if the authorized user navigated from activity page)
  useEffect(() => {
    if (!commentId) return;

    const exists = flatComments.some((c) => c._id === commentId);

    if (!exists) {
      fetchCommentContext(commentId);
    }
  }, [commentId, flatComments]);

  //For scroll highlight feature
  useEffect(() => {
    const isTemp = !!tempHighlightId;
    const targetId = tempHighlightId || commentId;

    if (!targetId) return;

    //  only block activity highlight, not temp highlight
    if (!isTemp && hasHighlighted.current) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(`comment-${targetId}`);

      if (!el) return;

      el.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      el.classList.add("highlight-comment");

      //  mark only activity highlight as done
      if (!isTemp) {
        hasHighlighted.current = true;
      }

      setTimeout(() => {
        el.classList.remove("highlight-comment");

        //  cleanup only temp highlight
        if (isTemp) {
          setTempHighlightId(null);
        }
      }, 3000);
    }, 300); // small delay for DOM + animation

    return () => clearTimeout(timer);
  }, [flatComments, commentId, tempHighlightId]);

  //For pagination
  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          fetchComments();
        }
      },
      {
        root: null,
        rootMargin: "200px", // triggers slightly before bottom
        threshold: 0,
      },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [cursor, hasMore, loading]);

  //For rendering the page for the first time
  useEffect(() => {
    setFlatComments([]);
    setCursor(null);
    setHasMore(true);
    setInitialLoading(true);
    fetchComments();
  }, [postId]);

  //for transforming flat -> tree nested comments
  function buildCommentTree(comments) {
    const map = {};
    const roots = [];

    // First pass
    comments.forEach((comment) => {
      map[comment._id] = {
        ...comment,
        children: [],
        parentAuthor: null,
      };
    });

    comments.forEach((comment) => {
      if (!comment.parentComment) {
        roots.push(map[comment._id]);
        return;
      }

      let parent = map[comment.parentComment];

      // climb up to ROOT
      while (parent && parent.parentComment) {
        parent = map[parent.parentComment];
      }

      if (parent) {
        const parentComment = map[comment.parentComment];

        map[comment._id].parentAuthor = parentComment?.isBlocked
          ? "profile_unavailable"
          : parentComment?.author?.username;

        parent.children.push(map[comment._id]);
      }
    });

    return roots;
  }

  async function fetchComments() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/comments/post/${postId}?cursor=${cursor}&limit=20`,
      );

      if (res.status === 404 || res.status === 403) {
        setPostNotFound(true);
        return;
      }

      if (!res.ok) throw new Error("Failed to fetch comments");

      const data = await res.json();

      setFlatComments((prev) => {
        const newComments = cursor
          ? [...prev, ...data.comments] // loading more
          : data.comments; // first load / refresh

        return Array.from(new Map(newComments.map((c) => [c._id, c])).values());
      });
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  }

  async function fetchCommentContext(commentId) {
    try {
      const res = await fetch(`/api/comments/${commentId}/context`);

      // if (res.status === 404 || res.status === 403) {
      //   setPostNotFound(true);
      //   return;
      // }

      if (!res.ok) throw new Error("Failed to fetch comment");

      const data = await res.json();

      setFlatComments((prev) => {
        const map = new Map(prev.map((c) => [c._id, c]));

        // insert parents first
        data.parents.forEach((parent) => {
          map.set(parent._id, parent);
        });

        // insert target comment
        map.set(data.comment._id, data.comment);

        return Array.from(map.values());
      });
    } catch (err) {
      console.error(err);
    }
  }

  // For adding a comment
  const handleAddComment = useCallback((newComment) => {
    setFlatComments((prev) => [
      { ...newComment, isBlocked: newComment.isBlocked ?? false },
      ...prev,
    ]);
  }, []);

  // For replying to a comment
  const handleAddReply = useCallback((newReply) => {
    setFlatComments((prev) => [
      { ...newReply, isBlocked: newReply.isBlocked ?? false },
      ...prev,
    ]);
    setReplyingTo(null);
    setTempHighlightId(newReply._id);
  }, []);

  // For editing a comment
  const handleUpdateComment = useCallback((updatedComment) => {
    const normalizedComment = {
      ...updatedComment,
      isBlocked: updatedComment.isBlocked ?? false,
    };
    setFlatComments((prev) =>
      prev.map((c) =>
        c._id === normalizedComment._id ? normalizedComment : c,
      ),
    );
    setEditingComment(null);
  }, []);

  //for deleting a comment (soft delete)
  const handleDelete = useCallback(async (commentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this comment? This action cannot be undone.",
    );

    if (!confirmed) return;

    const res = await fetch(`/api/comments/${commentId}`, { method: "DELETE" });

    if (!res.ok) {
      console.error("Delete failed");
      return;
    }

    setFlatComments((prev) =>
      prev.map((c) => (c._id === commentId ? { ...c, isDeleted: true } : c)),
    );
  }, []);

  if (postNotFound) {
    return <PostNotFound />;
  }

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Navbar />
      <div className="bg-black h-0.5 opacity-20"></div>

      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay (click outside to close) */}
            <motion.div
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setIsSidebarOpen(false)}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <Sidebar />
          </>
        )}
      </AnimatePresence>

      <button
        onClick={() => {
          router.push(`/posts/${postSlug}`);
        }}
        className="flex items-center gap-2 relative left-2.5 top-2.5 md:left-5 md:top-5 text-xs md:text-base text-gray-600 hover:text-black font-semibold"
      >
        <svg
          className="h-4 w-4 md:h-6 md:w-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
          fill="currentColor"
        >
          <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z" />
        </svg>
        <p>Back to post</p>
      </button>
      <div className="flex flex-col items-center gap-6 px-4 md:px-0 w-full md:w-3/4 mx-auto mb-12">
        <h1
          className={`text-2xl md:text-4xl font-bold border-b border-[#a1a1a1] py-2 my-4 ${lora.className}`}
        >
          Comments
        </h1>

        <CommentEditor
          postId={postId}
          onSuccess={(newComment) => handleAddComment(newComment)}
        />

        {initialLoading ? (
          <div className=" w-full">
            <CommentsSkeletonList count={5} />
          </div>
        ) : treeComments.length === 0 ? (
          <p
            className={`text-gray-500 text-sm md:text-xl my-4 ${lora.className}`}
          >
            No comments on this post yet.
          </p>
        ) : (
          treeComments.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              id={`comment-${comment._id}`}
              highlightedCommentId={highlightedCommentId}
              currentUserId={session?.user?.id}
              postId={postId}
              postAuthor={postAuthor}
              onReply={(commentId) => {
                setEditingComment(null); // close edit editor
                setReplyingTo(commentId);
              }}
              onEdit={(comment) => {
                setReplyingTo(null); // close reply editor
                setEditingComment(comment);
              }}
              onDelete={handleDelete}
              replyingTo={replyingTo}
              editingComment={editingComment}
              onAddReply={handleAddReply}
              onUpdateComment={handleUpdateComment}
              setReplyingTo={setReplyingTo}
              setEditingComment={setEditingComment}
            />
          ))
        )}

        {hasMore && (
          <div
            ref={loadMoreRef}
            className="h-10 flex items-center justify-center text-sm opacity-60"
          >
            {loading && (
              <div className="w-5 h-5 border-2 border-[#5A2A27] border-t-transparent rounded-full animate-spin" />
            )}
          </div>
        )}
      </div>
    </main>
  );
}
