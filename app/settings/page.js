import SettingsClient from "@/components/page/SettingsClient";

export const metadata = {
  title: "Settings",
  description:
    "Manage your StoryHub account, preferences, notifications, and privacy settings.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SettingsPage() {
  return <SettingsClient />;
}
