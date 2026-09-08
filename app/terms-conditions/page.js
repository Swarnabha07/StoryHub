import TermsConditionsClient from "@/components/page/TermsConditionsClient";

export const metadata = {
  title: "Terms and Conditions",
  description:
    "Read the Terms and Conditions governing the use of StoryHub, including user accounts, content, interactions, moderation, intellectual property, and platform usage.",
  alternates: {
    canonical: "/terms-conditions",
  },
  openGraph: {
    title: "Terms and Conditions | StoryHub",
    description:
      "Read the Terms and Conditions governing the use of StoryHub and its features.",
    url: "/terms-conditions",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms and Conditions | StoryHub",
    description:
      "Read the Terms and Conditions governing the use of StoryHub and its features.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsConditionsPage() {
  return <TermsConditionsClient />;
}
