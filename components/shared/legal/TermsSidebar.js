"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "about-storyhub", number: "01", title: "About StoryHub" },
  { id: "acceptance", number: "02", title: "Acceptance of These Terms" },
  {
    id: "eligibility",
    number: "03",
    title: "Eligibility and Use of StoryHub",
  },
  {
    id: "accounts",
    number: "04",
    title: "Accounts and Authentication",
  },
  {
    id: "user-generated-content",
    number: "05",
    title: "User-Generated Content",
  },
  {
    id: "content-standards",
    number: "06",
    title: "Content Standards and Prohibited Content",
  },
  {
    id: "copyright",
    number: "07",
    title: "Copyright and Intellectual Property",
  },
  {
    id: "copyright-infringement",
    number: "08",
    title: "Copyright Infringement and Third-Party Content",
  },
  {
    id: "content-responsibility",
    number: "09",
    title: "Your Responsibility for Your Content",
  },
  {
    id: "social-features",
    number: "10",
    title: "Comments, Replies, Likes, Bookmarks, and Follows",
  },
  {
    id: "public-content",
    number: "11",
    title: "Public Profiles and Public Content",
  },
  {
    id: "scheduled-publishing",
    number: "12",
    title: "Scheduled Publishing",
  },
  {
    id: "moderation",
    number: "13",
    title: "Content Moderation and Enforcement",
  },
  {
    id: "reporting",
    number: "14",
    title: "Reporting Content or Users",
  },
  {
    id: "storyhub-intellectual-property",
    number: "15",
    title: "StoryHub's Intellectual Property",
  },
  {
    id: "prohibited-use",
    number: "16",
    title: "Prohibited Platform Use",
  },
  {
    id: "third-party-services",
    number: "17",
    title: "Third-Party Services",
  },
  {
    id: "payments",
    number: "18",
    title: "No Payments or Paid Services",
  },
  {
    id: "availability",
    number: "19",
    title: "Availability and Changes to the Service",
  },
  {
    id: "account-termination",
    number: "20",
    title: "Account Deletion and Termination",
  },
  {
    id: "disclaimers",
    number: "21",
    title: "Disclaimers",
  },
  {
    id: "limitation-of-liability",
    number: "22",
    title: "Limitation of Liability",
  },
  {
    id: "indemnification",
    number: "23",
    title: "Indemnification",
  },
  {
    id: "governing-law",
    number: "24",
    title: "Governing Law",
  },
  {
    id: "changes-to-terms",
    number: "25",
    title: "Changes to These Terms",
  },
  {
    id: "severability",
    number: "26",
    title: "Severability",
  },
  {
    id: "entire-agreement",
    number: "27",
    title: "Entire Agreement",
  },
  {
    id: "contact-us",
    number: "28",
    title: "Contact Us",
  },
  {
    id: "final-acknowledgment",
    number: "29",
    title: "Final Acknowledgment",
  },
];

export default function TermsSidebar() {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-120px 0px -55% 0px",
        threshold: 0,
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavigation = (event, sectionId) => {
    event.preventDefault();

    const element = document.getElementById(sectionId);

    if (!element) return;

    setActiveSection(sectionId);

    const navbarOffset = 100;
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - navbarOffset,
      behavior: "smooth",
    });

    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <aside className="sticky top-24 hidden h-fit w-64 shrink-0 lg:block">
      <div className="border-l border-[#5A2A27]/15 pl-6">
        <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-[#5A2A27]">
          CONTENTS
        </p>

        <nav
          aria-label="Terms and Conditions sections"
          className="max-h-[calc(100vh-8rem)] overflow-y-auto pr-2"
        >
          <div className="space-y-1">
            {sections.map((section) => {
              const isActive = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={(event) => handleNavigation(event, section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#5A2A27]/8 text-[#5A2A27]"
                      : "text-[#171717]/55 hover:bg-[#5A2A27]/5 hover:text-[#171717]/85"
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 text-[10px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? "text-[#5A2A27]"
                        : "text-[#171717]/35 group-hover:text-[#5A2A27]/70"
                    }`}
                  >
                    {section.number}
                  </span>

                  <span
                    className={`leading-5 ${
                      isActive ? "font-medium" : "font-normal"
                    }`}
                  >
                    {section.title}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </aside>
  );
}
