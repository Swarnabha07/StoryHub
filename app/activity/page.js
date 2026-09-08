import ActivityFeedClient from "@/components/page/ActivityFeedClient";

export const metadata = {
  title: "Activity",
  description:
    "View your latest activity, notifications, interactions, and updates on StoryHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ActivityPage() {
  return <ActivityFeedClient />;
}
