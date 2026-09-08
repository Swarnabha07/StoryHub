import TagFeedClient from "@/components/page/TagFeedClient";

export async function generateMetadata({ params }) {
  const { tag } = await params;

  const decodedTag = decodeURIComponent(tag);
  const formattedTag = decodedTag
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const displayTag = formattedTag
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${displayTag} Stories`,
    description: `Discover stories tagged with ${displayTag} on StoryHub.`,

    alternates: {
      canonical: `/tags/${encodeURIComponent(decodedTag)}`,
    },

    openGraph: {
      type: "website",
      title: `${displayTag} Stories`,
      description: `Discover stories tagged with ${displayTag} on StoryHub.`,
      url: `/tags/${encodeURIComponent(decodedTag)}`,
    },

    twitter: {
      card: "summary",
      title: `${displayTag} Stories`,
      description: `Discover stories tagged with ${displayTag} on StoryHub.`,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function TagPage({ params }) {
  const { tag } = await params;

  return <TagFeedClient tag={tag} />;
}