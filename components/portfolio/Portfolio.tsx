import { Orbit } from "./Orbit";
import Link from "next/link";
import { ProjectCard } from "./ProjectCard";
import { PublicationBody } from "@/components/Publication";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { safeLink, type Publication } from "@/lib/cms/model";
import { Gallery } from "./Gallery";
import styles from "./Portfolio.module.css";

export type Project = Omit<Publication, "published">;

export function Portfolio({
  projects,
  preview = false,
}: {
  projects: Project[];
  preview?: boolean;
}) {
  return (
    <Container size="wide" className={styles.work}>
      <div className={styles.line}>
        <span>
          <Link href="/">Home</Link> / Portfolio
        </span>
        <span>
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <header className={styles.intro}>
        <h1>
          Our <em>work</em> <Orbit />
        </h1>
        <p>
          Explore our own products and the websites and stores we’ve built for
          clients.
        </p>
      </header>
      {!projects.length && (
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-brand-border pt-8">
          <p>Our case studies are coming soon.</p>
          <Button href="/products">Explore our products</Button>
        </div>
      )}
      <div className={styles.grid}>
        {projects.map((project, i) => {
          const cover = project.data.images?.[0];
          const href = preview
            ? `/admin/preview/${project.id}?view=project`
            : `/portfolio/${project.slug}`;
          return (
            <ProjectCard
              key={project.id}
              title={project.title}
              role={project.data.role || "Software project"}
              summary={project.data.summary || project.body.slice(0, 180)}
              href={href}
              cover={cover}
              demo={project.data.demo}
              first={i === 0}
              featured={project.featured}
              preview={preview}
            />
          );
        })}
      </div>
    </Container>
  );
}

export function CaseStudy({
  project,
  preview = false,
}: {
  project: Project;
  preview?: boolean;
}) {
  const { data, title, body, id } = project;
  return (
    <Container size="wide" className={styles.work}>
      <div className={styles.line}>
        <a href={preview ? "/admin/preview/" + id : "/portfolio"}>← All work</a>
        <span>Case study</span>
      </div>
      <article>
        <header className={styles.project}>
          <div>
            <h1 dir="auto">{title}</h1>
            {data.summary && <p dir="auto">{data.summary}</p>}
          </div>
          {safeLink(data.website) && (
            <Button href={data.website} external>
              Visit project
            </Button>
          )}
        </header>
        {!!data.images?.length && (
          <Gallery images={data.images} preview={preview} />
        )}
        <div className={styles.story}>
          <aside>
            {data.role && (
              <>
                <p className="section-eyebrow">Our role</p>
                <p className="mt-3 font-semibold">{data.role}</p>
              </>
            )}
          </aside>
          <PublicationBody data={{ doc: data.doc }} body={body} />
        </div>
      </article>
    </Container>
  );
}
