"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function CommentOptionsMenu({
  comment,
  currentUserId,
  onEdit,
  onDelete,
}) {
  const isCommentOwner =
    comment.author?._id?.toString() === currentUserId?.toString();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Comment options"
          className="cursor-pointer rounded-full p-0.5 transition-all duration-300 ease-in-out hover:bg-gray-100"
        >
          <svg
            className="h-3 w-3 md:h-6 md:w-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            fill="#1f1f1f"
          >
            <path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5 23.5 23.5 23.5 56.5t-23.5 56.5Q513-160 480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z" />
          </svg>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        {isCommentOwner && !comment.isDeleted && (
          <>
            <DropdownMenuItem
              className="text-xs md:text-base"
              onSelect={() => onEdit(comment)}
            >
              Edit Comment
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onSelect={() => onDelete(comment._id)}
              className="text-xs text-red-600 focus:text-red-600 md:text-base"
            >
              Delete Comment
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
