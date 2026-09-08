import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import PostEditor from "@/components/shared/editor/PostEditor";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getSignedPostImage } from "@/actions/getSignedPostImage";
import { serializePost } from "@/lib/posts/serializePost";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      title: "Edit Post",
      description: "Edit your StoryHub post.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  await connectDB();

  const post = await Post.findOne({
    _id: id,
    author: session.user.id,
    isDeleted: false,
  })
    .select("title")
    .lean();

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

  const title = post.title?.trim() || "Post";

  return {
    title: `Edit | ${title}`,
    description: `Edit "${title}" on StoryHub.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EditPostPage({ params }) {
  const { id } = await params;

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    notFound();
  }

  await connectDB();

  const post = await Post.findOne({
    _id: id,
    author: session.user.id,
    isDeleted: false,
  }).lean();

  if (!post) {
    notFound();
  }

  const postObj = {
    ...post,
    coverImageUrl: post.coverImagePath
      ? await getSignedPostImage(post.coverImagePath)
      : null,
  };

  return <PostEditor initialPost={serializePost(postObj)} />;
}
