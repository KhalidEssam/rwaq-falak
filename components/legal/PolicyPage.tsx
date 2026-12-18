import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import type { PolicyDocument, PolicySegment } from "@/content/legal";

interface PolicyPageProps {
  document: PolicyDocument;
}

function renderSegments(segments: PolicySegment[]) {
  return segments.map((segment, index) => {
    if (typeof segment === "string") {
      return <span key={index}>{segment}</span>;
    }

    if (segment.external) {
      return (
        <a
          key={index}
          href={segment.href}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link inline-flex items-center gap-1"
        >
          <span>{segment.text}</span>
          <span className="sr-only"> (opens in a new tab)</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={1.9}
          />
        </a>
      );
    }

    return (
      <Link key={index} href={segment.href} className="editorial-link">
        {segment.text}
      </Link>
    );
  });
}

export function PolicyPage({ document }: PolicyPageProps) {
  return (
    <article className="py-12 md:py-20 bg-[var(--color-white)]">
      <Container>
        <div className="max-w-[68ch]">
          <header className="border-b border-[var(--color-border-subtle)] pb-8 md:pb-10">
            <p className="section-eyebrow mb-4">{document.eyebrow}</p>
            <h1 className="page-hero-heading font-[var(--weight-display)] text-[var(--color-ink)]">
              {document.title}
            </h1>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-[var(--color-quiet)]">
              <div className="flex items-baseline gap-2">
                <dt className="font-medium text-[var(--color-body)]">
                  Effective:
                </dt>
                <dd>
                  <time dateTime={document.effectiveDate}>
                    {document.effectiveDate}
                  </time>
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="font-medium text-[var(--color-body)]">
                  Last updated:
                </dt>
                <dd>
                  <time dateTime={document.lastUpdatedDate}>
                    {document.lastUpdatedDate}
                  </time>
                </dd>
              </div>
            </dl>

            <p className="hero-lead mt-6">
              {renderSegments(document.introduction)}
            </p>
          </header>

          {document.sections.length > 1 && (
            <nav
              aria-label="Contents"
              className="my-8 border-b border-[var(--color-border-subtle)] pb-8"
            >
              <h2 className="section-eyebrow mb-3">Contents</h2>
              <ol className="flex flex-col gap-1.5">
                {document.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="editorial-link inline-flex min-h-[36px] items-center text-[0.9375rem]"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="mt-10 flex flex-col gap-10">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
              >
                <h2
                  id={`${section.id}-heading`}
                  className="text-[var(--text-h3)] font-[var(--weight-display)] tracking-[-0.02em] text-[var(--color-ink)]"
                >
                  {section.title}
                </h2>

                <div className="mt-4 flex flex-col gap-4">
                  {section.blocks.map((block, blockIndex) => {
                    if (block.type === "subheading") {
                      return (
                        <h3
                          key={blockIndex}
                          className="mt-2 text-[1.125rem] font-semibold text-[var(--color-ink)]"
                        >
                          {block.text}
                        </h3>
                      );
                    }

                    if (block.type === "list") {
                      return (
                        <ul
                          key={blockIndex}
                          className="list-disc ps-6 flex flex-col gap-2 text-[var(--color-body)]"
                        >
                          {block.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="body-copy">
                              {renderSegments(item)}
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return (
                      <p key={blockIndex} className="body-copy">
                        {renderSegments(block.segments)}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {(document.contactNote || document.relatedLinks.length > 0) && (
            <footer className="mt-14 border-t border-[var(--color-border-subtle)] pt-8">
              {document.contactNote && (
                <p className="body-copy">
                  {renderSegments(document.contactNote)}
                </p>
              )}

              {document.relatedLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-6">
                  {document.relatedLinks.map((link) => (
                    <TextLink
                      key={link.href}
                      href={link.href}
                      external={link.external}
                    >
                      {link.label}
                    </TextLink>
                  ))}
                </div>
              )}
            </footer>
          )}
        </div>
      </Container>
    </article>
  );
}
