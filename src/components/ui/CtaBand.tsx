import { ButtonLink } from "@/components/ui/ButtonLink";
import { AUDIT_PATH, CTA_LABEL } from "@/lib/site";

/** The navy band that closes a page. */
export function CtaBand({
  title,
  text = "Unsure how much revenue you are missing? Start with a complimentary billing audit.",
}: {
  title: string;
  text?: string;
}) {
  return (
    <section className="band-navy">
      <div className="mx-auto max-w-[72rem] px-5 py-20 md:px-8 md:py-24">
        <div>
          <div className="reveal max-w-2xl">
            <h2 className="text-h2 text-white">{title}</h2>
            <p className="text-lead mt-4 text-white/80">{text}</p>
            <ButtonLink href={AUDIT_PATH} variant="light" className="mt-8">
              {CTA_LABEL}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
