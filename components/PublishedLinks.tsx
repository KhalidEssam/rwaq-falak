import { database } from "@/lib/cms/posts";
import { type Kind, sections } from "@/lib/cms/model";
import { Container } from "@/components/ui/Container";

export async function PublishedLinks({
  products = false,
}: {
  products?: boolean;
}) {
  if (!process.env.CMS_DATABASE_URL) return null;
  const rows = (await database()`
    SELECT DISTINCT kind FROM cms.posts WHERE published_at IS NOT NULL
      AND (kind = 'portfolio') = ${products}
    ORDER BY kind
  `.catch(() => [])) as { kind: Kind }[];
  if (!rows.length) return null;
  return (
    <Container>
      <nav
        aria-label={products ? "Project gallery" : "Publications"}
        className="mb-10 divide-y divide-brand-border border-y border-brand-border"
      >
        {rows.map(({ kind }) => (
          <a
            href={"/" + kind}
            key={kind}
            className="flex items-center justify-between gap-6 py-7 text-2xl font-bold text-brand-ink hover:text-brand-iris sm:text-3xl"
          >
            {products ? "Explore our project portfolio" : sections[kind][0]}
            <span aria-hidden>→</span>
          </a>
        ))}
      </nav>
    </Container>
  );
}
