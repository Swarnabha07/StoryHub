import SearchClient from "@/components/page/SearchClient";

export const metadata = {
  title: "Search",
  description: "Search for stories and storytellers across StoryHub.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return <SearchClient />;
}
