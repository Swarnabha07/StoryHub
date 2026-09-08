import HomeServer from "@/components/shared/HomeServer";

export const metadata = {
  title: "StoryHub - A platform to share and discover stories",
  description:
    "StoryHub is a platform where storytellers and readers come together to share, discover, and celebrate stories.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    title: "StoryHub - A platform to share and discover stories",
    description:
      "StoryHub is a platform where storytellers and readers come together to share, discover, and celebrate stories.",
    url: "/",
    siteName: "StoryHub",
  },

  twitter: {
    card: "summary",
    title: "StoryHub - A platform to share and discover stories",
    description:
      "StoryHub is a platform where storytellers and readers come together to share, discover, and celebrate stories.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return (
    <div>
      <HomeServer />
    </div>
  );
}
