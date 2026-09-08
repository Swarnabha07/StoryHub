"use client";

import { useEffect, useState } from "react";

const sections = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
  },
  {
    id: "stories-and-content",
    number: "02",
    title: "Stories and Other Content",
  },
  {
    id: "comments-and-replies",
    number: "03",
    title: "Comments and Replies",
  },
  {
    id: "likes-bookmarks-social",
    number: "04",
    title: "Likes, Bookmarks, and Social Connections",
  },
  {
    id: "activity-notifications",
    number: "05",
    title: "Activity and Notifications",
  },
  {
    id: "search-discovery",
    number: "06",
    title: "Search and Discovery",
  },
  {
    id: "story-views-analytics",
    number: "07",
    title: "Story Views and Creator Analytics",
  },
  {
    id: "authentication-sessions",
    number: "08",
    title: "Authentication and Sessions",
  },
  {
    id: "cookies",
    number: "09",
    title: "Cookies and Similar Technologies",
  },
  {
    id: "media-file-storage",
    number: "10",
    title: "Media and File Storage",
  },
  {
    id: "how-we-use-information",
    number: "11",
    title: "How We Use Your Information",
  },
  {
    id: "background-processing",
    number: "12",
    title: "Background Processing and Scheduled Publishing",
  },
  {
    id: "third-party-services",
    number: "13",
    title: "Third-Party Service Providers",
  },
  {
    id: "data-retention-deletion",
    number: "14",
    title: "Data Retention and Deletion",
  },
  {
    id: "data-security",
    number: "15",
    title: "Data Security",
  },
  {
    id: "public-information",
    number: "16",
    title: "Public Information",
  },
  {
    id: "privacy-choices-rights",
    number: "17",
    title: "Your Privacy Choices and Rights",
  },
  {
    id: "childrens-privacy",
    number: "18",
    title: "Children's Privacy",
  },
  {
    id: "international-processing",
    number: "19",
    title: "International Processing",
  },
  {
    id: "changes-to-privacy-policy",
    number: "20",
    title: "Changes to This Privacy Policy",
  },
  {
    id: "privacy-contact",
    number: "21",
    title: "Contact Us",
  },
];

export default function PrivacySidebar() {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const sectionElements = sections
      .map(({ id }) => document.getElementById(id))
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
        rootMargin: "-120px 0px -55% 0px",
        threshold: 0,
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavigation = (id) => {
    const element = document.getElementById(id);

    if (!element) return;

    const navbarOffset = 100;
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - navbarOffset,
      behavior: "smooth",
    });

    window.history.replaceState(null, "", `#${id}`);
    setActiveSection(id);
  };

  return (
    <aside className="sticky top-24 hidden h-fit w-64 shrink-0 lg:block">
      <div className="border-l border-[#5A2A27]/15 pl-6">
        <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-[#5A2A27]">
          CONTENTS
        </p>

        <nav
          aria-label="Privacy Policy sections"
          className="max-h-[calc(100vh-8rem)] overflow-y-auto pr-2"
        >
          <div className="space-y-1">
            {sections.map((section) => {
              const isActive = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleNavigation(section.id)}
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
