import { portfolioLinks } from "@/lib/cms/posts";
import { projectLogo } from "@/lib/cms/media";
import { TextLink } from "@/components/ui/TextLink";
import { ShowcaseSlider } from "./ShowcaseSlider";
import styles from "./Hero.module.css";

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
        items={projects.map(({ slug, title, logo }) => ({
          id: slug,
          name: title,
          href: `/portfolio/${slug}`,
          logo: projectLogo(slug, logo),
        }))}
      />
      <div className="mt-6 text-center">
        <TextLink href="/portfolio">View portfolio</TextLink>
      </div>
    </div>
  );
}
