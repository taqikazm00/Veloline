"use client";

import { type ReactNode, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, EnvelopeSimpleIcon, PhoneIcon, SignInIcon } from "@phosphor-icons/react";
import { AUDIT_PATH, CTA_LABEL } from "@/lib/site";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CONTACT_REASONS } from "@/lib/practice";

const buttonBase =
  "inline-flex min-h-11 items-center gap-2 rounded-control border-[1.5px] px-4 text-[0.9375rem] font-semibold";
const buttonLight = `${buttonBase} border-line bg-paper text-ink hover:border-brand hover:text-brand`;
const buttonSolid = `${buttonBase} border-cta bg-cta text-white hover:border-cta-strong hover:bg-cta-strong`;
export function ContactRouter({
  details,
}: {
  details: { phone?: { href: string; label: string }; email: string; clientLoginUrl: string };
}) {
  const [reason, setReason] = useState("practice");
  const phoneLink = details.phone && (
    <a href={details.phone.href} className={buttonLight}>
      <PhoneIcon aria-hidden="true" size={18} weight="bold" />
      {details.phone.label}
    </a>
  );
  const emailLink = (t: string) => (
    <a href={`mailto:${details.email}?subject=${encodeURIComponent(t)}`} className={buttonLight}>
      <EnvelopeSimpleIcon aria-hidden="true" size={18} weight="bold" />
      {details.email}
    </a>
  );
  const answersByReason: Record<string, { title: string; body: string; actions: ReactNode }> = {
    practice: {
      title: "Start with a free consultation",
      body: "Tell us about your practice and what is slipping. We’ll walk you through where your billing stands, with no patient information needed.",
      actions: (
        <>
          <Link href={`${AUDIT_PATH}#request`} className={`${buttonSolid} btn btn-cta`}>
            {CTA_LABEL}
            <ArrowRightIcon aria-hidden="true" size={18} weight="bold" className="btn-arrow" />
          </Link>
          {phoneLink}
        </>
      ),
    },
    client: details.clientLoginUrl
      ? {
          title: "Sign in to the client portal",
          body: "Your reports and messages are in the portal. For anything else, email or call your account team.",
          actions: (
            <>
              <a href={details.clientLoginUrl} className={buttonLight}>
                <SignInIcon aria-hidden="true" size={18} weight="bold" />
                Client login
              </a>
              {emailLink("Client question")}
            </>
          ),
        }
      : {
          title: "Talk to your account team",
          body: "Email or call us and your account team will pick it up.",
          actions: (
            <>
              {emailLink("Client question")}
              {phoneLink}
            </>
          ),
        },
    patient: {
      title: "Call the number on your statement",
      body: "If you’re a patient with a question about a bill, call the phone number printed on your statement, or call us. Please don’t email medical or insurance details, or put them in any form on this site.",
      actions: <>{phoneLink}</>,
    },
    other: {
      title: "Send us a message",
      body: "Tell us what it’s about and we’ll reply, or pass it to the right person.",
      actions: (
        <>
          <a href="#message" className={buttonSolid}>
            Write to us
            <ArrowRightIcon aria-hidden="true" size={18} weight="bold" />
          </a>
          {emailLink("Enquiry")}
        </>
      ),
    },
  };
  const answers = answersByReason[reason];
  return (
    <ToolCard tool="contact-router" title="What do you need?">
      <div role="group" aria-label="What do you need?" className="mt-4 grid gap-2 sm:grid-cols-2">
        {CONTACT_REASONS.map((item) => (
          <button
            type="button"
            aria-pressed={reason === item.id}
            onClick={() => setReason(item.id)}
            className="tool-choice min-h-12 rounded-control border-[1.5px] border-line bg-paper px-4 text-left text-[0.9375rem] font-semibold text-ink hover:border-brand aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            key={item.id}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ToolAnswer answerKey={reason}>
        <p className="font-display text-[1.25rem] font-bold text-ink">{answers.title}</p>
        <p className="mt-2 text-[0.9375rem] text-muted">{answers.body}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">{answers.actions}</div>
      </ToolAnswer>
    </ToolCard>
  );
}
