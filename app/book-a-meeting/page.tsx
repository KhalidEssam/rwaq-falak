import { ArrowUpRight, Clock3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = buildPageMetadata({
  title: "Book a meeting",
  description: "Book a 15-minute call with Rwaq Falak to discuss your website, app or partnership idea.",
  path: "/book-a-meeting",
});

export default function MeetingPage() {
  return (
    <Container className="pb-16 md:pb-24">
      <div className={styles.intro}>
        <p className="section-eyebrow mb-4 flex items-center gap-2">
          <Clock3 aria-hidden="true" size={17} className="text-[var(--color-iris)]" />
          15-minute call
        </p>
        <h1 className="page-hero-heading">
          Book a <span className="display-italic">meeting.</span>
        </h1>
        <p className="hero-lead mt-4 max-w-[38rem]">
          Choose a time to talk through your project with Rwaq Falak.
        </p>
        <OrbitalArtwork variant="page" className="absolute end-0 bottom-4 hidden lg:block" />
      </div>
      <iframe
        src={siteConfig.bookingUrl + "?gv=true"}
        title="Book a 15-minute meeting with Rwaq Falak on Google Calendar"
        className={styles.calendar}
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <p className="mt-5 text-base">
        Calendar not loading?{" "}
        <a className="editorial-link inline-flex items-center gap-1" href={siteConfig.bookingUrl}
          target="_blank" rel="noopener noreferrer">
          Open Google Calendar
          <span className="sr-only"> (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </p>
    </Container>
  );
}
