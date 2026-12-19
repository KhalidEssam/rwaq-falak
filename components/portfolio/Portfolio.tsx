import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PublicationBody } from "@/components/Publication";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { safeLink, type Publication } from "@/lib/cms/model";
import { Gallery } from "./Gallery";
import styles from "./Portfolio.module.css";

export type Project = Omit<Publication, "published">;

function Orbit() {
  return (
    <svg
      className={styles.orbit}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="5">
        <ellipse
          cx="60"
          cy="60"
          rx="54"
          ry="24"
          transform="rotate(-42 60 60)"
        />
        <ellipse cx="60" cy="60" rx="54" ry="24" transform="rotate(42 60 60)" />
      </g>
      <circle cx="60" cy="60" r="9" fill="var(--color-ink)" />
      <circle
        cx="100"
        cy="24"
        r="9"
        fill="var(--color-apricot)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
    </svg>
  );
}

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
          Explore the software we build and run, who it serves and how it works
          in everyday life.
        </p>
      </header>
      <div className={styles.grid}>
        {projects.map((project, i) => {
          const cover = project.data.images?.[0];
          const href = preview
            ? `/admin/preview/${project.id}?view=project`
            : `/portfolio/${project.slug}`;
          return (
            <article key={project.id} className={styles.card}>
              <a href={href} aria-label={`View ${project.title} case study`}>
                <div className={styles.heading}>
                  <div>
                    <p>{project.data.role || "Software project"}</p>
                    <h2 dir="auto">{project.title}</h2>
                  </div>
                  <span className={styles.arrow}>
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
                {cover && (
                  <div className={styles.cover}>
                    <Image
                      src={"/media/" + cover.id + (preview ? "?preview=1" : "")}
                      alt={cover.alt}
                      width={1480}
                      height={900}
                      unoptimized
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  </div>
                )}
                <div className={styles.description}>
                  <p dir="auto">
                    {project.data.summary || project.body.slice(0, 180)}
                  </p>
                  <span>
                    View case study <ArrowRight size={19} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </article>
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
