import CommentsClient from "@/components/page/CommentsClient";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();

  const post = await Post.findOne({ slug }).select("title status").lean();

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested StoryHub post could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = post.title?.trim() || "Story";

  return {
    title: `Comments | ${title}`,
    description: `Read and join the discussion on "${title}" on StoryHub.`,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function CommentsPage({ params }) {
  const { slug } = await params;

  await connectDB();

  const post = await Post.findOne({ slug })
    .select("_id title slug author")
    .lean();

  if (!post) {
    notFound();
  }

  return (
    <CommentsClient
      postId={post._id.toString()}
      postSlug={post.slug}
      postAuthor={post.author.toString()}
    />
  );
}
