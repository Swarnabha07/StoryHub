import BlockedUsersPage from "@/components/page/BlockedUsersPage";

export const metadata = {
  title: "Blocked Users | Settings",
  description: "View and manage the users you have blocked on StoryHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsPage() {
  return <BlockedUsersPage />;
}
