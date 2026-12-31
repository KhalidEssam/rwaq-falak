import { portfolioLinks } from "@/lib/cms/posts";
import { TextLink } from "@/components/ui/TextLink";
import { ShowcaseSlider } from "./ShowcaseSlider";
import styles from "./Hero.module.css";

const logos = new Set([
  "rwaq-meet-mobile",
  "target-for-engineering",
  "target-firm",
  "youta",
  "rwaq-meet",
  "kdeck",
  "zoud-wear",
  "alnawar",
]);

const copy = {
  eyebrow: "Clients and products",
  previousLabel: "Previous projects",
  nextLabel: "Next projects",
  pauseLabel: "Pause project scrolling",
  playLabel: "Resume project scrolling",
};

export async function ProjectSlider() {
  const projects = await portfolioLinks();
  if (!projects.length) return null;

  return (
    <div id="clients-and-products" className={styles.projectBand}>
      <ShowcaseSlider
        kind="project"
        copy={copy}
        items={projects.map(({ slug, title }) => ({
          id: slug,
          name: title,
          href: `/portfolio/${slug}`,
          logo: logos.has(slug) ? `/portfolio/logos/${slug}.webp` : undefined,
        }))}
      />
      <div className="mt-6 text-center">
        <TextLink href="/portfolio">View portfolio</TextLink>
      </div>
    </div>
  );
}
