import PrivacyPageClient from "@/components/page/PrivacyPageClient";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how StoryHub collects, uses, stores, and protects your information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
