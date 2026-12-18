import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { contactCopy } from "@/content/contact";

interface ContactDetailsProps {
  email: string;
}

export function ContactDetails({ email }: ContactDetailsProps) {
  return (
    <section
      aria-labelledby="contact-email-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)]"
    >
      <Container>
        <div className="max-w-[46rem]">
          <h2 id="contact-email-heading" className="section-eyebrow mb-4">
            {contactCopy.details.eyebrow}
          </h2>

          <a
            href={`mailto:${email}`}
            className="inline-block break-all text-[clamp(1.5rem,1.1rem+1.8vw,2.5rem)] font-[var(--weight-display)] tracking-[-0.03em] text-[var(--color-ink)] underline decoration-[var(--color-orbit-soft)] decoration-[1.5px] underline-offset-[0.2em] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-iris)] hover:decoration-[var(--color-iris)] select-all"
          >
            {email}
          </a>

          <div className="mt-7">
            <CopyEmailButton email={email} />
          </div>
        </div>
      </Container>
    </section>
  );
}
