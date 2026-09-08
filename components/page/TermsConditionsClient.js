"use client";

import Navbar from "../layout/Navbar";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Login from "@/components/shared/Login";
import TermsSidebar from "@/components/shared/legal/TermsSidebar";

export default function TermsConditionsClient() {
  const [showLogin, setShowLogin] = useState(false);
  const [signInClicked, setSignInClicked] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showLogin ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLogin]);

  return (
    <>
      <Navbar
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        signInClicked={signInClicked}
        setSignInClicked={setSignInClicked}
      />

      <div className="bg-black h-0.5 opacity-90"></div>

      <AnimatePresence>
        {showLogin && (
          <div
            onClick={() => {
              setShowLogin(false);
              setSignInClicked(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          >
            <Login />
          </div>
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-[#FFFDF9] py-12 text-[#171717] sm:py-16 lg:py-20">
        <div className="mx-auto flex w-full gap-12 px-5 sm:px-8 lg:gap-16 lg:px-10">
          <TermsSidebar />

          <article className="min-w-0 flex-1">
            {/* Header */}
            <header className="border-b border-[#5A2A27]/15 pb-12 sm:pb-16">
              {/* <p className="mb-4 text-sm font-medium tracking-wide text-[#5A2A27]">
              LEGAL
            </p> */}

              <h1 className="text-4xl font-semibold tracking-tight text-[#5A2A27] sm:text-5xl">
                Terms and Conditions
              </h1>

              <p className="mt-5 text-sm text-[#171717]/60">
                <span className="font-medium text-[#171717]/80">
                  Last updated:
                </span>{" "}
                September 8, 2026
              </p>

              <div className="mt-8 max-w-3xl space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                <p>
                  Welcome to StoryHub. These Terms and Conditions (“Terms”)
                  govern your access to and use of StoryHub, including its
                  website, features, services, and content.
                </p>

                <p>
                  By accessing or using StoryHub, you agree to be bound by these
                  Terms. If you do not agree with any part of these Terms, you
                  should not use StoryHub.
                </p>

                <p>
                  Please read these Terms carefully before creating an account,
                  publishing content, or using any StoryHub feature.
                </p>
              </div>
            </header>

            {/* Terms Content */}
            <div className="divide-y divide-[#5A2A27]/15">
              {/* 1. About StoryHub */}
              <section id="about-storyhub" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  1. About StoryHub
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub is a platform primarily intended for users in India
                    where people can write, publish, discover, read, and
                    interact with stories and other forms of written content.
                  </p>

                  <p>
                    StoryHub provides features that may include story creation
                    and publishing, drafts, scheduled publishing, comments and
                    replies, likes, bookmarks, follows, public profiles, search
                    and discovery, notifications, activity feeds, and content
                    analytics.
                  </p>

                  <p>
                    StoryHub may introduce, modify, suspend, or discontinue
                    features from time to time.
                  </p>
                </div>
              </section>

              {/* 2. Acceptance of These Terms */}
              <section id="acceptance" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  2. Acceptance of These Terms
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    By accessing, browsing, creating an account on, or otherwise
                    using StoryHub, you acknowledge that you have read,
                    understood, and agreed to these Terms.
                  </p>

                  <p>
                    These Terms apply to all users of StoryHub, whether they
                    create an account, publish content, interact with other
                    users, or simply access publicly available content.
                  </p>

                  <p>
                    If you use StoryHub on behalf of another person or
                    organization, you represent that you have the authority to
                    accept these Terms on their behalf.
                  </p>
                </div>
              </section>

              {/* 3. Eligibility and Use of StoryHub */}
              <section id="eligibility" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  3. Eligibility and Use of StoryHub
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub does not currently impose a specific minimum age
                    requirement for using the platform.
                  </p>

                  <p>
                    However, users are expected to have the legal capacity
                    necessary to agree to these Terms under the laws applicable
                    to them. Where applicable, a parent or legal guardian may be
                    responsible for a minor&apos;s use of StoryHub.
                  </p>

                  <p>
                    You are responsible for ensuring that your use of StoryHub
                    complies with all laws and regulations applicable to you.
                  </p>

                  <p>
                    StoryHub is primarily intended for users in India, but the
                    platform may be accessible from other countries. Accessing
                    StoryHub from outside India does not change your
                    responsibility to comply with applicable local laws.
                  </p>
                </div>
              </section>

              {/* 4. Accounts and Authentication */}
              <section id="accounts" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  4. Accounts and Authentication
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    Certain StoryHub features require you to create or access an
                    account.
                  </p>

                  <p>
                    StoryHub currently supports account authentication through
                    third-party authentication providers, which may include
                    Google, GitHub, and Facebook.
                  </p>

                  <p>You are responsible for:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>
                      providing accurate information associated with your
                      account;
                    </li>
                    <li>
                      maintaining the security of your account and
                      authentication access;
                    </li>
                    <li>
                      using only authentication methods that belong to you;
                    </li>
                    <li>
                      notifying StoryHub if you believe your account has been
                      accessed or used without authorization; and
                    </li>
                    <li>complying with these Terms when using your account.</li>
                  </ul>

                  <p>
                    You must not impersonate another person, create an account
                    using another person&apos;s identity, or otherwise
                    misrepresent your identity or affiliation.
                  </p>

                  <p>
                    StoryHub may restrict, suspend, or terminate accounts that
                    violate these Terms or are reasonably believed to be
                    involved in abuse, fraud, impersonation, or other prohibited
                    activity.
                  </p>
                </div>
              </section>

              {/* 5. User-Generated Content */}
              <section id="user-generated-content" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  5. User-Generated Content
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub allows users to create and publish original written
                    content, including fictional stories, essays, poetry, and
                    other forms of creative writing.
                  </p>

                  <p>
                    Users may also publish content created with the assistance
                    of artificial intelligence, provided that such content
                    complies with these Terms and applicable law.
                  </p>

                  <p>
                    You are responsible for the content you create, upload,
                    publish, or otherwise make available through StoryHub.
                  </p>

                  <p>This includes:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>stories and other written content;</li>
                    <li>titles and excerpts;</li>
                    <li>comments and replies;</li>
                    <li>profile information and biographies;</li>
                    <li>profile and cover images;</li>
                    <li>tags and other descriptive information; and</li>
                    <li>any other material you submit to StoryHub.</li>
                  </ul>

                  <p>
                    You are responsible for ensuring that the content you
                    publish is lawful and does not violate the rights of others.
                  </p>
                </div>
              </section>

              {/* 6. Content Standards and Prohibited Content */}
              <section id="content-standards" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  6. Content Standards and Prohibited Content
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub is intended to provide a respectful environment for
                    writers and readers.
                  </p>

                  <p>
                    You must not use StoryHub to create, upload, publish,
                    distribute, or promote content that:
                  </p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>
                      contains sexually explicit or pornographic material;
                    </li>
                    <li>contains excessively graphic or gory material;</li>
                    <li>
                      promotes or encourages violence against individuals or
                      groups;
                    </li>
                    <li>
                      promotes hatred or discrimination based on protected or
                      personal characteristics;
                    </li>
                    <li>
                      harasses, threatens, intimidates, bullies, or targets
                      another person;
                    </li>
                    <li>encourages self-harm or harm to others;</li>
                    <li>
                      impersonates another person, organization, or entity;
                    </li>
                    <li>
                      intentionally spreads deceptive or misleading information
                      in a harmful manner;
                    </li>
                    <li>promotes illegal activities;</li>
                    <li>violates applicable laws or regulations;</li>
                    <li>
                      infringes another person&apos;s copyright, trademark,
                      privacy, publicity, or other legal rights;
                    </li>
                    <li>
                      contains malicious code or attempts to compromise the
                      security of StoryHub or its users;
                    </li>
                    <li>
                      attempts to manipulate, abuse, or disrupt StoryHub&apos;s
                      features or systems; or
                    </li>
                    <li>otherwise violates these Terms or applicable law.</li>
                  </ul>

                  <p>
                    StoryHub may determine, at its reasonable discretion,
                    whether content violates these standards and may take
                    appropriate action when a violation is identified.
                  </p>
                </div>
              </section>

              {/* 7. Copyright and Intellectual Property */}
              <section id="copyright" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  7. Copyright and Intellectual Property
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    You should only publish content that you have the right to
                    publish.
                  </p>

                  <p>
                    You retain ownership of the original content that you create
                    and publish on StoryHub. Publishing your content on StoryHub
                    does not, by itself, transfer ownership of that content to
                    StoryHub.
                  </p>

                  <p>
                    However, by submitting or publishing content on StoryHub,
                    you grant StoryHub a non-exclusive, worldwide, royalty-free
                    license to host, store, reproduce, process, display, and
                    distribute that content as reasonably necessary to operate
                    and provide the platform.
                  </p>

                  <p>This license includes the ability for StoryHub to:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>
                      display your content to other users according to your
                      selected publication settings;
                    </li>
                    <li>store and process your content;</li>
                    <li>
                      display titles, excerpts, previews, and other portions of
                      your content as part of StoryHub&apos;s normal
                      functionality;
                    </li>
                    <li>
                      distribute your content through StoryHub&apos;s features,
                      such as feeds, profiles, search results, recommendations,
                      and other discovery features;
                    </li>
                    <li>
                      create technical copies necessary for operating the
                      platform; and
                    </li>
                    <li>
                      perform other technical processing reasonably necessary to
                      provide StoryHub&apos;s services.
                    </li>
                  </ul>

                  <p>
                    This license does not transfer ownership of your content to
                    StoryHub.
                  </p>

                  <p>
                    You may retain ownership of your content even after removing
                    it from StoryHub, subject to any rights or obligations that
                    may have already arisen from its previous publication or
                    from applicable law.
                  </p>
                </div>
              </section>

              {/* 8. Copyright Infringement and Third-Party Content */}
              <section id="copyright-infringement" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  8. Copyright Infringement and Third-Party Content
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    You must not knowingly publish copyrighted material
                    belonging to another person or organization unless you have
                    the necessary permission, license, or other legal right to
                    do so.
                  </p>

                  <p>
                    If you believe that content published on StoryHub infringes
                    your copyright or other intellectual property rights, you
                    may contact StoryHub using the contact information provided
                    at the end of these Terms.
                  </p>

                  <p>
                    At present, copyright complaints may be reviewed and handled
                    manually. StoryHub may, after reviewing a complaint or
                    otherwise identifying a potential infringement, remove or
                    restrict access to the relevant content and may take
                    additional action where appropriate.
                  </p>

                  <p>
                    StoryHub does not currently guarantee a particular copyright
                    complaint, strike, warning, or appeal procedure.
                  </p>

                  <p>
                    StoryHub may introduce a more formal copyright reporting and
                    enforcement process in the future. Any such process may be
                    incorporated into these Terms or separate platform policies.
                  </p>
                </div>
              </section>

              {/* 9. Your Responsibility for Your Content */}
              <section id="content-responsibility" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  9. Your Responsibility for Your Content
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    You are solely responsible for the content you publish on
                    StoryHub.
                  </p>

                  <p>By publishing content, you represent that:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>
                      you have the necessary rights or permissions to publish
                      it;
                    </li>
                    <li>
                      the content does not knowingly violate another
                      person&apos;s rights;
                    </li>
                    <li>the content complies with these Terms;</li>
                    <li>the content complies with applicable law; and</li>
                    <li>
                      your publication of the content does not create an
                      obligation for StoryHub to obtain additional licenses or
                      permissions from another person.
                    </li>
                  </ul>

                  <p>
                    StoryHub does not claim ownership of your original stories
                    merely because you publish them on the platform.
                  </p>

                  <p>
                    You should maintain your own copies or backups of important
                    content. StoryHub does not guarantee that your content will
                    always remain available or recoverable.
                  </p>
                </div>
              </section>

              {/* 10. Comments, Replies, Likes, Bookmarks, and Follows */}
              <section id="social-features" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  10. Comments, Replies, Likes, Bookmarks, and Follows
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub allows users to interact with content and other
                    users through features such as comments, replies, likes,
                    bookmarks, and follows.
                  </p>

                  <p>
                    These features must be used respectfully and in accordance
                    with these Terms.
                  </p>

                  <p>You must not use these features to:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>harass or threaten other users;</li>
                    <li>post abusive or discriminatory content;</li>
                    <li>spam or repeatedly post unwanted material;</li>
                    <li>manipulate engagement metrics;</li>
                    <li>artificially generate interactions;</li>
                    <li>impersonate other users;</li>
                    <li>coordinate abuse against another user; or</li>
                    <li>otherwise misuse StoryHub&apos;s social features.</li>
                  </ul>

                  <p>
                    StoryHub may remove comments, replies, or other interactions
                    that violate these Terms.
                  </p>
                </div>
              </section>

              {/* 11. Public Profiles and Public Content */}
              <section id="public-content" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  11. Public Profiles and Public Content
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    Certain information and content on StoryHub may be publicly
                    accessible.
                  </p>

                  <p>This may include publicly available:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>usernames;</li>
                    <li>display names;</li>
                    <li>profile information;</li>
                    <li>profile and cover images;</li>
                    <li>published stories;</li>
                    <li>story titles and excerpts;</li>
                    <li>comments and replies;</li>
                    <li>likes or other visible interactions; and</li>
                    <li>
                      follower or following relationships, where displayed by
                      the platform.
                    </li>
                  </ul>

                  <p>
                    You should consider carefully what information you choose to
                    publish publicly.
                  </p>

                  <p>
                    StoryHub cannot guarantee that publicly available content
                    will never be copied, referenced, or redistributed by other
                    people.
                  </p>
                </div>
              </section>

              {/* 12. Scheduled Publishing */}
              <section id="scheduled-publishing" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  12. Scheduled Publishing
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub may allow users to schedule stories for publication
                    at a future date and time.
                  </p>

                  <p>
                    When using scheduled publishing, you are responsible for
                    selecting the intended publication date and time and
                    ensuring that the scheduled content complies with these
                    Terms.
                  </p>

                  <p>
                    StoryHub attempts to process scheduled publications
                    according to the settings provided by the user, but
                    technical failures, service interruptions, or other
                    circumstances may occasionally prevent a scheduled
                    publication from occurring exactly as intended.
                  </p>

                  <p>
                    StoryHub does not guarantee that scheduled content will
                    always be published at a particular time.
                  </p>

                  <p>
                    Users may be able to reschedule or cancel scheduled content
                    through the features provided by StoryHub.
                  </p>
                </div>
              </section>

              {/* 13. Content Moderation and Enforcement */}
              <section id="moderation" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  13. Content Moderation and Enforcement
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub reserves the right to review and take action
                    against content or accounts that violate these Terms,
                    applicable law, or the safety and integrity of the platform.
                  </p>

                  <p>Depending on the circumstances, StoryHub may:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>remove or restrict access to a story;</li>
                    <li>remove comments or replies;</li>
                    <li>restrict particular platform features;</li>
                    <li>temporarily restrict access to an account;</li>
                    <li>suspend an account;</li>
                    <li>permanently terminate an account;</li>
                    <li>
                      remove or restrict other content associated with an
                      account; or
                    </li>
                    <li>
                      take other reasonable action necessary to protect users,
                      the platform, or third parties.
                    </li>
                  </ul>

                  <p>
                    StoryHub may take action without prior notice where
                    immediate action is reasonably necessary, including in cases
                    involving serious violations, illegal activity, threats to
                    user safety, security issues, abuse, or attempts to
                    compromise the platform.
                  </p>

                  <p>
                    Where appropriate, StoryHub may provide warnings or other
                    notices before taking further enforcement action.
                  </p>

                  <p>
                    For ordinary violations, StoryHub generally intends to
                    provide up to three warnings through available communication
                    methods, including email or platform notifications, before
                    permanently terminating an account.
                  </p>

                  <p>
                    However, StoryHub may skip warnings and take immediate
                    action when the circumstances reasonably warrant it.
                  </p>

                  <p>
                    At present, certain moderation and enforcement actions may
                    be performed manually. StoryHub may introduce automated
                    moderation and enforcement systems in the future.
                  </p>
                </div>
              </section>

              {/* 14. Reporting Content or Users */}
              <section id="reporting" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  14. Reporting Content or Users
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    Users may report content or behavior that they believe
                    violates these Terms or creates a safety or security
                    concern.
                  </p>

                  <p>
                    If you become aware of content, activity, or an account that
                    may violate these Terms, you may contact StoryHub using the
                    contact information provided at the end of these Terms.
                  </p>

                  <p>
                    When reviewing a report, StoryHub may consider the
                    information provided in the report, the relevant content or
                    account activity, applicable law, and other relevant
                    circumstances.
                  </p>

                  <p>
                    Submitting a report does not guarantee that StoryHub will
                    take a particular action.
                  </p>
                </div>
              </section>

              {/* 15. StoryHub's Intellectual Property */}
              <section
                id="storyhub-intellectual-property"
                className="py-12 sm:py-14"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  15. StoryHub&apos;s Intellectual Property
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    The StoryHub platform and its original components, including
                    its software, source code, user interface, visual design,
                    branding, logos, trademarks, graphics, and other platform
                    materials, are owned by or licensed to StoryHub unless
                    otherwise stated.
                  </p>

                  <p>
                    You may not copy, reproduce, modify, distribute, sell,
                    lease, reverse engineer, or otherwise exploit
                    StoryHub&apos;s proprietary platform materials without
                    appropriate authorization.
                  </p>

                  <p>
                    Your use of StoryHub does not grant you ownership of
                    StoryHub&apos;s software, branding, trademarks, or other
                    intellectual property.
                  </p>

                  <p>
                    User-generated content remains subject to the ownership and
                    licensing provisions described in these Terms.
                  </p>
                </div>
              </section>

              {/* 16. Prohibited Platform Use */}
              <section id="prohibited-use" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  16. Prohibited Platform Use
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>You must not use StoryHub to:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>
                      interfere with or disrupt the operation of the platform;
                    </li>
                    <li>
                      attempt to gain unauthorized access to accounts, systems,
                      APIs, databases, or other resources;
                    </li>
                    <li>bypass security or authentication mechanisms;</li>
                    <li>exploit vulnerabilities without authorization;</li>
                    <li>
                      use automated methods to abuse or overload StoryHub;
                    </li>
                    <li>
                      scrape or collect user information in a manner that
                      violates these Terms or applicable law;
                    </li>
                    <li>
                      manipulate views, likes, comments, followers, or other
                      engagement metrics;
                    </li>
                    <li>distribute spam or malicious content;</li>
                    <li>
                      use another person&apos;s account without authorization;
                    </li>
                    <li>
                      attempt to circumvent an account suspension or
                      termination;
                    </li>
                    <li>
                      use StoryHub for fraudulent or unlawful purposes; or
                    </li>
                    <li>
                      otherwise interfere with the rights, security, or
                      experience of StoryHub or its users.
                    </li>
                  </ul>

                  <p>
                    Nothing in this section prevents legitimate security
                    research or vulnerability reporting when conducted
                    responsibly and with appropriate authorization.
                  </p>
                </div>
              </section>

              {/* 17. Third-Party Services */}
              <section id="third-party-services" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  17. Third-Party Services
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub relies on certain third-party services and
                    infrastructure to operate its platform.
                  </p>

                  <p>
                    These services may include authentication providers,
                    database and storage infrastructure, email delivery
                    services, background processing infrastructure, and other
                    technical providers.
                  </p>

                  <p>
                    Your use of third-party authentication or other third-party
                    services may also be subject to the terms and policies of
                    those providers.
                  </p>

                  <p>
                    StoryHub is not responsible for the independent policies,
                    availability, or actions of third-party services.
                  </p>

                  <p>
                    Third-party services may change, become unavailable, or
                    modify their own terms and functionality, which may affect
                    certain StoryHub features.
                  </p>
                </div>
              </section>

              {/* 18. No Payments or Paid Services */}
              <section id="payments" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  18. No Payments or Paid Services
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub currently does not offer paid subscriptions,
                    premium stories, creator payments, donations,
                    advertisements, or paid platform features.
                  </p>

                  <p>
                    If StoryHub introduces paid features or financial
                    transactions in the future, additional terms may apply.
                  </p>

                  <p>
                    StoryHub may update these Terms or introduce separate terms
                    governing such features before or when they become
                    available.
                  </p>
                </div>
              </section>

              {/* 19. Availability and Changes to the Service */}
              <section id="availability" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  19. Availability and Changes to the Service
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub is provided on an evolving basis and may be
                    modified, updated, suspended, or discontinued at any time.
                  </p>

                  <p>StoryHub may:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>introduce new features;</li>
                    <li>modify existing features;</li>
                    <li>temporarily disable features;</li>
                    <li>perform maintenance;</li>
                    <li>experience technical interruptions;</li>
                    <li>change the way certain features operate; or</li>
                    <li>
                      discontinue particular features or portions of the
                      platform.
                    </li>
                  </ul>

                  <p>
                    StoryHub does not guarantee that the platform or any
                    particular feature will always be available, uninterrupted,
                    secure, or error-free.
                  </p>

                  <p>
                    We will make reasonable efforts to maintain and improve
                    StoryHub, but temporary interruptions may occur due to
                    maintenance, technical failures, third-party service issues,
                    security incidents, or circumstances outside our reasonable
                    control.
                  </p>
                </div>
              </section>

              {/* 20. Account Deletion and Termination */}
              <section id="account-termination" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  20. Account Deletion and Termination
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>You may stop using StoryHub at any time.</p>

                  <p>
                    Where account deletion functionality is available, you may
                    use the available account deletion process to request
                    deletion of your account.
                  </p>

                  <p>
                    StoryHub may also suspend or terminate your account when you
                    violate these Terms, applicable law, or platform safety
                    requirements.
                  </p>

                  <p>
                    If your account is terminated, you may lose access to your
                    account, stories, interactions, analytics, and other
                    associated features.
                  </p>

                  <p>
                    Termination does not automatically eliminate rights or
                    obligations that arose before termination or provisions of
                    these Terms that are intended to continue after termination.
                  </p>

                  <p>
                    StoryHub may retain certain information where necessary to
                    comply with legal obligations, resolve disputes, prevent
                    abuse or fraud, maintain security, or otherwise as permitted
                    by applicable law.
                  </p>
                </div>
              </section>

              {/* 21. Disclaimers */}
              <section id="disclaimers" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  21. Disclaimers
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub is provided on an “as is” and “as available” basis
                    to the extent permitted by applicable law.
                  </p>

                  <p>StoryHub does not guarantee that:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>the platform will always be available;</li>
                    <li>the platform will always operate without errors;</li>
                    <li>published content will never be lost or corrupted;</li>
                    <li>
                      scheduled publications will always occur exactly as
                      intended;
                    </li>
                    <li>content will always remain accessible;</li>
                    <li>
                      the platform will be completely free from security
                      vulnerabilities; or
                    </li>
                    <li>
                      information provided through the platform will always be
                      accurate, complete, or current.
                    </li>
                  </ul>

                  <p>
                    StoryHub is a platform for user-generated content. Opinions,
                    statements, stories, comments, and other content published
                    by users belong to the respective users and do not
                    necessarily represent the views or opinions of StoryHub.
                  </p>

                  <p>
                    StoryHub does not endorse or guarantee the accuracy,
                    legality, reliability, or suitability of user-generated
                    content.
                  </p>
                </div>
              </section>

              {/* 22. Limitation of Liability */}
              <section id="limitation-of-liability" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  22. Limitation of Liability
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    To the maximum extent permitted by applicable law, StoryHub
                    and its operator shall not be liable for indirect,
                    incidental, special, consequential, or similar damages
                    arising from or relating to your use of, or inability to
                    use, the platform.
                  </p>

                  <p>This may include losses arising from:</p>

                  <ul className="list-disc space-y-3 pl-6 marker:text-[#5A2A27]">
                    <li>interruption or unavailability of the service;</li>
                    <li>loss or corruption of user-generated content;</li>
                    <li>unauthorized access to an account;</li>
                    <li>actions or content of other users;</li>
                    <li>reliance on user-generated content;</li>
                    <li>third-party service interruptions;</li>
                    <li>
                      changes to or discontinuation of platform features; or
                    </li>
                    <li>
                      other circumstances related to your use of StoryHub.
                    </li>
                  </ul>

                  <p>
                    Nothing in these Terms is intended to exclude or limit
                    liability where such exclusion or limitation is prohibited
                    by applicable law.
                  </p>
                </div>
              </section>

              {/* 23. Indemnification */}
              <section id="indemnification" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  23. Indemnification
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    To the extent permitted by applicable law, you agree to be
                    responsible for claims, losses, damages, liabilities, and
                    reasonable expenses arising from your violation of these
                    Terms, your unlawful use of StoryHub, or your infringement
                    of another person&apos;s rights through content or activity
                    associated with your account.
                  </p>

                  <p>
                    This provision does not require you to indemnify StoryHub
                    for matters caused by StoryHub&apos;s own unlawful conduct
                    where such liability cannot legally be excluded.
                  </p>
                </div>
              </section>

              {/* 24. Governing Law */}
              <section id="governing-law" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  24. Governing Law
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    These Terms are governed by and interpreted in accordance
                    with the laws of India, without regard to conflict-of-law
                    principles to the extent applicable.
                  </p>

                  <p>
                    Any disputes relating to StoryHub or these Terms will be
                    subject to the applicable courts and legal processes of
                    India, subject to any mandatory rights or protections
                    available to users under applicable law.
                  </p>
                </div>
              </section>

              {/* 25. Changes to These Terms */}
              <section id="changes-to-terms" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  25. Changes to These Terms
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    StoryHub may update these Terms from time to time to reflect
                    changes to the platform, its features, legal requirements,
                    or operational practices.
                  </p>

                  <p>
                    When changes are made, the “Last updated” date at the
                    beginning of these Terms will be updated.
                  </p>

                  <p>
                    Where appropriate, StoryHub may also provide additional
                    notice through the platform or other available communication
                    methods.
                  </p>

                  <p>
                    Your continued use of StoryHub after updated Terms become
                    effective constitutes acceptance of the revised Terms, to
                    the extent permitted by applicable law.
                  </p>

                  <p>
                    If you do not agree with updated Terms, you should stop
                    using StoryHub.
                  </p>
                </div>
              </section>

              {/* 26. Severability */}
              <section id="severability" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  26. Severability
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    If any provision of these Terms is determined to be invalid,
                    unlawful, or unenforceable, that provision will be
                    interpreted or modified to the extent necessary to make it
                    enforceable where possible.
                  </p>

                  <p>
                    The remaining provisions of these Terms will continue to
                    remain in effect.
                  </p>
                </div>
              </section>

              {/* 27. Entire Agreement */}
              <section id="entire-agreement" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  27. Entire Agreement
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    These Terms, together with any additional policies or terms
                    expressly incorporated by reference, constitute the
                    agreement between you and StoryHub regarding your use of the
                    platform.
                  </p>

                  <p>
                    If a specific StoryHub feature introduces additional terms,
                    those terms will apply to your use of that feature where
                    applicable.
                  </p>
                </div>
              </section>

              {/* 28. Contact Us */}
              <section id="contact-us" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  28. Contact Us
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    If you have questions, concerns, copyright complaints,
                    reports of prohibited content, or other inquiries regarding
                    these Terms or StoryHub, you can contact us at:
                  </p>

                  <a
                    href="mailto:contact.storyhub26@gmail.com"
                    className="font-medium text-[#5A2A27] underline underline-offset-2 hover:opacity-75"
                  >
                    contact.storyhub26@gmail.com
                  </a>

                  <p>
                    For copyright or content-related complaints, please provide
                    enough information for StoryHub to understand the issue and
                    identify the relevant content where possible.
                  </p>
                </div>
              </section>

              {/* 29. Final Acknowledgment */}
              <section id="final-acknowledgment" className="py-12 sm:py-14">
                <h2 className="text-2xl font-semibold tracking-tight text-[#5A2A27] sm:text-3xl">
                  29. Final Acknowledgment
                </h2>

                <div className="mt-6 space-y-5 text-[15px] leading-7 text-[#171717]/80 sm:text-base sm:leading-8">
                  <p>
                    By using StoryHub, you acknowledge that you have read and
                    understood these Terms and agree to use the platform
                    responsibly and in accordance with these Terms and
                    applicable law.
                  </p>

                  <p>Thank you for being part of StoryHub.</p>
                </div>
              </section>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
