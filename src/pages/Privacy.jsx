import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiShield } from "react-icons/fi";
import Seo from "../components/Seo";
import seoData from "../data/seoData";
import { badgeStyle, cardMotion, surfaceClass } from "../utils/ui";

const sections = [
  {
    title: "Overview",
    body: [
      "This Privacy Policy explains how Dott-Media collects, uses, stores, and protects information when you use Dotti, our social media management app. Dotti helps businesses create, schedule, publish, analyze, and manage content and communications across connected social platforms.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "When you use Dotti, we collect information you provide, data needed to operate your account and business workspace, and information returned by social platforms when you authorize a connection.",
    ],
    list: [
      "Contact details such as name, email, phone, and company.",
      "Business profile, content, prompts, media, schedules, and messages you submit to Dotti.",
      "Connected social account identifiers, the permissions you approve, and related publishing or performance data.",
      "Website and app usage data such as device, browser, and pages or features visited.",
      "Cookies and similar technologies used for security, analytics, and performance.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "Dott-Media uses information to provide and secure Dotti, carry out actions you request, support connected social features, improve the app, and communicate important service information.",
    ],
    list: [
      "Respond to inquiries and manage client relationships.",
      "Deliver strategy, creative, automation, and development work.",
      "Analyze performance and optimize campaigns.",
      "Maintain security, compliance, and operational integrity.",
    ],
  },
  {
    title: "AI and automation",
    body: [
      "Dotti may send prompts, selected business context, and content to AI and infrastructure providers to generate the output or perform the workflow you request. Review generated content before publishing it. We do not use client confidential data to train public AI models.",
    ],
  },
  {
    title: "Sharing and disclosure",
    body: [
      "We may share information with trusted service providers to operate our business. We do not sell your personal information.",
    ],
    list: [
      "Hosting, analytics, and communication tools.",
      "Professional advisors when required for legal or financial purposes.",
      "Authorities if required by law or to protect rights and safety.",
    ],
  },
  {
    title: "Data retention",
    body: [
      "We retain information only as long as necessary to provide services, meet legal obligations, and resolve disputes.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Depending on your location, you may request access, correction, deletion, or restriction of your personal data.",
    ],
    list: [
      "Access the information we hold about you.",
      "Request corrections or updates.",
      "Request deletion where legally permissible.",
      "Opt out of marketing communications.",
    ],
  },
  {
    title: "Security",
    body: [
      "We use industry-standard safeguards to protect your data. No method of transmission is completely secure, but we continuously improve our controls.",
    ],
  },
  {
    title: "International transfers",
    body: [
      "Dott-Media operates globally. Your data may be processed in countries with different data protection laws. We apply safeguards to protect your information.",
    ],
  },
  {
    title: "Children's privacy",
    body: [
      "Our services are not directed to children under 13, and we do not knowingly collect personal data from them.",
    ],
  },
  {
    title: "Contact",
    body: [
      "Questions or requests? Email us at info@dott-media.org and we will respond promptly.",
    ],
  },
];

const Privacy = () => {
  return (
    <>
      <Seo {...seoData.privacy} />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-5">
            <span className={badgeStyle}>Dotti by Dott-Media</span>
            <h1 className="text-4xl font-semibold text-slate-900 dark:text-white md:text-5xl">
              Dott-Media Privacy Policy for Dotti
            </h1>
            <p className="text-lg text-slate-700 dark:text-white/70">
              Last updated: December 28, 2026
            </p>
            <p className="max-w-2xl text-slate-700 dark:text-white/70">
              This policy describes how Dott-Media handles information through Dotti, our app for
              social content, publishing, analytics, and connected business accounts.
            </p>
          </div>
          <motion.div
            {...cardMotion}
            className={`${surfaceClass} space-y-4 px-6 py-6`}
          >
            <div className="flex items-center gap-3 text-brand-amber">
              <FiShield />
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 dark:text-white/70">
                Our promise
              </p>
            </div>
            <p className="text-sm text-slate-700 dark:text-white/70">
              We collect only what we need, keep it secure, and never sell personal data. We use AI
              responsibly with human oversight.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition hover:text-brand-amber dark:text-brand-amber"
            >
              Ask a question <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-section-surface bg-white py-16 dark:bg-white/5">
        <div className="mx-auto max-w-4xl space-y-10 px-5 md:px-8">
          {sections.map((section) => (
            <motion.div key={section.title} {...cardMotion} className={surfaceClass}>
              <div className="space-y-3 px-6 py-5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {section.title}
                </h2>
                {section.body?.map((paragraph) => (
                  <p key={paragraph} className="text-sm text-slate-700 dark:text-white/70">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-white/70">
                    {section.list.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-amber" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Privacy;
