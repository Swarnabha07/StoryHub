import PostNotFound from "@/components/shared/posts/PostNotFound";
import PostPageClient from "@/components/shared/posts/PostPageClient";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import { headers } from "next/headers";

async function getPost(slug) {
  const cookieHeader = (await headers()).get("cookie") ?? "";

  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/posts/${slug}`, {
    cache: "no-store",
    headers: {
      cookie: cookieHeader,
    },
  });

  if (!res.ok) {
    return null;
  }

  const { post } = await res.json();

  return post ?? null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post = await getPost(slug);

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

  const title = post.title?.trim() || "Story on StoryHub";

  const description =
    post.excerpt?.trim() ||
    `Read "${title}" by ${post.author?.username || "a StoryHub writer"}.`;

  const canonicalUrl = `/posts/${encodeURIComponent(slug)}`;

  const isPublished = post.status === "published";

  if (!isPublished) {
    return {
      title,
      description,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title,
    description,

    authors: post.author?.username
      ? [
          {
            name: post.author.username,
          },
        ]
      : undefined,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "article",
      title,
      description,
      url: canonicalUrl,
      siteName: "StoryHub",
      authors: post.author?.username ? [post.author.username] : undefined,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
    },

    twitter: {
      card: "summary",
      title,
      description,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function SinglePostPage({ params }) {
  const { slug } = await params;

  const post = await getPost(slug);

  if (!post) {
    return <PostNotFound />;
  }

  await connectDB();

  const session = await getServerSession(authOptions);

  const user = await User.findById(session?.user?.id).select(
    "bookmarks following",
  );

  const bookmarkedByMe = !!user?.bookmarks?.includes(post._id.toString());

  const likedByMe =
    !!session?.user?.id &&
    post.likes?.some((id) => id.toString() === session.user.id);

  const isFollowing =
    !!post.author._id && user?.following?.includes(post.author._id.toString());

  const enrichedPost = {
    ...post,
    likedByMe,
    bookmarkedByMe,
    isFollowing,
  };

  return <PostPageClient post={enrichedPost} />;
}
