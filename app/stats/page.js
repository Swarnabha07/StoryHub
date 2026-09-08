import StatsClient from "@/components/page/StatsClient";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Statistics",
  description: "View your personal writing and reading statistics on StoryHub.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function StatsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/");
  }

  return <StatsClient />;
}
